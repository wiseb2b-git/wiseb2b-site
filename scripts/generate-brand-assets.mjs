#!/usr/bin/env node
// Generuje public/favicon.ico i public/images/logo-wiseb2b-512.png (audyt SEO 2026-12-08).
// Uruchomienie z katalogu projektu: node scripts/generate-brand-assets.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

// favicon.ico: kontener ICO z obrazami PNG 16, 32 i 48 px, z tej samej ikony co favicon-150.png.
{
  const sizes = [16, 32, 48];
  const pngs = await Promise.all(sizes.map((s) => sharp('public/favicon-150.png').resize(s, s).png({ compressionLevel: 9 }).toBuffer()));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
  let offset = 6 + 16 * sizes.length;
  const entries = pngs.map((png, i) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(sizes[i], 0); e.writeUInt8(sizes[i], 1); // szerokość, wysokość
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);        // płaszczyzny, bity na piksel
    e.writeUInt32LE(png.length, 8); e.writeUInt32LE(offset, 12);
    offset += png.length;
    return e;
  });
  writeFileSync('public/favicon.ico', Buffer.concat([header, ...entries, ...pngs]));
  console.log('public/favicon.ico', offset, 'B');
}

// Logo do Organization w JSON-LD: PNG 512 x 512, kolorowe logo na białym tle, wyśrodkowane.
{
  const logo = await sharp('public/svg/logo-wiseb2b.svg', { density: 300 }).resize({ width: 432 }).png().toBuffer();
  await sharp({ create: { width: 512, height: 512, channels: 3, background: '#ffffff' } })
    .composite([{ input: logo, gravity: 'centre' }])
    .png({ compressionLevel: 9 })
    .toFile('public/images/logo-wiseb2b-512.png');
  console.log('public/images/logo-wiseb2b-512.png');
}

// Logo do maili (potwierdzenie formularza demo, 2026-12-09): białe logo, PNG 2x (wyświetlane 150 px szerokości),
// zapisane jako base64 w src/lib/email-logo.ts i dołączane do maila jako obraz CID (działa bez pobierania z sieci).
{
  const png = await sharp('public/svg/logo-wiseb2b-white.svg', { density: 300 }).resize({ width: 300 }).png({ compressionLevel: 9, palette: true }).toBuffer();
  const { width, height } = await sharp(png).metadata();
  writeFileSync('src/lib/email-logo.ts',
    `// Wygenerowane przez scripts/generate-brand-assets.mjs. Nie edytować ręcznie.\n` +
    `export const EMAIL_LOGO = { width: ${width / 2}, height: ${Math.round(height / 2)}, base64: '${png.toString('base64')}' };\n`);
  console.log('src/lib/email-logo.ts', png.length, 'B', width, 'x', height);
}
