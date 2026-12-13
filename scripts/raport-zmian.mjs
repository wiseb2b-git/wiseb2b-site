#!/usr/bin/env node
// Raport różnic przed wdrożeniem: porównuje dwie wersje strony (domyślnie produkcję i serwer testowy)
// strona po stronie: metadane, nagłówki, tekst sekcji, dane strukturalne, linki, obrazy i wygląd (zrzuty + mapa różnic).
// Do tego lista zmienionych plików względem wersji na produkcji (git). Część procesu ze skilla `website-editor`.
//
// Użycie (z katalogu projektu):
//   node scripts/raport-zmian.mjs --out .analiza-tmp/raporty-zmian/<id> [--przed https://wiseb2b.eu] [--po http://213.32.66.251:4321]
//        [--wpis .knowledge/dziennik-zmian/<rok>/<id>.md] [--bez-zrzutow] [--strony /,/zamow-demo/] [--tylko-html]
//        [--z-cookies] (zrzuty z banerem cookies, gdy zmiana go dotyczy; domyślnie ukryty)
// Wynik w --out: raport.json, raport.md, index.html (z wpisem dziennika, jeśli podano --wpis), zrzuty/*.jpg,
// zrzuty-male/*.jpg (lekkie kopie dla index.html; do artefaktu publikujemy index.html + zrzuty-male).
// Uwaga: serwer testowy działa po http, więc przeglądarka dostaje flagę „traktuj jako bezpieczny” (ALTCHA i inne API).
import { chromium } from 'playwright';
import sharp from 'sharp';
import { diffWords } from 'diff';
import { execSync } from 'node:child_process';
import { readdirSync, statSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : def; };
const flag = (name) => args.includes(name);
const PRZED = opt('--przed', 'https://wiseb2b.eu').replace(/\/$/, '');
const PO = opt('--po', 'http://213.32.66.251:4321').replace(/\/$/, '');
const OUT = opt('--out');
const WPIS = opt('--wpis');
const ZRZUTY = !flag('--bez-zrzutow');
const PROG_WIZUALNY = 0.3; // % pikseli różnych, od którego stronę uznajemy za zmienioną wizualnie
if (!OUT) { console.error('Brak --out <katalog>'); process.exit(1); }
mkdirSync(join(OUT, 'zrzuty'), { recursive: true });

// ---------- lista stron: build (dist/client) + mapa strony produkcji ----------
function distPages(dir, prefix = '/') {
  const res = [];
  if (!existsSync(dir)) return res;
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) res.push(...distPages(p, prefix + f + '/'));
    else if (f === 'index.html') res.push(prefix);
  }
  return res;
}
async function sitemapPaths(base) {
  try {
    const idx = await (await fetch(base + '/sitemap-index.xml')).text();
    const maps = [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const out = [];
    for (const m of maps) {
      const xml = await (await fetch(base + new URL(m).pathname)).text();
      out.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => new URL(x[1]).pathname));
    }
    return out;
  } catch { return []; }
}
let STRONY = opt('--strony')?.split(',');
if (!STRONY) {
  STRONY = [...new Set([...distPages('dist/client'), ...(await sitemapPaths(PRZED))])]
    .filter((p) => p !== '/404/' && !p.startsWith('/_'))
    .sort();
}

// ---------- git: pliki zmienione względem produkcji ----------
function gitZmiany() {
  const sh = (c) => { try { return execSync(c, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
  let prodCommit = sh('git -C /home/ubuntu/wiseb2b_site_prod rev-parse HEAD');
  if (!prodCommit) { sh('git fetch -q origin main'); prodCommit = sh('git rev-parse origin/main'); }
  const status = sh(`git diff --name-status ${prodCommit}`); // commity + zmiany niezatwierdzone
  const nowe = sh('git ls-files --others --exclude-standard');
  const pliki = [
    ...status.split('\n').filter(Boolean).map((l) => { const [s, ...f] = l.split('\t'); return { status: s[0], plik: f[f.length - 1] }; }),
    ...nowe.split('\n').filter(Boolean).map((f) => ({ status: 'N', plik: f })),
  ];
  const kat = (f) => {
    if (f.startsWith('src/pages/api/')) return 'Mechanizm (API, formularze, maile)';
    if (f.startsWith('src/lib/')) return 'Mechanizm (biblioteki serwera)';
    if (f.startsWith('src/pages/')) return 'Strona';
    if (f.startsWith('src/content/')) return 'Treść z kolekcji';
    if (f.startsWith('src/components/') || f.startsWith('src/layouts/')) return 'Wspólny komponent (wiele stron)';
    if (f.startsWith('src/styles/')) return 'Style (wszystkie strony)';
    if (f.startsWith('src/data/')) return 'Dane wspólne';
    if (f.startsWith('public/')) return 'Pliki publiczne (obrazy, skrypty)';
    if (f === 'astro.config.mjs') return 'Konfiguracja (przekierowania, mapa strony)';
    if (f.startsWith('.knowledge/')) return 'Dokumentacja i teksty (bez wpływu na stronę)';
    if (f.startsWith('scripts/')) return 'Narzędzia (bez wpływu na stronę)';
    return 'Inne';
  };
  const lokalneNiezatwierdzone = sh('git status --porcelain').split('\n').filter(Boolean).length;
  return { prodCommit, head: sh('git rev-parse HEAD'), lokalneNiezatwierdzone, pliki: pliki.map((p) => ({ ...p, kategoria: kat(p.plik) })) };
}

// ---------- pobranie stanu strony ----------
const KILL_MOTION = `*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}
.lm-observer{opacity:1!important;transform:none!important}` + (flag('--z-cookies') ? '' : '#cookieBar,.cookie-info{display:none!important}');

async function snapshot(page, base, path) {
  const resp = await page.goto(base + path, { waitUntil: 'networkidle', timeout: 45000 }).catch((e) => ({ status: () => 0, err: e }));
  const status = resp?.status?.() ?? 0;
  if (status >= 400 || status === 0) return { status };
  await page.addStyleTag({ content: KILL_MOTION }).catch(() => {});
  await page.evaluate(() => document.fonts?.ready);
  const data = await page.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const norm = (t) => (t || '').replace(/\s+/g, ' ').trim();
    const main = q('main') || document.body;
    // Sekcje: bezpośrednie bloki <main> (sekcje strony); klucz = pierwszy nagłówek albo klasa
    const blocks = [...main.children].filter((el) => !['SCRIPT', 'STYLE', 'TEMPLATE'].includes(el.tagName) && norm(el.innerText).length > 0);
    const sections = blocks.map((el, i) => {
      const h = el.querySelector('h1,h2,h3');
      const hk = norm(h?.innerText); const key = (hk.length > 70 ? hk.slice(0, 70) + '…' : hk) || (el.className && String(el.className).split(' ')[0]) || `blok ${i + 1}`;
      return { key, text: norm(el.innerText) };
    });
    // Stopka jest poza <main>, a zmienia się na wszystkich stronach: porównujemy ją jako osobną sekcję.
    const footer = q('footer');
    if (footer) sections.push({ key: 'Stopka', text: norm(footer.innerText) });
    return {
      title: document.title,
      description: q('meta[name="description"]')?.content || '',
      canonical: q('link[rel="canonical"]')?.href || '',
      robots: q('meta[name="robots"]')?.content || '',
      ogImage: q('meta[property="og:image"]')?.content || '',
      h1: [...document.querySelectorAll('h1')].map((h) => norm(h.innerText)),
      headings: [...main.querySelectorAll('h2,h3,h4')].map((h) => `${h.tagName}: ${norm(h.innerText)}`),
      jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
        try { const j = JSON.parse(s.textContent); const g = j['@graph'] || [j]; return g.map((x) => x['@type']).flat(); } catch { return ['(błąd JSON)']; }
      }).sort(),
      links: [...main.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).sort(),
      images: [...main.querySelectorAll('img')].map((i) => i.getAttribute('src')).sort(),
      words: norm(main.innerText).split(' ').length,
      sections,
    };
  });
  return { status, ...data };
}

async function screenshot(page, file) {
  // Bez przewijania (przewijanie włącza przyklejony nagłówek i przesuwa zrzut): leniwe obrazy ładujemy od razu.
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
    await Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 5000); })));
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: file, fullPage: true, type: 'jpeg', quality: 70 });
}

// Porównanie zrzutów: wspólna szerokość 480 px, różnica w % pikseli + obraz z zaznaczeniem różnic na czerwono.
async function visualDiff(a, b, outFile) {
  const W = 480;
  const load = async (f) => sharp(f).resize({ width: W }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const [A, B] = await Promise.all([load(a), load(b)]);
  const H = Math.max(A.info.height, B.info.height);
  const px = (img, x, y) => (y < img.info.height ? img.data.subarray((y * W + x) * 3, (y * W + x) * 3 + 3) : null);
  const out = Buffer.alloc(W * H * 3);
  let diff = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const p = px(A, x, y), r = px(B, x, y), o = (y * W + x) * 3;
    const d = !p || !r || Math.abs(p[0] - r[0]) + Math.abs(p[1] - r[1]) + Math.abs(p[2] - r[2]) > 48;
    if (d) { diff++; out[o] = 230; out[o + 1] = 30; out[o + 2] = 30; }
    else { const g = r ? Math.round((r[0] + r[1] + r[2]) / 3 * 0.35 + 165) : 255; out[o] = out[o + 1] = out[o + 2] = g; }
  }
  await sharp(out, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 70 }).toFile(outFile);
  return { procent: +(100 * diff / (W * H)).toFixed(2), wysokoscPrzed: A.info.height, wysokoscPo: B.info.height };
}

const cmpList = (a = [], b = []) => ({ usuniete: a.filter((x) => !b.includes(x)), dodane: b.filter((x) => !a.includes(x)) });
function wordDiff(a, b) {
  // Fragmenty zmienionego tekstu z kontekstem (do 12 słów przed i po), żeby raport był czytelny.
  const parts = diffWords(a, b);
  const out = [];
  parts.forEach((p, i) => {
    if (!p.added && !p.removed) return;
    const prev = parts[i - 1] && !parts[i - 1].added && !parts[i - 1].removed ? parts[i - 1].value.split(' ').slice(-12).join(' ') : '';
    const next = parts[i + 1] && !parts[i + 1].added && !parts[i + 1].removed ? parts[i + 1].value.split(' ').slice(0, 12).join(' ') : '';
    out.push({ typ: p.added ? 'dodane' : 'usunięte', tekst: p.value.trim(), kontekst: `${prev} [...] ${next}`.trim() });
  });
  return out;
}

function comparePage(path, A, B) {
  const zm = [];
  if (A.status !== B.status) zm.push({ element: 'Status HTTP', przed: String(A.status), po: String(B.status) });
  if (!A.title && !B.title) return zm;
  for (const [k, label] of [['title', 'Tytuł (title)'], ['description', 'Opis (meta description)'], ['canonical', 'Canonical'], ['robots', 'Robots'], ['ogImage', 'Obrazek udostępnień']]) {
    const a = (A[k] || '').replace(PRZED, ''), b = (B[k] || '').replace(PO, '').replace(PRZED, '');
    if (a !== b) zm.push({ element: label, przed: A[k] || '(brak)', po: B[k] || '(brak)' });
  }
  if (JSON.stringify(A.h1) !== JSON.stringify(B.h1)) zm.push({ element: 'Nagłówek H1', przed: (A.h1 || []).join(' | '), po: (B.h1 || []).join(' | ') });
  const h = cmpList(A.headings, B.headings);
  if (h.usuniete.length || h.dodane.length) zm.push({ element: 'Nagłówki H2 do H4', przed: h.usuniete.join(' | ') || '-', po: h.dodane.join(' | ') || '-' });
  const j = cmpList(A.jsonld, B.jsonld);
  if (j.usuniete.length || j.dodane.length) zm.push({ element: 'Dane strukturalne (typy)', przed: j.usuniete.join(', ') || '-', po: j.dodane.join(', ') || '-' });
  const l = cmpList(A.links, B.links);
  if (l.usuniete.length || l.dodane.length) zm.push({ element: 'Linki w treści', przed: l.usuniete.join(', ') || '-', po: l.dodane.join(', ') || '-' });
  const im = cmpList(A.images, B.images);
  if (im.usuniete.length || im.dodane.length) zm.push({ element: 'Obrazy', przed: im.usuniete.join(', ') || '-', po: im.dodane.join(', ') || '-' });
  // Sekcje: łączymy po kluczu (nagłówku). Sekcje bez pary łączymy po kolejności (zmieniony nagłówek tej samej sekcji),
  // a dopiero reszta to sekcje nowe albo usunięte.
  const keysA = A.sections.map((s) => s.key), keysB = B.sections.map((s) => s.key);
  const onlyA = A.sections.filter((s) => !keysB.includes(s.key)), onlyB = B.sections.filter((s) => !keysA.includes(s.key));
  const pairs = [];
  for (const sb of B.sections) if (keysA.includes(sb.key)) pairs.push([A.sections.find((x) => x.key === sb.key), sb]);
  while (onlyA.length && onlyB.length) {
    const sa = onlyA.shift(), sb = onlyB.shift();
    // Para po kolejności tylko, gdy teksty są podobne (ponad połowa słów wspólna); inaczej to inne sekcje.
    const wa = new Set(sa.text.split(' ')), wb = sb.text.split(' ');
    if (wb.filter((w) => wa.has(w)).length > wb.length / 2) pairs.push([sa, sb, true]);
    else { onlyA.unshift(sa); onlyB.unshift(sb); break; }
  }
  for (const [sa, sb, renamed] of pairs) if (sa.text !== sb.text || renamed) {
    zm.push({ element: renamed ? `Tekst sekcji „${sb.key}” (wcześniej „${sa.key}”)` : `Tekst sekcji „${sb.key}”`, fragmenty: wordDiff(sa.text, sb.text) });
  }
  for (const sb of onlyB) zm.push({ element: `Nowa sekcja „${sb.key}”`, przed: '(brak sekcji)', po: sb.text.slice(0, 600) + (sb.text.length > 600 ? '…' : '') });
  for (const sa of onlyA) zm.push({ element: `Usunięta sekcja „${sa.key}”`, przed: sa.text.slice(0, 600) + (sa.text.length > 600 ? '…' : ''), po: '(usunięta)' });
  if (A.words !== B.words) zm.push({ element: 'Liczba słów w treści', przed: String(A.words), po: String(B.words) });
  return zm;
}

// ---------- przebieg ----------
// --tylko-html: bez ponownego przeglądania stron; HTML i MD z istniejącego raport.json (np. po uzupełnieniu wpisu).
const TYLKO_HTML = flag('--tylko-html') && existsSync(join(OUT, 'raport.json'));
let wyniki = [];
let git;
if (TYLKO_HTML) { const r = JSON.parse(readFileSync(join(OUT, 'raport.json'), 'utf8')); wyniki = r.strony; git = r.git; }
else {
  const browser = await chromium.launch({
    executablePath: '/usr/bin/google-chrome',
    args: PO.startsWith('http://') ? [`--unsafely-treat-insecure-origin-as-secure=${PO}`] : [],
  });
  const VIEWPORTS = [{ name: 'desktop', width: 1440, height: 900 }, { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true }];
  for (const path of STRONY) {
    const slug = path === '/' ? 'strona-glowna' : path.replace(/^\/|\/$/g, '').replace(/\//g, '__');
    const rec = { strona: path, zmiany: [], wizualnie: {} };
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile, hasTouch: vp.hasTouch, reducedMotion: 'reduce' });
      const p = await ctx.newPage();
      const A = await snapshot(p, PRZED, path);
      let fa = null, fb = null;
      if (ZRZUTY && A.title) { fa = join(OUT, 'zrzuty', `${slug}_${vp.name}_przed.jpg`); await screenshot(p, fa); }
      const B = await snapshot(p, PO, path);
      if (ZRZUTY && B.title) { fb = join(OUT, 'zrzuty', `${slug}_${vp.name}_po.jpg`); await screenshot(p, fb); }
      if (vp.name === 'desktop') rec.zmiany = comparePage(path, A, B);
      if (fa && fb) {
        const v = await visualDiff(fa, fb, join(OUT, 'zrzuty', `${slug}_${vp.name}_roznice.jpg`));
        rec.wizualnie[vp.name] = { ...v, przed: basename(fa), po: basename(fb), roznice: `${slug}_${vp.name}_roznice.jpg` };
      } else if (!A.title || !B.title) rec.zmiany.unshift({ element: 'Strona', przed: A.title ? 'istnieje' : `brak (HTTP ${A.status})`, po: B.title ? 'istnieje' : `brak (HTTP ${B.status})` });
      await ctx.close();
    }
    rec.zmienionaWizualnie = Object.values(rec.wizualnie).some((v) => v.procent >= PROG_WIZUALNY || v.wysokoscPrzed !== v.wysokoscPo);
    rec.zmieniona = rec.zmiany.length > 0 || rec.zmienionaWizualnie;
    wyniki.push(rec);
    process.stdout.write(`${rec.zmieniona ? '*' : ' '} ${path}\n`);
  }
  await browser.close();
  git = gitZmiany();
}

const raport = { data: new Date().toISOString(), przed: PRZED, po: PO, progWizualny: PROG_WIZUALNY, git, strony: wyniki };
if (!TYLKO_HTML) writeFileSync(join(OUT, 'raport.json'), JSON.stringify(raport, null, 2));

// ---------- raport.md ----------
const zmienione = wyniki.filter((w) => w.zmieniona);
const md = [];
md.push(`# Raport różnic: ${PRZED} (przed) → ${PO} (po)`, '', `Data: ${raport.data.slice(0, 16).replace('T', ' ')} UTC. Stron sprawdzonych: ${wyniki.length}, zmienionych: ${zmienione.length}.`, '');
md.push(`## Pliki zmienione względem produkcji (commit ${git.prodCommit.slice(0, 7)})`, '');
if (!git.pliki.length) md.push('Brak.');
const kats = [...new Set(git.pliki.map((p) => p.kategoria))];
for (const k of kats) md.push(`- **${k}:** ${git.pliki.filter((p) => p.kategoria === k).map((p) => `\`${p.plik}\`${p.status === 'D' ? ' (usunięty)' : p.status === 'A' || p.status === 'N' ? ' (nowy)' : ''}`).join(', ')}`);
if (git.lokalneNiezatwierdzone) md.push('', `Uwaga: ${git.lokalneNiezatwierdzone} plików niezatwierdzonych (commit przed wdrożeniem).`);
md.push('', '## Zmiany na stronach', '');
if (!zmienione.length) md.push('Brak różnic w treści i wyglądzie.');
for (const w of zmienione) {
  md.push(`### ${w.strona}`, '');
  const vis = Object.entries(w.wizualnie).map(([k, v]) => `${k} ${v.procent}%${v.wysokoscPrzed !== v.wysokoscPo ? ` (wysokość ${v.wysokoscPrzed}→${v.wysokoscPo})` : ''}`).join(', ');
  if (vis) md.push(`Różnica wizualna: ${vis}.`, '');
  for (const z of w.zmiany) {
    if (z.fragmenty) {
      md.push(`- **${z.element}:**`);
      for (const f of z.fragmenty.slice(0, 12)) md.push(`  - ${f.typ}: „${f.tekst}” (kontekst: ${f.kontekst})`);
      if (z.fragmenty.length > 12) md.push(`  - … i ${z.fragmenty.length - 12} kolejnych`);
    } else md.push(`- **${z.element}:** było „${z.przed}”, jest „${z.po}”`);
  }
  if (!w.zmiany.length) md.push('- Treść i metadane bez zmian, zmienił się tylko wygląd (style, obrazy, układ).');
  md.push('');
}
writeFileSync(join(OUT, 'raport.md'), md.join('\n'));

// ---------- index.html: wpis dziennika (dlaczego) + raport (co) + zrzuty ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let wpisHtml = '';
if (WPIS && existsSync(WPIS)) {
  const { micromark } = await import('micromark');
  const { gfm, gfmHtml } = await import('micromark-extension-gfm');
  const src = readFileSync(WPIS, 'utf8');
  const fm = src.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = fm ? Object.fromEntries(fm[1].split('\n').map((l) => l.split(/:\s*/, 2)).filter((x) => x[1] !== undefined)) : {};
  const body = fm ? src.slice(fm[0].length) : src;
  wpisHtml = `<p class="meta">Wpis <b>${esc(meta.id)}</b> · status: <b>${esc(meta.status)}</b> · decyzje: ${esc(meta.decyzje)} · pomiar do: ${esc(meta.pomiar_do)}</p>` +
    micromark(body, { extensions: [gfm()], htmlExtensions: [gfmHtml()] });
}
// Strony z identyczną zmianą treści (np. wspólna stopka) łączymy w jedną kartę ze zrzutami pierwszej strony.
// Strony ze zmianą tylko wyglądu zostają osobno, bo ich różnice wizualne mogą być różne.
const grupy = [];
for (const w of zmienione) {
  const sig = w.zmiany.length ? JSON.stringify(w.zmiany) : null;
  const g = sig && grupy.find((x) => x.sig === sig);
  if (g) g.strony.push(w.strona); else grupy.push({ sig, strony: [w.strona], w });
}
// Lekkie kopie zrzutów do raportu HTML (artefakt ma limit rozmiaru): szerokość 600 px, JPEG 60, tylko te, które są w raporcie.
mkdirSync(join(OUT, 'zrzuty-male'), { recursive: true });
for (const { w } of grupy) for (const v of Object.values(w.wizualnie)) for (const f of [v.przed, v.po, v.roznice]) {
  const src = join(OUT, 'zrzuty', f), dst = join(OUT, 'zrzuty-male', f);
  if (existsSync(src) && !existsSync(dst)) await sharp(src).resize({ width: 600, withoutEnlargement: true }).jpeg({ quality: 60 }).toFile(dst);
}
const pageCards = grupy.map(({ strony, w }) => {
  const rows = w.zmiany.map((z) => z.fragmenty
    ? `<tr><th>${esc(z.element)}</th><td colspan="2">${z.fragmenty.slice(0, 12).map((f) => `<div class="frag"><span class="${f.typ === 'dodane' ? 'add' : 'del'}">${esc(f.tekst)}</span> <small>${esc(f.kontekst)}</small></div>`).join('')}</td></tr>`
    : `<tr><th>${esc(z.element)}</th><td class="old">${esc(z.przed)}</td><td class="new">${esc(z.po)}</td></tr>`).join('');
  const shots = Object.entries(w.wizualnie).map(([vp, v]) => `
    <figure><figcaption>${vp}${strony.length > 1 ? ` (przykład: ${esc(w.strona)})` : ''}: ${v.procent}% pikseli inaczej</figcaption>
      <div class="shots"><a href="zrzuty-male/${v.przed}"><img loading="lazy" src="zrzuty-male/${v.przed}" alt="przed"><span>przed</span></a>
      <a href="zrzuty-male/${v.po}"><img loading="lazy" src="zrzuty-male/${v.po}" alt="po"><span>po</span></a>
      <a href="zrzuty-male/${v.roznice}"><img loading="lazy" src="zrzuty-male/${v.roznice}" alt="różnice"><span>różnice (czerwone)</span></a></div></figure>`).join('');
  const tytul = strony.length > 1 ? `Ta sama zmiana na ${strony.length} stronach` : esc(w.strona);
  const lista = strony.length > 1 ? `<p class="meta">${strony.map(esc).join(', ')}</p>` : '';
  return `<section class="card"><h3>${tytul}</h3>${lista}${rows ? `<table><tr><th>Element</th><th>Było</th><th>Jest</th></tr>${rows}</table>` : '<p>Treść i metadane bez zmian, zmienił się tylko wygląd.</p>'}${shots}</section>`;
}).join('');
const files = kats.map((k) => `<li><b>${esc(k)}:</b> ${git.pliki.filter((p) => p.kategoria === k).map((p) => `<code>${esc(p.plik)}</code>`).join(', ')}</li>`).join('');
const html = `<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Raport zmian ${esc(basename(OUT))}</title>
<meta name="claude:search" content="Raport zmian strony wiseb2b.eu przed wdrożeniem. Pokazuje, co się zmienia, na których podstronach, po co i z jakiego powodu, z porównaniem tekstów i zrzutami przed i po. Changelog i raport różnic do akceptacji."><style>
body{font-family:Manrope,system-ui,Arial,sans-serif;color:#20262e;max-width:1100px;margin:0 auto;padding:32px 20px;line-height:1.55;background:#fbfbfb}
h1{font-size:28px;margin:0 0 4px}h2{font-size:21px;margin:36px 0 12px;padding-top:12px;border-top:2px solid #512da8}h3{font-size:17px;margin:0 0 12px}
.meta{color:#686c71}.card{background:#fff;border-radius:16px;padding:20px;margin:16px 0;box-shadow:0 1px 3px rgba(0,0,0,.06)}
table{border-collapse:collapse;width:100%;font-size:14px;margin:8px 0}th,td{border:1px solid #e6e6e6;padding:6px 8px;text-align:left;vertical-align:top}th{background:#f6f6f6;width:22%}
td.old{background:#fdeeee}td.new{background:#eaf7ee}.add{background:#d7f2de;padding:0 3px}.del{background:#f9d6d6;text-decoration:line-through;padding:0 3px}.frag{margin:4px 0}.frag small{color:#686c71}
.shots{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.shots a{display:block;text-decoration:none;color:#686c71;font-size:12px}.shots img{width:100%;max-height:420px;object-fit:cover;object-position:top;border:1px solid #e6e6e6;border-radius:8px}
figure{margin:16px 0 0}figcaption{font-weight:600;font-size:14px;margin-bottom:6px}code{background:#eeeaf6;padding:0 4px;border-radius:4px;font-size:13px}
</style></head><body>
<h1>Raport zmian przed wdrożeniem</h1><p class="meta">${esc(raport.data.slice(0, 16).replace('T', ' '))} UTC · przed: ${esc(PRZED)} · po: ${esc(PO)} · stron sprawdzonych ${wyniki.length}, zmienionych ${zmienione.length}</p>
${wpisHtml ? `<h2>Co, gdzie, po co (wpis dziennika)</h2>${wpisHtml}` : ''}
<h2>Zmienione pliki</h2><ul>${files || '<li>Brak</li>'}</ul>
<h2>Różnice na stronach (automatycznie)</h2>${pageCards || '<p>Brak różnic w treści i wyglądzie stron.</p>'}
<p class="meta">Pozostałe strony (${wyniki.length - zmienione.length}) bez różnic w treści, metadanych i wyglądzie (próg ${PROG_WIZUALNY}% pikseli).</p>
</body></html>`;
writeFileSync(join(OUT, 'index.html'), html);
console.log(`\nZmienione strony: ${zmienione.length}/${wyniki.length}. Raport: ${join(OUT, 'raport.md')}, ${join(OUT, 'index.html')}`);
