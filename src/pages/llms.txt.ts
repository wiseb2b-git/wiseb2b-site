// llms.txt generowany przy buildzie, żeby ceny brać z src/data/ceny.ts (jedno miejsce na ceny).
import type { APIRoute } from 'astro';
import { CENY_PLANOW, formatCena } from '../data/ceny';

export const prerender = true;

const plany = Object.values(CENY_PLANOW).map((p) => `${p.nazwa} od ${formatCena(p.kwota)}`).join(', ');

const tresc = `# WiseB2B

> WiseB2B to platforma Commerce B2B dla dystrybutorów, hurtowni i producentów. W jednym środowisku łączy sklep eCommerce B2B, Panel Handlowca (Sales CRM) i agentów AI, działających na danych z ERP. Dostępna w chmurze (WiseB2B Cloud) oraz OnPremise z dostępem do kodu źródłowego. Producent: WiseB2B Sp. z o.o., Wrocław.

## Główne elementy platformy

- **eCommerce B2B**: samoobsługa klienta biznesowego: indywidualne ceny i rabaty z ERP, kredyt kupiecki, autoryzacja zamówień, subkonta, miejsca odbioru.
- **Panel Handlowca**: Sales CRM wbudowany w platformę: ofertowanie, monitoring aktywności klientów, cele sprzedażowe, zadania i follow-upy.
- **Agenci AI**: Agent Klienta (m.in. Email-2-Cart: zamówienie z maila do koszyka), Agent Handlowca (oferty i rekomendacje działań), Agent Administratora (operacje masowe).
- **Rozwój bez naruszania kodu standardowego**: architektura pluginowa, DevStudio, Client API i Admin API.

## Fakty

- 37 modułów w 13 obszarach funkcjonalnych.
- Plany WiseB2B Cloud: ${plany} netto miesięcznie. Bez opłat od obrotu (GMV).
- Gotowe integracje z ERP: Teneum, Comarch XL, Comarch Optima, enova365, Subiekt. Inne systemy (np. SAP, Oracle, IFS, Dynamics) przez Apilo, n8n lub API.
- Triplex: przez platformę przechodzi 46,36% zamówień i 49,55% obrotu.
- VMP Group: czas obsługi zamówienia krótszy o 60%, o 45% mniej zapytań do BOK.
- Dystrybutor części do maszyn rolniczych (120 mln zł obrotu, 840 klientów): 42% zamówień bez weryfikacji handlowca.

## Najważniejsze strony

- [Platforma Commerce B2B](https://wiseb2b.eu/platforma-commerce-b2b/)
- [Panel Handlowca](https://wiseb2b.eu/panel-handlowca/)
- [Agent AI](https://wiseb2b.eu/agent-ai/)
- [Funkcje](https://wiseb2b.eu/funkcje/)
- [Integracje](https://wiseb2b.eu/integracje/)
- [Proces wdrożenia](https://wiseb2b.eu/proces-wdrozenia/)
- [Bezpieczna migracja](https://wiseb2b.eu/bezpieczna-migracja/)
- [Plany i ceny](https://wiseb2b.eu/plany-wiseb2b/)
- [Dla dystrybutorów](https://wiseb2b.eu/dla-dystrybutorow/)
- [Dla producentów](https://wiseb2b.eu/dla-producentow/)
- [Wdrożenia](https://wiseb2b.eu/wdrozenia/)
- [Case study: Triplex](https://wiseb2b.eu/case-study/triplex/)
- [Case study: VMP](https://wiseb2b.eu/case-study/vmp/)
- [Zespół WiseB2B](https://wiseb2b.eu/zespol-wiseb2b/)
- [Partnerzy wdrożeniowi](https://wiseb2b.eu/partnerzy-wdrozeniowi/)
- [O nas](https://wiseb2b.eu/o-nas/)
- [Zamów demo](https://wiseb2b.eu/zamow-demo/)

## Baza wiedzy

- [eCommerce w modelu B2B](https://wiseb2b.eu/baza-wiedzy/e-commerce-w-modelu-b2b/)
- [Dedykowana czy gotowa platforma B2B](https://wiseb2b.eu/baza-wiedzy/dedykowana-czy-gotowa-platforma-b2b-na-co-sie-zdecydowac/)
- [Jak wybrać najlepszą platformę B2B](https://wiseb2b.eu/baza-wiedzy/jak-wybrac-najlepsza-platforme-b2b/)
- [Korzyści z wdrożenia platformy B2B](https://wiseb2b.eu/baza-wiedzy/korzysci-z-wdrozenia-platformy-b2b/)
- [Panel Handlowca w B2B: dlaczego warto zainwestować](https://wiseb2b.eu/baza-wiedzy/panel-handlowca-w-b2b-dlaczego-warto-zainwestowac-w-nowoczesne-narzedzie-sprzedazowe/)

## Kontakt

- Telefon: +48 71 78 47 933
- E-mail: kontakt@wiseb2b.eu
- LinkedIn: https://www.linkedin.com/company/wiseb2b/
- Facebook: https://www.facebook.com/wiseb2b
`;

export const GET: APIRoute = () =>
  new Response(tresc, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
