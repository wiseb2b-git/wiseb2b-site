// Warianty WebP obrazów z public/ (generuje je scripts/optimize-images.mjs).
// Frontmatter i JSON-LD zostają przy PNG/JPG (og:image, Article.image); <img> na stronie dostaje WebP, jeśli plik istnieje.
import { existsSync } from 'node:fs';
import path from 'node:path';

const inPublic = (src: string) => existsSync(path.join(process.cwd(), 'public', src));

/** Ścieżka wariantu WebP albo oryginał, gdy wariantu nie ma. */
export function webp(src: string): string {
  const w = src.replace(/\.(png|jpe?g)$/i, '.webp');
  return w !== src && inPublic(w) ? w : src;
}

/** srcset z mniejszym wariantem (<nazwa>-800.webp) dla telefonów; undefined, gdy go nie ma. */
export function webpSrcset(src: string, fullWidth?: number): string | undefined {
  const w = webp(src);
  const small = w.replace(/\.webp$/, '-800.webp');
  if (!fullWidth || small === w || !inPublic(small)) return undefined;
  return `${small} 800w, ${w} ${fullWidth}w`;
}
