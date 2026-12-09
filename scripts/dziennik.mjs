#!/usr/bin/env node
// Dziennik zmian strony (.knowledge/dziennik-zmian/). Część procesu ze skilla `wdrozenie-strony`.
//   node scripts/dziennik.mjs nowy <slug> "<Tytuł>"   nowy wpis z szablonu, kolejny numer na dziś
//   node scripts/dziennik.mjs indeks                  odtwarza tabelę w README.md z nagłówków wpisów
//   node scripts/dziennik.mjs pomiary                 wpisy wdrożone, którym minął termin pomiaru
//   node scripts/dziennik.mjs gsc <id> <przed|po> [dni]  dane Search Console dla stron wpisu (do sekcji Pomiar)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const DIR = '.knowledge/dziennik-zmian';
const today = new Date().toISOString().slice(0, 10);
const [cmd, ...rest] = process.argv.slice(2);

function wpisy() {
  const out = [];
  if (!existsSync(DIR)) return out;
  for (const y of readdirSync(DIR).filter((d) => /^\d{4}$/.test(d)).sort()) {
    for (const f of readdirSync(join(DIR, y)).filter((f) => f.endsWith('.md')).sort()) {
      const path = join(DIR, y, f);
      const src = readFileSync(path, 'utf8');
      const fm = src.match(/^---\n([\s\S]*?)\n---/);
      const meta = {};
      if (fm) for (const l of fm[1].split('\n')) { const m = l.match(/^(\w+):\s*(.*)$/); if (m) meta[m[1]] = m[2].trim(); }
      out.push({ path, file: f, ...meta });
    }
  }
  return out;
}

if (cmd === 'nowy') {
  const [slug, tytul] = rest;
  if (!slug || !tytul) { console.error('Użycie: nowy <slug> "<Tytuł>"'); process.exit(1); }
  const nr = String(wpisy().filter((w) => w.id?.startsWith(today)).length + 1).padStart(2, '0');
  const id = `${today}-${nr}`;
  mkdirSync(join(DIR, today.slice(0, 4)), { recursive: true });
  const path = join(DIR, today.slice(0, 4), `${id}-${slug}.md`);
  const tpl = readFileSync(join(DIR, '_szablon.md'), 'utf8').replace(/^id:.*$/m, `id: ${id}`).replace(/^tytul:.*$/m, `tytul: ${tytul}`).replace(/^# .*$/m, `# ${tytul}`);
  writeFileSync(path, tpl);
  console.log(path);
} else if (cmd === 'indeks') {
  const rows = wpisy().reverse().map((w) =>
    `| [${w.id}](${w.path.replace(DIR + '/', '')}) | ${w.tytul} | ${w.status} | ${w.data_wdrozenia || '-'} | ${w.strony || '-'} | ${w.decyzje || '-'} | ${w.pomiar_do || '-'} | ${w.wynik || '-'} |`);
  const readme = join(DIR, 'README.md');
  const src = readFileSync(readme, 'utf8');
  const table = ['<!-- INDEKS:START (generuje: node scripts/dziennik.mjs indeks) -->',
    '| Wpis | Zmiana | Status | Wdrożone | Strony | Decyzje | Pomiar do | Wynik |', '|---|---|---|---|---|---|---|---|', ...rows,
    '<!-- INDEKS:KONIEC -->'].join('\n');
  writeFileSync(readme, src.replace(/<!-- INDEKS:START[\s\S]*<!-- INDEKS:KONIEC -->/, table));
  console.log(`Indeks: ${rows.length} wpisów`);
} else if (cmd === 'pomiary') {
  const due = wpisy().filter((w) => w.status === 'wdrożone' && w.pomiar_do && w.pomiar_do <= today);
  const soon = wpisy().filter((w) => w.status === 'wdrożone' && w.pomiar_do && w.pomiar_do > today);
  console.log(due.length ? 'Do zmierzenia teraz:\n' + due.map((w) => `  ${w.id} ${w.tytul} (termin ${w.pomiar_do})`).join('\n') : 'Brak pomiarów po terminie.');
  if (soon.length) console.log('Czekają:\n' + soon.map((w) => `  ${w.id} ${w.tytul} (termin ${w.pomiar_do})`).join('\n'));
} else if (cmd === 'gsc') {
  // Kliknięcia, wyświetlenia, CTR i pozycja dla stron wpisu + 10 głównych fraz każdej strony.
  const [id, faza, dni = '28'] = rest;
  const w = wpisy().find((x) => x.id === id);
  if (!w) { console.error('Nie ma wpisu ' + id); process.exit(1); }
  const strony = (w.strony || '').replace(/[[\]]/g, '').split(',').map((s) => s.trim()).filter(Boolean);
  const CLI = '/home/ubuntu/.claude/plugins/cache/agricidaniel-claude-seo/claude-seo/2.5.0/scripts/claude-seo';
  const raw = JSON.parse(execFileSync(CLI, ['run', 'gsc_query.py', '--property', 'sc-domain:wiseb2b.eu', '--days', dni, '--dimensions', 'query,page', '--limit', '25000', '--json'], { encoding: 'utf8' }));
  const rows = raw.rows || raw;
  const tmp = `.analiza-tmp/pomiary`; mkdirSync(tmp, { recursive: true });
  writeFileSync(join(tmp, `${id}-${faza}-gsc.json`), JSON.stringify(raw, null, 2));
  console.log(`GSC, ${dni} dni do ${today} (${faza}):`);
  for (const s of strony) {
    const r = rows.filter((x) => new URL(x.keys[1]).pathname === s);
    const cl = r.reduce((a, x) => a + x.clicks, 0), im = r.reduce((a, x) => a + x.impressions, 0);
    const pos = im ? r.reduce((a, x) => a + x.position * x.impressions, 0) / im : 0;
    console.log(`\n${s}: kliknięcia ${cl}, wyświetlenia ${im}, CTR ${im ? (100 * cl / im).toFixed(1) : 0}%, średnia pozycja ${pos.toFixed(1)}`);
    for (const x of r.sort((a, b) => b.impressions - a.impressions).slice(0, 10)) console.log(`  „${x.keys[0]}”: ${x.impressions} wyśw., ${x.clicks} kl., poz. ${x.position.toFixed(1)}`);
  }
} else {
  console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 6).join('\n'));
}
