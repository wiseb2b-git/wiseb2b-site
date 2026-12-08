// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import node from '@astrojs/node';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

// Mapa strony: lastmod to prawdziwa data ostatniej zmiany strony, nie data builda.
// Artykuły: dateModified (albo date) z frontmattera. Pozostałe strony: data ostatniego commita
// pliku strony i danych, z których korzysta. Bez gita (albo dla nowego pliku) lastmod pomijamy.
const SITE = 'https://wiseb2b.eu';
/** Dodatkowe źródła treści strony (poza jej plikiem .astro). */
const SITEMAP_DEPS = {
  '/': ['src/data/firma.ts'],
  '/funkcje/': ['src/content/funkcjonalnosci'],
  '/plany-wiseb2b/': ['src/content/obszary', 'src/data/ceny.ts'],
  '/partnerzy-wdrozeniowi/': ['src/content/partnerzy'],
  '/wdrozenia/': ['src/content/case-study'],
  '/baza-wiedzy/': ['src/content/baza-wiedzy'],
};
function gitDate(paths) {
  const existing = paths.filter((p) => existsSync(p));
  if (!existing.length) return undefined;
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...existing], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return out ? new Date(out).toISOString() : undefined;
  } catch {
    return undefined;
  }
}
function frontmatterDate(file) {
  if (!existsSync(file)) return undefined;
  const fm = readFileSync(file, 'utf8').split(/^---\s*$/m)[1] || '';
  const get = (key) => fm.match(new RegExp('^' + key + ':\\s*"?(\\d{4}-\\d{2}-\\d{2})', 'm'))?.[1];
  return get('dateModified') || get('date');
}
function pageLastmod(url) {
  const route = new URL(url).pathname;
  const slug = route.replace(/^\/|\/$/g, '');
  const article = slug.match(/^baza-wiedzy\/(.+)$/);
  if (article) return frontmatterDate(`src/content/baza-wiedzy/${article[1]}.md`);
  const study = slug.match(/^case-study\/(.+)$/);
  if (study) return gitDate([`src/content/case-study/${study[1]}.md`]);
  const page = slug === '' ? 'src/pages/index.astro' : [`src/pages/${slug}.astro`, `src/pages/${slug}/index.astro`].find((p) => existsSync(p));
  return gitDate([page, ...(SITEMAP_DEPS[route] || [])].filter(Boolean));
}
// Strony z noindex nie trafiają do mapy (lista musi zgadzać się z atrybutem noindex w plikach stron).
const SITEMAP_EXCLUDE = ['/prezentacja-produktowa/', '/fundusze-europejskie/', '/polityka-prywatnosci/'];

// https://astro.build/config
export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  output: 'server',
  // Domeny, pod którymi działa serwer (za Caddy). Bez tego Astro odrzuca POST formularzy jako cross-site.
  security: {
    allowedDomains: [
      { hostname: 'wiseb2b.eu', protocol: 'https' },
      { hostname: 'www.wiseb2b.eu', protocol: 'https' },
      { hostname: 'nowa.wiseb2b.eu', protocol: 'https' }, // próba generalna przed przełączeniem (P38)
      { hostname: '213.32.66.251', protocol: 'http', port: '4321' }, // serwer testowy
      { hostname: '213.32.66.251', protocol: 'http', port: '8001' }, // produkcja przez Caddy do czasu przełączenia DNS
    ],
  },
  // Serwer Node (standalone) na własnym hostingu: strony prerenderowane + /api/contact/ w SSR.
  adapter: node({ mode: 'standalone' }),
  // 301 ze starych adresów WordPressa (dawniej public/_redirects w formacie Netlify)
  redirects: {
    '/case-study/': { status: 301, destination: '/wdrozenia/' },
    '/platforma-b2b/': { status: 301, destination: '/platforma-commerce-b2b/' },
    '/platforma-b2b/agent-ai/': { status: 301, destination: '/agent-ai/' },
    '/platforma-b2b/panel-handlowca/': { status: 301, destination: '/panel-handlowca/' },
    '/platforma-b2b/funkcje/': { status: 301, destination: '/funkcje/' },
    '/platforma-b2b/integracje/': { status: 301, destination: '/integracje/' },
    '/platforma-b2b/proces-wdrozenia/': { status: 301, destination: '/proces-wdrozenia/' },
    '/platforma-b2b/bezpieczna-migracja/': { status: 301, destination: '/bezpieczna-migracja/' },
    '/platforma-b2b/pakiety-obszary-moduly/': { status: 301, destination: '/plany-wiseb2b/' },
    '/platforma-b2b/wersje/': { status: 301, destination: '/plany-wiseb2b/' },
    '/platforma-b2b/pakiety_obszary_moduly/': { status: 301, destination: '/plany-wiseb2b/' },
    '/dla-kogo/': { status: 301, destination: '/dla-dystrybutorow/' },
    '/dla-kogo/dla-dystrybutorow/': { status: 301, destination: '/dla-dystrybutorow/' },
    '/dla-kogo/dla-producentow/': { status: 301, destination: '/dla-producentow/' },
    '/wsparcie/': { status: 301, destination: '/zespol-wiseb2b/' },
    '/partnerzy/': { status: 301, destination: '/partnerzy-wdrozeniowi/' },
    '/partnerzy/sente/': { status: 301, destination: '/partnerzy-wdrozeniowi/' },
    '/partnerzy/satisfly/': { status: 301, destination: '/partnerzy-wdrozeniowi/' },
    '/prezentacja-produktowa/': { status: 301, destination: '/zamow-demo/' },
    '/case-study-triplex/': { status: 301, destination: '/case-study/triplex/' },
    '/case-study-vmp/': { status: 301, destination: '/case-study/vmp/' },
    // adresy z ruchem w Search Console bez odpowiednika (2026-12-08)
    '/case-study/liderzy-rynku-wdrazaja-wise/': { status: 301, destination: '/wdrozenia/' },
    '/2026/05/09/dedykowana-czy-gotowa-platforma-b2b-na-co-sie-zdecydowac/': { status: 301, destination: '/baza-wiedzy/dedykowana-czy-gotowa-platforma-b2b-na-co-sie-zdecydowac/' }
  },
  integrations: [sitemap({
    filter: (page) => !SITEMAP_EXCLUDE.some((p) => page.includes(p)),
    serialize(item) {
      const lastmod = pageLastmod(item.url);
      if (lastmod) item.lastmod = lastmod;
      else delete item.lastmod;
      return item;
    },
  })],
});
