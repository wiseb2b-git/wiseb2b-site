#!/usr/bin/env node
// Jednorazowa konwersja największych obrazów strony do WebP (audyt SEO 2026-12-08).
// Uruchomienie z katalogu projektu: node scripts/optimize-images.mjs
// Oryginały PNG/JPG zostają tam, gdzie wskazuje je og:image, JSON-LD albo frontmatter (lista w ustalenia-projektu.md).
import sharp from 'sharp';
import { statSync, existsSync } from 'node:fs';

const PUB = 'public';
// q: jakość WebP. w: opcjonalna maksymalna szerokość (tylko loga dużo większe niż ich miejsce na stronie).
// small: dodatkowy wariant <nazwa>-800.webp dla telefonów (srcset).
const PHOTO = 84; // zdjęcia
const UI = 90;    // zrzuty ekranu i mockupy (ostre krawędzie, tekst)
const LIST = [
  // zdjęcia
  ['/images/prezentacja-produktowa-hero.jpg', { q: PHOTO }],
  ['/images/pexels-fauxels-3182826-1.jpeg', { q: PHOTO }],
  ['/images/business-coworkers-shaking-hands-1536x1024.jpg', { q: 80, small: 800 }],
  ['/images/team-partnership.jpg', { q: PHOTO }],
  ['/images/startup-gcc67d2922_640.jpg', { q: PHOTO }],
  ['/images/iStock-669887502.jpg', { q: PHOTO }],
  ['/images/iStock-1039579142.jpg', { q: PHOTO }],
  ['/images/lg-screen-office-view.png', { q: 88 }],
  ['/images/mockup-of-a-man-using-a-macbook-on-a-wooden-desk.png', { q: 88 }],
  ['/images/man-macbook-desk.png', { q: 88 }],
  // zrzuty ekranu
  ['/images/Dashboard-1.png', { q: UI, small: 800 }],
  ['/images/agent-ai-mockup-02.png', { q: UI, small: 800 }],
  ['/images/agent-ai-email-to-cart.png', { q: UI, small: 800 }],
  ['/images/agent-ai-01.png', { q: UI, small: 800 }],
  ['/images/panel-handlowca-oferta.png', { q: UI, small: 800 }],
  ['/images/panel-handlowca-dashboard.png', { q: UI }],
  ['/images/panel-handlowca-karta-klienta.png', { q: UI }],
  ['/case-study/triplex/browser-blender-4-811x608.png', { q: UI }],
  ['/case-study/triplex/browser-blender-1-397x298.png', { q: UI }],
  ['/case-study/triplex/browser-blender-3-397x298.png', { q: UI }],
  ['/case-study/vmp/vmp-homepage.png', { q: UI, small: 800 }],
  ['/case-study/vmp/vmp-product-detail.png', { q: UI, small: 800 }],
  ['/case-study/vmp/vmp-listing.png', { q: UI, small: 800 }],
  ['/images/fundusze.png', { q: 92 }],
  // loga klientów (pliki wielokrotnie większe niż miejsce na stronie: 140 x 50 px)
  ['/images/logo-intermal.png', { q: 92, w: 420 }],
  ['/images/logo-momenti.jpg', { q: 92, w: 420 }],
  ['/images/logo-vmp.jpg', { q: 92, w: 420 }],
  ['/case-study/vmp/vmp-logo.png', { q: 92 }],
];

const kb = (p) => Math.round(statSync(p).size / 1024);
let before = 0, after = 0;
for (const [src, o] of LIST) {
  const input = PUB + src;
  // Oryginały, do których nic się już nie odwołuje, usunięto z repo po konwersji (są w historii gita).
  if (!existsSync(input)) { console.log(`pomijam (brak oryginału): ${src}`); continue; }
  const out = input.replace(/\.(png|jpe?g)$/i, '.webp');
  let img = sharp(input);
  if (o.w) img = img.resize({ width: o.w, withoutEnlargement: true });
  await img.webp({ quality: o.q, alphaQuality: 100, effort: 6, smartSubsample: true }).toFile(out);
  let extra = '';
  if (o.small) {
    const s = out.replace(/\.webp$/, `-${o.small}.webp`);
    await sharp(input).resize({ width: o.small }).webp({ quality: o.q, alphaQuality: 100, effort: 6, smartSubsample: true }).toFile(s);
    extra = `, ${o.small}w: ${kb(s)} KB`;
  }
  before += kb(input); after += kb(out);
  console.log(`${String(kb(input)).padStart(5)} KB -> ${String(kb(out)).padStart(4)} KB  ${out.replace(PUB, '')}${extra}`);
}
console.log(`razem: ${before} KB -> ${after} KB`);

// Tło hero podstron: ten sam obraz co kv-background.png, spłaszczony na kolorze tła hero (--kv-dark, #20262E).
// Kanał alfa zajmował ponad 90% pliku (286 KB); bez niego obraz wygląda tak samo i waży ok. 25 KB.
{
  const out = `${PUB}/images/kv-hero-bg.webp`;
  await sharp(`${PUB}/images/kv-background.png`).flatten({ background: '#20262E' }).webp({ quality: 95, effort: 6 }).toFile(out);
  console.log(`tło hero: ${kb(out)} KB`);
}
