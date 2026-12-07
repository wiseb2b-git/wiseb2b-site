// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  site: 'https://wiseb2b.eu',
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
    '/case-study-vmp/': { status: 301, destination: '/case-study/vmp/' }
  },
  integrations: [sitemap({
    filter: (page) =>
      !page.includes('/prezentacja-produktowa/') &&
      !page.includes('/fundusze-europejskie/'),
    serialize(item) {
      item.lastmod = new Date().toISOString();
      return item;
    },
  })],
});
