# WiseB2B Site — migracja WordPress → Astro

## Co to jest
Strona marketingowa firmy WiseB2B (platforma e-Commerce B2B). Źródłem prawdy wizualnej jest plik Figma (`WiseB2B.eu.fig`) oraz stary WordPress (od 2026-12-07 pod `old.wiseb2b.eu`; `wiseb2b.eu` to już nowa strona). Cel: odwzorowanie nowego Key Visual z Figma/WP w Astro SSG.

## Pamięć i ustalenia (ZASADA)
- **Nie zapisujemy niczego w pamięci Claude** (auto-memory, `~/.claude/projects/.../memory`). Wszystko, co ma przetrwać między sesjami, zapisujemy w plikach projektu.
- Zasady ogólne i techniczne: ten plik (`CLAUDE.md`). Uwaga: repo jest publiczne, więc tu tylko informacje, które mogą być jawne.
- Decyzje, ustalenia z CEO, zasady treści i stan prac: `.knowledge/projekt/ustalenia-projektu.md`. **Przeczytaj go na początku każdej sesji** i dopisuj tam nowe decyzje z datą.

## Źródło prawdy dla treści (copywriting, marketing)
**Księga marketingowa = jedyne pliki w głównym katalogu `.knowledge/`.** To one są źródłem prawdy o marce, ofercie i komunikacji:
1. `.knowledge/WiseB2B - kontekst marketingowy.md`: **MASTER**. Produkt, klienci (ICP), persony, konkurencja, wyróżniki, obiekcje, dowody i liczby, ceny, głos marki, słownik pisowni. Skille czytają go przez `.agents/product-marketing.md` (symlink).
2. `.knowledge/WiseB2B - mapa komunikacji.md`: stała warstwa komunikacji (rdzeń marki, pozycjonowanie, filary, warstwa bezpieczeństwa) i rola każdej strony. Bez własnych faktów: liczby i słownik bierze z kontekstu.

**Teksty stron:** `.knowledge/teksty/<strona>.md` (copy deck, sekcja po sekcji w kolejności z Figmy). Zmiana tekstu: najpierw w copy decku, potem w `src/`.

**Materiały wspierające** (podkatalogi `.knowledge/`, nie są źródłem prawdy, służą do pogłębienia lub sprawdzenia):
- `marketing/`: dokumenty sprzedażowe CEO (persony, konkurencja, przegrane deale, proces zakupu). Tylko do odczytu.
- `zrodla/`: PDF-y CEO (szkolenia, opis rozwiązania, przykłady wdrożeń, case VMP).
- `produkt/`: katalog modułów i cennik modułów (dla stron Funkcje i Plany).
- `projekt/`: ustalenia z CEO, decyzje do podjęcia, spis katalogu.
- `archiwum/`: stare notatki (m.in. próbka głosu CEO), audyt.

**Hierarchia przy sprzecznościach:** decyzje CEO (`projekt/ustalenia-projektu.md`) > księga marketingowa > `marketing/` > `zrodla/` > strona z maja > `produkt/`, `archiwum/`. Otwarte sprzeczności: `projekt/decyzje-do-podjecia.md`. Gdy materiał wspierający jest nowszy lub dokładniejszy niż księga, **najpierw aktualizujemy księgę**, potem teksty.

**Nazewnictwo w rozmowie z CEO: zawsze podawaj nazwę pliku**, nie skrót myślowy:
| Pojęcie | Plik |
|---|---|
| księga marketingowa | `.knowledge/WiseB2B - kontekst marketingowy.md` + `.knowledge/WiseB2B - mapa komunikacji.md` |
| dokumenty marketingowe CEO | `.knowledge/marketing/00_directives.md` … `07_qualification.md` |
| ustalenia z CEO | `.knowledge/projekt/ustalenia-projektu.md` |
| decyzje do podjęcia (P##) | `.knowledge/projekt/decyzje-do-podjecia.md` |
| teksty stron (copy deck) | `.knowledge/teksty/<strona>.md` |
| próbka głosu CEO | `.knowledge/archiwum/WiseB2B - baza wiedzy - informacje podstawowe.md` |
| strona z maja (wersja CEO) | `/home/ubuntu/wiseb2b_site_old`, zrzut tekstów `.analiza-tmp/A_old/` |

**Zasady dla copywritera:** teksty CEO (strona z maja, Figma) to prawdziwy głos: poprawiamy fakty, słownik i strukturę, nie piszemy od nowa (skill `copywriting`, sytuacja B). Nie usuwamy liczb bez zgody CEO. Nie podważamy funkcji opisanych w materiałach. Opis skilli: `.claude/README.md`.

## Stan projektu
Migracja jest w trakcie. Struktura stron, routing, redirecty, design tokens, header, footer i komponenty są gotowe. Strony mają treść i layout, ale **wizualnie nie odpowiadają Figma/WP**. Główne zadanie: przejść stronę po stronie i doprowadzić wygląd do zgodności z nowym KV z Figmy.

Co zrobione:
- Nowy design system (tokeny w `src/styles/tokens.css`, font Manrope, paleta fioletowa `#512da8`)
- Wszystkie strony istnieją pod nowymi flat URL-ami (21 stron .astro)
- Redirecty 301 w `astro.config.mjs` (`redirects`, stare nested URL-e → nowe flat)
- Header, Footer, CtaBlock, CookieBar, ArticleCards jako komponenty
- Content Collections: baza-wiedzy (5), funkcjonalnosci (16), obszary (13), case-study (2), partnerzy (2)
- CSS: `global.css` zawiera wszystkie style. Stare WP CSS (otree, theme-inline, styles.min) usunięte
- Animacje: IntersectionObserver (`.lm-observer`) i Swiper.js zachowane, WOW.js usunięty

Co wymaga pracy:
- Homepage hero i sekcje nie odpowiadają Figma (user zgłosił: "wygląda zupełnie inaczej niż na projekcie Figma")
- Każda strona wymaga audytu wizualnego i porównania z Figma/WP
- Responsive (mobile, tablet) do przetestowania
- Formularze, Lighthouse, structured data do weryfikacji

## Lokalizacja
- Projekt: `C:\projects\wiseb2_site`
- GitHub: `https://github.com/wiseb2b-git/wiseb2b-site.git` (publiczne)
- Hosting: własny serwer z Caddy (HTTPS, reverse proxy po subdomenach). Strona działa jako serwer Node (`@astrojs/node`, tryb standalone, wersja przypięta do 10.0.2 pod Astro 6.0.4). Netlify nieużywany od 2026-11.
- Formularze (`/api/contact/`) wysyłają maile przez SMTP: zmienne `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO`, `MAIL_FROM` w środowisku procesu. Domeny, z których przyjmujemy POST, są w `security.allowedDomains` w `astro.config.mjs` (nowa domena = wpis tam).
- Antyspam formularzy (od 2026-12-08): honeypot `bot-field`, niewidoczny widget ALTCHA (`src/components/AltchaGuard.astro`, proof of work, bez cookies), wyzwanie z `/api/altcha/`, weryfikacja w `src/lib/altcha.ts` (podpis HMAC, minimum 3 s od wydania wyzwania, jednorazowe rozwiązanie). Klucz w zmiennej `ALTCHA_HMAC_KEY` (bez niej proces używa losowego klucza i ostrzega w logu). Odrzucone zgłoszenie dostaje 200 jak przy honeypocie, a w logu jest linia `Form rejected as spam` z powodem. Każdy nowy formularz do `/api/contact/` musi mieć `<AltchaGuard />` i przed wysyłką `await window.wiseAltcha.ready(form)`.
- Stary WordPress: `https://old.wiseb2b.eu` (hosting home.pl, certyfikat nieważny, `curl -k`). Nowa strona: `https://wiseb2b.eu`

## Zasoby do pracy (LOKALNE, nie używaj MCP)

### Plik Figma (źródło prawdy wizualnej)
- Plik: `WiseB2B.eu.fig` (13MB, w katalogu głównym projektu)
- Format: ZIP z `canvas.fig` (binary fig-kiwi v106), `thumbnail.png`, `meta.json`, `images/`
- Konwersja do JSON: `npx @grida/refig convert "C:\projects\wiseb2_site\WiseB2B.eu.fig" -o OUTPUT.grida1 --preserve-figma-ids`
- Wynik: plik `.grida1` (17MB, 25909 nodów, 1 strona). Hierarchia: `document.links['scene-1']` zawiera 25 top-level frame'ów, `document.links['NODE_ID']` zawiera dzieci danego noda, `document.nodes['NODE_ID']` zawiera właściwości (kolory, fonty, wymiary, tekst)
- Renderowanie node'a do PNG: `npx @grida/refig "WiseB2B.eu.fig" --node "NODE_ID" --format png -o output.png`
- Figma file key (do MCP, gdyby lokalnie nie wystarczyło): `qlBg9CuuhhtG6zaaSLf8Qv`

**Mapa stron w Figma (node ID):**

| Node ID | Nazwa | URL |
|---|---|---|
| `1:2` | [Desktop] Home | `/` |
| `35:2` | [Desktop] About | `/o-nas/` |
| `51:2` | [Desktop] Implementations | `/wdrozenia/` |
| `51:875` | [Desktop] Support > Partners | `/partnerzy-wdrozeniowi/` |
| `51:1818` | [Desktop] Support > Team | `/zespol-wiseb2b/` |
| `61:2815` | [Desktop] For whom > For producers | `/dla-producentow/` |
| `68:124` | [Desktop] For whom > For distributors | `/dla-dystrybutorow/` |
| `68:1210` | [Desktop] For whom > Safe migration | `/bezpieczna-migracja/` |
| `95:64` | [Desktop] B2B Platform > Commerce B2B | `/platforma-commerce-b2b/` |
| `117:384` | [Desktop] B2B Platform > AI Agent | `/agent-ai/` |
| `119:1488` | [Desktop] B2B Platform > Merchant panel | `/panel-handlowca/` |
| `125:2482` | [Desktop] B2B Platform > Plans | `/plany-wiseb2b/` |
| `141:3840` | [Desktop] B2B Platform > Features | `/funkcje/` |
| `150:237` | [Desktop] B2B Platform > Integration | `/integracje/` |
| `160:1295` | [Desktop] B2B Platform > Implementation process | `/proces-wdrozenia/` |
| `160:2284` | [Desktop] Request Demo | `/zamow-demo/` |
| `160:3209` | [Desktop] Knowledge base | `/baza-wiedzy/` |
| `160:4116` | [Desktop] Knowledge base > Entry | `/baza-wiedzy/[slug]/` |

### Kopia WordPressa (archiwum)
- Pliki starego WP (motyw Elementor, uploads, GIF-y z `lp/`, dwie kopie zapasowe wpvivid z maja i czerwca 2026) są spakowane w `archiwum/wordpress-kopia-plikow-2026-11.tar.zst` (poza gitem, 2026-12-08). Rozpakowanie jednego katalogu: `tar -I zstd -xf archiwum/wordpress-kopia-plikow-2026-11.tar.zst wp/wp-content/uploads/2026/05`
- Elementor trzyma treść w bazie, nie w plikach. Do treści starej strony: `curl -sk -L "https://old.wiseb2b.eu/podstrona/"`
- Grafiki potrzebne nowej stronie są już w `public/`. Obrazy stron z Figmy generujemy na bieżąco (`npx @grida/refig`), bez trzymania katalogu renderów.

### Wiedza biznesowa
Katalog `.knowledge/` zawiera materiały o marce, ofercie i zasadach komunikacji. Spis, role plików i hierarchia źródeł: `.knowledge/README.md`. Master dla skilli marketingowych: `.knowledge/WiseB2B - kontekst marketingowy.md`. Przy tworzeniu treści czerpać z tych materiałów. `.knowledge/screenshots` zawiera printscreeny z platformy WiseB2B.

## Stos technologiczny
- **Astro 6** z SSR (`output: 'server'`, adapter `@astrojs/node`), strony mają `export const prerender = true`, w SSR działa tylko `/api/contact/`
- **Astro Content Collections** (5 kolekcji, patrz niżej)
- Czysty HTML/CSS, skrypty inline, brak frameworka JS
- Font: **Manrope** z własnego serwera (od 2026-12-08, bez Google Fonts): `public/fonts/manrope-latin.woff2` i `manrope-latin-ext.woff2` (plik zmienny, wagi 400 do 800), `@font-face` z `font-display: swap` na początku `global.css`, preload obu plików w `BaseLayout.astro`
- Node.js >= 22.12.0

## Architektura CSS
Stare pliki WP CSS zostały usunięte. Zostały tylko:

1. `src/styles/bootstrap-grid.min.css` — grid, `.container` (max-width via `--container-max-width: 1140px`). Od 2026-12-08 importowany w `BaseLayout.astro` przed tokenami, więc trafia do tego samego pliku CSS co `global.css` (jedno żądanie blokujące render zamiast trzech)
2. `public/css/swiper-bundle.min.css` — karuzele Swiper.js. Ładowany tylko na stronach z karuzelą: `<BaseLayout swiper>` (dziś strona główna i `/wdrozenia/`)
3. `src/styles/tokens.css` — design tokens (kolory, fonty, spacing, radius, shadows, z-index)
4. `src/styles/global.css` — wszystkie style strony: reset, header, footer, sekcje stron, komponenty, responsive

### System typografii KV (od 2026-11-25, ZASADA)
- **Rozmiar, grubość, interlinię i kolor tekstu treści ustalają wyłącznie klasy `.kv-*`.** Wartości to tokeny `--kv-*` w `src/styles/tokens.css` (z Figmy, z wersją mobilną). Klasy są w bloku „SYSTEM TYPOGRAFII KV” na końcu `global.css`, w `@layer kv` z `!important`, więc wygrywają z każdą regułą komponentu.
- Klasy: `kv-h1` (hero), `kv-h2` (sekcja), `kv-h3`, `kv-title-lg` (duża karta), `kv-title` (karta, FAQ), `kv-lead`, `kv-text`, `kv-small`, `kv-eyebrow`, `kv-stat`, `kv-num`.
- Od 2026-12-07 także: `kv-label` (pigułka, odznaka, etykieta pola formularza, filtr; 14 px, kolor z komponentu), `kv-micro` (kategoria i data na zdjęciu karty, 12 px), `kv-prose` (kontener treści z Markdowna: artykuły). Teksty w środku klasy KV (link, wyróżnienie) dziedziczą jej rozmiar.
- **Smoke test sprawdza rozmiar każdego tekstu na każdej stronie, także w ukrytych okienkach formularzy.** Tekst spoza skali `--kv-fs-*` to błąd („tekst poza skalą KV”). Jedyne wyjątki: hero strony głównej i cena planu. Nowy element bez klasy `.kv-*` nie przejdzie testu.
- Kontekst tła: `kv-on-dark` na kontenerze z ciemnym tłem lub zdjęciem (biały tytuł, jasny tekst), `kv-on-accent` na fioletowym tle, `kv-on-light` na jasnej karcie wewnątrz ciemnej sekcji. Kolor nigdy nie jest ustawiany per komponent.
- Style komponentów (`.box`, `.hp-why__card`…) ustalają tylko układ: odstępy, tła, siatki. **Nie dodajemy `font-size` w stylach komponentów ani stylów per strona.** Zmiana typografii = zmiana tokenu.
- Stare klasy z WordPressa (`h2_semi`, `p_regular_3`, `p_semi_2`…) są usunięte; smoke test pilnuje, żeby nie wróciły. Wyjątek: `p_semi_3` (cena w Planach).
- Akcent w nagłówku: `<span>` wewnątrz `kv-h*` (kolor ze stylu sekcji).
- **Domyślne style elementów (od 2026-12-07).** Tekst bez klasy w `<main>` wygląda jak tekst serwisu: `p` i `li` = `kv-text`, `h1` = `kv-h1`, `h2` = `kv-h2`, `h3` = `kv-h3`, `h4` = `kv-title`, `small` = `kv-small`, z kolorami z `--kv-c-*` (więc działają konteksty `kv-on-dark`, `kv-on-accent`, `kv-on-light`). Reguły są na początku `@layer kv`, bez `!important` i z zerową specyficznością (`:where(main) …`), więc każda klasa `.kv-*` wygrywa. Pomijają wnętrze elementu z rolą KV (dziedziczy po nim), formularze, hero strony głównej i cenę planu. Nagłówek strony i stopka są poza `<main>`, więc ich nie dotyczą. Uwaga: reguła komponentu spoza warstwy wygrywa z domyślnym stylem, dlatego style komponentów nie ustalają typografii.
- Stare reguły typografii z WordPressa w stylach komponentów zostały usunięte tam, gdzie nie zmieniały wyglądu (sprawdzone automatycznie na wszystkich stronach w 1440 i 390 px). Zostały świadome wyjątki: nagłówek strony, menu, stopka, przyciski `.btn`, formularze, hero strony głównej (`.hp-hero__title`, rotator haseł) i cena planu (`.plan__monthly-amount`, `p_semi_3`).

### System boxów KV (od 2026-12-08, ZASADA)
- **Szerokość, marginesy boczne, tło, zaokrąglenie, wewnętrzne odstępy, ramkę i cień sekcji, paneli i kart pod hero ustalają wyłącznie klasy wzorców.** Wartości to tokeny w `src/styles/tokens.css` (blok „System boxów KV”, z Figmy, ramka 1600 px), klasy są w bloku „SYSTEM BOXÓW KV” na końcu `global.css`, w `@layer kv` z `!important`, tak jak typografia.
- Wzorce (Figma: panel 1480 px z wcięciem 60 px, promień 20, odstęp między blokami 120 px):
  - `kv-section`: sekcja na białym tle; rytm pionowy (połowa `--kv-space` u góry i u dołu), kontener treści `--kv-wide` (1480) z wcięciem `--kv-gutter` (60 / 40 / 20 px).
  - `kv-band` (`--gray`, `--dark`): pas na całą szerokość okna, bez zaokrągleń, tło #FBFBFB / #F3F3F3 / #20262E.
  - `kv-panel` (`--dark`, `--narrow`, `--accent`): zaokrąglony panel #FBFBFB / #20262E, szerokość 1480 z wcięciem od okna, odstęp 60 / 60 (wąski 980 px: FAQ, cytat).
  - `kv-card` (`--lg`, `--outline`, `--flush`, `--dark`, `--accent`): karta #F6F6F6, promień 20, odstęp 28, bez ramki i cienia; w ciemnym panelu lub pasie #262E38.
  - `kv-tile` (`--light`): mały kafelek (wiersz statystyki, element listy), #EEEEEE, promień 10. `kv-cell`: komórka połączonej siatki (Dla kogo, Funkcje). `kv-media`: ramka zdjęcia lub wideo (promień 20). `kv-deco`: fioletowe ozdobniki zza lewego górnego i prawego dolnego narożnika siatki kart (tokeny `--kv-deco-*`).
- Pierwszy blok pod hero ma pełny odstęp `--kv-space` (120 px). Ciemny panel i pas same ustawiają kolory tekstu jak `kv-on-dark`.
- Style komponentów ustalają tylko układ wewnątrz (siatki, kolumny, obrazy). **Nie dodajemy w komponentach `background`, `border-radius`, `padding`, `border`, `box-shadow` ani szerokości dla sekcji i kart.** Zmiana wyglądu boxów = zmiana tokenu.
- **Smoke test zgłasza box spoza systemu:** sekcję w `<main>` pod hero bez `kv-section`/`kv-band`/`kv-panel` oraz element (min. 160 x 60 px) z własnym widocznym tłem, pełną ramką lub cieniem bez klasy wzorca. Wyjątki (lista `BOX_ALLOW` w `scripts/smoke.mjs`): pasek newslettera, tabela „Dlaczego Agent AI”, schemat Client/Admin API.

Kolejność w wynikowym pliku CSS wynika z kolejności importów w `BaseLayout.astro`: bootstrap-grid, tokeny, `global.css`. Nie definiować `.container` (robi to bootstrap-grid).

## Obrazy, mapa strony, hero (od 2026-12-08)
- **Obrazy rastrowe na stronie podajemy w WebP.** Konwersja: `node scripts/optimize-images.mjs` (lista plików i jakość w skrypcie). Każdy `<img>` ma `width` i `height`, poniżej pierwszego ekranu `loading="lazy"`, szerokie zrzuty mają `srcset` z wariantem `-800.webp`. W szablonach z frontmattera używamy `webp()` i `webpSrcset()` z `src/lib/images.ts`; frontmatter, `og:image` i JSON-LD zostają przy PNG/JPG.
- **Tło hero podstron:** `public/images/kv-hero-bg.webp` (25 KB, bez kanału alfa), preload w `BaseLayout.astro` (`heroBg`, domyślnie włączony; strona główna podaje `heroBg={false}`).
- **Mapa strony:** `lastmod` to data ostatniego commita pliku strony i jej danych (lista `SITEMAP_DEPS` w `astro.config.mjs`), a dla artykułów `dateModified` z frontmattera. Strona z `noindex` musi być dopisana do `SITEMAP_EXCLUDE`.
- **Favicon i logo do danych strukturalnych:** `public/favicon.ico` i `public/images/logo-wiseb2b-512.png` generuje `node scripts/generate-brand-assets.mjs`.
- **Formularze:** każde pole ma etykietę powiązaną przez `for`/`id` albo `aria-label`; id z prefiksem formularza (`demo-`, `newsletter-`), żeby były unikalne na stronie.

## Animacje
- **IntersectionObserver** — klasa `.lm-observer` (opacity 0→1), skrypt w `BaseLayout.astro`
- **Swiper.js** — karuzele na stronie głównej i `/wdrozenia/` (`public/js/swiper-bundle.min.js`). CSS i JS ładują się tylko tam, gdzie strona poda `<BaseLayout swiper>`; nowa strona z karuzelą musi dodać ten atrybut
- `public/js/custom.js` — skrypt ze starego motywu (jego karuzele działają tylko, gdy Swiper jest załadowany)

## Struktura plików

### Layouty i komponenty
- `src/layouts/BaseLayout.astro` — główny layout, CSS, JS, IntersectionObserver, structured data
- `src/components/Header.astro` — nawigacja z submenu (hover), sticky, mobile hamburger
- `src/components/Footer.astro` — stopka (bez scoped CSS, globalne klasy)
- `src/components/CtaBlock.astro` — blok CTA z formularzami (na każdej stronie przed footerem)
- `src/components/CookieBar.astro` — pasek cookies
- `src/components/ArticleCards.astro` — lista artykułów z kolekcji

### Strony (21 plików .astro)
```
src/pages/index.astro                 /
src/pages/platforma-commerce-b2b.astro /platforma-commerce-b2b/
src/pages/agent-ai.astro              /agent-ai/
src/pages/panel-handlowca.astro       /panel-handlowca/
src/pages/funkcje.astro               /funkcje/
src/pages/integracje.astro            /integracje/
src/pages/proces-wdrozenia.astro      /proces-wdrozenia/
src/pages/bezpieczna-migracja.astro   /bezpieczna-migracja/
src/pages/plany-wiseb2b.astro         /plany-wiseb2b/
src/pages/dla-dystrybutorow.astro     /dla-dystrybutorow/
src/pages/dla-producentow.astro       /dla-producentow/
src/pages/zespol-wiseb2b.astro        /zespol-wiseb2b/
src/pages/partnerzy-wdrozeniowi.astro /partnerzy-wdrozeniowi/
src/pages/wdrozenia.astro             /wdrozenia/
src/pages/o-nas.astro                 /o-nas/
src/pages/zamow-demo.astro            /zamow-demo/
src/pages/case-study-triplex.astro    /case-study-triplex/
src/pages/case-study-vmp.astro        /case-study-vmp/
src/pages/fundusze-europejskie.astro  /fundusze-europejskie/
src/pages/baza-wiedzy/index.astro     /baza-wiedzy/
src/pages/baza-wiedzy/[...slug].astro /baza-wiedzy/[slug]/
```

### Content Collections
- `src/content/baza-wiedzy/` (5 artykułów .md)
- `src/content/funkcjonalnosci/` (16 wpisów, popup grid na `/funkcje/`)
- `src/content/obszary/` (13 wpisów, tabela porównawcza na `/plany-wiseb2b/`)
- `src/content/case-study/` (2: triplex, vmp)
- `src/content/partnerzy/` (2: satisfly, sente)

## Nawigacja (z WP, zaimplementowana w Header.astro)
```
Platforma B2B ▾
  Platforma Commerce B2B    → /platforma-commerce-b2b/
  Agent AI                  → /agent-ai/
  Panel Handlowca           → /panel-handlowca/
  Funkcje                   → /funkcje/
  Integracje                → /integracje/
  Proces wdrożenia          → /proces-wdrozenia/
  Bezpieczna migracja       → /bezpieczna-migracja/

Dla kogo? ▾
  Dla dystrybutorów         → /dla-dystrybutorow/
  Dla producentów           → /dla-producentow/

Plany WiseB2B Cloud         → /plany-wiseb2b/

Wsparcie ▾
  Zespół WiseB2B            → /zespol-wiseb2b/
  Partnerzy wdrożeniowi     → /partnerzy-wdrozeniowi/

Wdrożenia                   → /wdrozenia/
O nas                       → /o-nas/
Baza wiedzy                 → /baza-wiedzy/
[CTA] Zamów demo            → /zamow-demo/
```

## Wzorce wizualne z Figma (nowy KV)
- Header: biały, logo wise + B2B (wersja kolorowa `logo-wiseb2b.svg`), nawigacja ciemna (`#20262e`), CTA "Zamów demo" w `#512da8`
- Hero sekcje: ciemne tło z dekoracyjnym SVG (siatka linii), biały tekst, fioletowy CTA pill, badge "Commerce B2B Platform" z ikoną błyskawicy, screenshot dashboardu na dole
- Font: Manrope (jak w Figmie; od 2026-11-24 także w tokenach)
- Karty: `#F6F6F6`, bez ramki, border-radius 20px; ikona w kafelku `#EEEAF6` (blok „KV z Figmy” w `global.css`). Typografia: tylko klasy `.kv-*` (sekcja „System typografii KV”), boxy: tylko klasy wzorców (sekcja „System boxów KV”)
- Panele: jasny `#FBFBFB` i ciemny `#20262e`, border-radius 20px, 1480 px z wcięciem 60 px
- Newsletter/CTA bar: gradient fioletowy
- Footer: ciemny, 4 kolumny, ikony LinkedIn+Facebook
- Pasek funduszy EU na górze strony: zachowany

## Polecenia
```bash
npm run dev      # dev server (SSR mode, prerendered pages mogą zwracać 404)
npm run build    # produkcyjny build do dist/
npm start        # serwer Node z buildu: HOST=0.0.0.0 PORT=4321 npm start (TUTAJ testować)
```

## Znane problemy / pułapki
- **Dev server vs preview**: W trybie SSR (`npm run dev`) strony z `prerender = true` mogą zwracać 404. Do testowania używać `npm run build && npm start`
- **Nie definiować `.container`** w global.css (robi to bootstrap-grid)
- **Scoped CSS w komponentach** psuje style. Header i Footer używają globalnych klas
- **Z-index**: header=150, top-header-bar=151, mobile-menu=200, cookie=250, modal=300
- **Sticky header**: osobne overrides dla `.header--sticky`

## Zasady pracy
- **Długie zadania nie blokują sesji (prośba CEO 2026-12-07):** smoke test, audyty, pomiary Lighthouse, czekanie na DNS i podobne uruchamiamy w tle albo przez subagenta. W tym czasie sesja odpowiada na pytania, a o starcie i wyniku informujemy od razu.
- **Każda zmiana na produkcji idzie procesem ze skilla `wdrozenie-strony` (od 2026-12-09, prośba CEO):** wersja testowa, testy, raport różnic (`scripts/raport-zmian.mjs`), raport dla CEO i jego zgoda przed pushem, weryfikacja po wdrożeniu, wpis w dzienniku `.knowledge/dziennik-zmian/` z celem, powodem i pomiarem skuteczności.
- **Push na `main` = wdrożenie na produkcję** (serwer sam pobiera nową wersję w ciągu ok. 2 minut, od 2026-12-07). Dlatego przed każdym pushem: build, smoke test na stronie testowej (port 4321) bez problemów.
- Nowe style dodawać do `src/styles/global.css`, nie tworzyć nowych plików CSS
- Typografia tylko przez klasy `.kv-*` i tokeny `--kv-*`. Błąd wizualny poprawiamy we wzorcu (token, klasa), nie na pojedynczej stronie, i sprawdzamy go na wszystkich stronach
- Przy pracy nad stroną: porównywać z Figma (konwertować node do JSON/PNG) i ze starym WP (`curl -sk` na old.wiseb2b.eu)
- Zawsze najpierw szukać zasobów lokalnie (`public/`, WiseB2B.eu.fig, archiwum WP), potem dopiero sięgać do MCP/sieci
- Używać techpage zamiast playwright jeśli wystarcza (szybsze)

## Styl pisania
- Pisz naturalnym, bezpośrednim językiem
- **Zakaz myślników** (`—`, `–`) jako elementu stylistycznego
- Nie używaj bullet pointów tam, gdzie wystarczy zdanie lub dwa
- Unikaj słów typowych dla AI: "oczywiście", "z pewnością", "warto zauważyć", "należy podkreślić", "kompleksowy", "kluczowy", "istotny", "w kontekście", "co więcej", "podsumowując"
- Nie zaczynaj odpowiedzi od potwierdzenia pytania
- **Odpowiedzi w rozmowie krótkie i konkretne (prośba CEO 2026-12-08):** tylko to, co trzeba zrobić teraz, bez tła, wariantów „na wszelki wypadek” i powtórzeń. Instrukcja krok po kroku: jeden etap naraz
- Preferuj krótkie zdania nad wielokrotnie złożone
