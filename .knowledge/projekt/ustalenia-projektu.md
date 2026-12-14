# Ustalenia projektu strony WiseB2B (dla każdej sesji)

Plik wewnętrzny. Tu zapisujemy decyzje, zasady i stan prac, które muszą przetrwać między sesjami. **Nie używamy pamięci Claude** (decyzja CEO 2026-11-24). Przy każdej istotnej decyzji: dopisz ją tutaj z datą.

Ostatnia aktualizacja: 2026-11-24.

---

## 1. Kto i co

- Użytkownik: **Jakub Czyżkowski, CEO WiseB2B**. Autor strony z maja (`/home/ubuntu/wiseb2b_site_old`). Oczekuje krytycznej analizy merytorycznej, nie tylko wizualnej. Myśli kategoriami produktu i pozycjonowania.
- Wersje strony (nazywamy je opisowo, nie literami):
  - **strona z maja**: `/home/ubuntu/wiseb2b_site_old`, CEO, wspólna historia git do `a23bad8`;
  - **wersja z marca** (sprzed rebrandingu): commit `5787b87`, zrzut tekstów w `.analiza-tmp/D_marzec/`;
  - **wersja PM**: commit `5073440`, tymczasowy kierownik projektu z agencją, bez akceptacji CEO;
  - **live**: https://wiseb2b.eu (WordPress), częściowo Lorem ipsum;
  - **v4**: obecny `main` (strona główna od `5f4f0a0`, podstrony od `5d3c7b5`). Punkt powrotu sprzed v4: tag `2.0.1`.

## 2. Źródła i terminologia

- **Spis i hierarchia `.knowledge`: `.knowledge/projekt/README.md`** (decyzja CEO 2026-11-24: „uporządkuj wg uznania i potrzeb skilli”).
- **Księga marketingowa** = pliki `.knowledge/*.md` w głównym katalogu. **MASTER dla skilli i strony: `WiseB2B - kontekst marketingowy.md`**; mapa komunikacji to widok bez własnych faktów.
- **Dokumenty marketingowe CEO** = `.knowledge/marketing/00–07` (lipiec 2026): master wiedzy sprzedażowej, tylko do odczytu (kopia z innego repo CEO).
- Materiały źródłowe: `zrodla/` (PDF), katalog produktu: `produkt/`, archiwum (próbka głosu CEO, audyt): `archiwum/`.
- Hierarchia przy sprzecznościach: decyzje CEO z sesji > `marketing/` > `zrodla/` > strona z maja > `produkt/`, `archiwum/`. Otwarte sprzeczności: `.knowledge/projekt/decyzje-do-podjecia.md`.
- Plik Figmy: `/home/ubuntu/wiseb2b_site/WiseB2B.eu.fig` (gitignore). Rendery w `figma-renders/`, konwersja `.analiza-tmp/figma.grida1`. Polecenie: `npx -y @grida/refig WiseB2B.eu.fig --node "ID" --out plik.png`.
- Skille: opis w `.claude/README.md`.

## 3. Zasady treści (decyzje CEO)

1. **Nie usuwamy liczb** z treści bez wyraźnej zgody CEO (dotyczy też agentów i briefów). Rozbieżność zgłaszamy jako pytanie. (2026-11-10)
2. **Nie podważamy funkcji** opisanych i zdefiniowanych w materiałach („jeśli brakuje dziś, jutro będzie, dzięki AI”). Nie oznaczamy jako planowane, nie wycinamy. Dotyczy zdolności systemu, nie wyników klientów. (2026-11-10)
3. **SLA**, czasy reakcji, wsparcie: „kwestia umowy”. (2026-11-10)
4. **Agrotex**: tylko jako logo. Wyniki anonimowo („dystrybutor części do maszyn rolniczych”), bez nazwy i bez logo przy liczbach. Skala (120 mln zł, 840 klientów) zostaje. (2026-11-10)
5. **Głos CEO**: teksty CEO (strona z maja, materiały, dokumenty) to „prawdziwy głos” (skill copywriting, sytuacja B). Poprawiamy fakty, słownik i strukturę, nie piszemy od nowa. CEO ocenił teksty v4 pisane od zera jako „średnio się podobają”. (2026-11-24)
6. Claim: „Jedyna platforma Commerce B2B AI-Native z Panelem Handlowca i otwartym kodem”. Hero: 3 rotujące hasła. Opinia Triplex: Aneta Siwarga. Triplex: 34,43% (zgodnie z case study). Demo: około 60 minut. Lista ERP potwierdzona. (2026-11-09…10)
7. Stała warstwa komunikacji to nie hasło kampanii. (2026-11-09)
8. Sente: nie eksponować, ale w drugiej linii tak.

## 4. Cele marketingowe (wywiad z CEO 2026-11-09)

- Cel: w ogóle uruchomić marketing i zdobyć pierwsze leady. Projekt marketingowy był zawieszony. Ekspansja zagraniczna: „dużo za wcześnie”.
- Klient: kupuje szybko, bez wielomiesięcznej decyzji, gotowy na „eksperyment”. Kąt: firmy 100–200 mln zł, dla których B2B nie jest głównym kanałem; główny strach dystrybutora to utrata klientów i rynku.
- Wyróżniki do testowania: Panel Handlowca, Agent AI, otwarty kod. Claimy „jedyna/pierwsza” CEO uważa za obronione.

## 5. Zasady pracy

- **Repo GitHub jest publiczne.** Nie commitujemy danych wewnętrznych (`.knowledge/` z nowymi plikami, cenniki, materiały szkoleniowe, analizy). CEO ma przełączyć repo na prywatne; wtedy dopiero commit `.knowledge/`.
- Push na `main` dozwolony (strona nie jest podpięta do produkcji). Tożsamość: `git -c user.name=qubeczek -c user.email=qubeczek1@gmail.com`, push przez SSH: `git push git@github.com:wiseb2b-git/wiseb2b-site.git main`.
- Podgląd: `npm run build`, potem `HOST=0.0.0.0 PORT=4321 npm start` (serwer Node, od 2026-12-04), adres http://213.32.66.251:4321/.
- **Smoke test przed oddaniem CEO zawsze:** `node scripts/smoke.mjs http://127.0.0.1:4321 [katalog-na-zrzuty]` (24 strony × desktop i mobile, linki, błędy JS, obrazy, przewijanie, słownik, NEED, formularz demo). Do tego przegląd wizualny zrzutów.
- Otwarte fakty w kodzie: komentarze `{/* NEED: ... */}` w `src/pages/`.
- Robocze analizy: `.analiza-tmp/` (gitignore): raporty, zrzuty trzech wersji, brief dla agentów.

## 6. Stan prac (2026-11-24)

- **Teksty serwisu (decyzja CEO 2026-11-24):** najpierw copy deck w `.knowledge/teksty/<strona>.md` (agenci ze skillem copywriting, brief `.analiza-tmp/brief-teksty.md`, struktura z Figmy `.analiza-tmp/figma-teksty/`), dopiero potem implementacja w `src/` zgodnie z Figmą. CEO zaakceptował copy decki z góry (2026-11-24: „przyjmij akceptację, chcę zobaczyć, co nam wychodzi”); po redakcji (`.knowledge/teksty/_redakcja.md`) wdrażamy wszystkie strony. Wdrożone 2026-11-24 (`c66d6b0` + poprawki wizualne). Otwarte: ujednolicenie 3 stylów kart artykułów do `.bw-card`; nowe kafle Funkcje (Panel Handlowca, Agenci AI) do akceptacji CEO; cytat VMP bez autora. Następny krok: uwagi CEO → przypisanie do skilla / księgi / briefu (dziennik w `.claude/README.md`).

- **Teksty strony (decyzja CEO 2026-11-24):** bazą są teksty CEO ze strony z maja (= Figma = live), poprawiane o fakty, słownik i nowe elementy z księgi. Drobne pytania (P39–P54) poprawiamy później. Pilot: „Dla dystrybutorów” i „Dla producentów” (`3a5187b`), porównanie w `.analiza-tmp/pilot-dla-kogo-porownanie.md`; czeka na ocenę CEO przed resztą stron. Strona główna przerobiona tą samą metodą (CEO: „następna strona główna”): szkielet Figmy 1:2, teksty z maja, claim AI-Native + 4 karty „Commerce B2B Platform” z maja, rotacja haseł; wypadły sekcje v4 (stawka, ścieżki, plan, finałowe CTA). Kopia v4: `.analiza-tmp/index.v4.astro`. Resztę stron pisze jedna sesja (bez równoległych agentów), agenci tylko do kontroli faktów.

- Cała strona v4 na `main`. Ostatnie commity: KV z Figmy (Manrope, hero jako karta, karty KV), strony „Dla kogo” wg ramek Figmy (`076a776`).
- Księga zaudytowana względem `marketing/` i uporządkowana: kontekst v3.1 (master), mapa v2.1 (widok), raport w `archiwum/audyt-ksiegi-2026-11-24.md`.
- Otwarte pytania do CEO: P38 (jak poprawiamy teksty strony), P39–P54 w `.knowledge/projekt/decyzje-do-podjecia.md`.

## 2026-11-25: błąd poprawiamy po całości
- Gdy znajdziemy typ błędu (np. zła typografia w jednej karcie), od razu sprawdzamy i poprawiamy go na wszystkich stronach, desktop i mobile, nie tylko w zgłoszonym miejscu. Dotyczy też tekstów i skilli: poprawka wzorca, nie pojedynczego wystąpienia.

## 2026-11-25: system typografii KV (P59: a)
- Typografia treści tylko przez klasy `.kv-*` i tokeny `--kv-*` (opis w `CLAUDE.md`, sekcja „System typografii KV”). Stan przed refaktorem: tag git `przed-refaktorem-kv`.

## 2026-12-04: polityka prywatności, favicon, wersja z marca
- Polityka prywatności: własna strona `/polityka-prywatnosci/`, treść skopiowana z polityki Sente z administratorem WiseB2B Sp. z o.o. CEO: treść Sente jest zweryfikowana, jest pisemna zgoda autora. Źródło tekstu: `.knowledge/teksty/polityka-prywatnosci.md`, strona generowana skryptem `python3 scripts/build-polityka.py`. Linki w stopce, newsletterze i formularzu demo prowadzą na tę stronę. Otwarte uwagi (IOD, Snitcher/GA a „brak profilowania”, regulamin newslettera, zgoda na cookies) są w komentarzu copy decku.
- Ikona strony jak na wiseb2b.eu (kropla „B2B”, `public/favicon-150.png` i `favicon-300.png`). Stary `favicon.ico` usunięty (P1: a).
- Wersja sprzed rebrandingu (marzec, żółty layout): commit `5787b87`, uruchamiana z worktree `.analiza-tmp/marzec-src` na porcie 4322.
- **Ceny tylko na stronie Plany (decyzja CEO 2026-12-04).** Kwoty planów są w jednym pliku `src/data/ceny.ts` (od 2026-12-07; wcześniej stała `CENA` w `plany-wiseb2b.astro`). Z niego biorą je strona Plany, dane strukturalne (SoftwareApplication) i `llms.txt`. Inne strony i copy decki nie podają kwot, tylko linkują do `/plany-wiseb2b/`.
- **Hosting (decyzja CEO 2026-12-04, P6: a):** strona na własnym serwerze jako serwer Node (`@astrojs/node`) za Caddy. Wersja produkcyjna w katalogu `/home/ubuntu/wiseb2b_site_prod`. Na serwerze będą też VMP i dema klientów, każde na swojej subdomenie (P7). Konfigurację serwera robi osobna sesja (P8: a).
- **Formularze (decyzja CEO 2026-12-04):** wysyłka przez Gmail (Google Workspace) z konta office@wiseb2b.eu hasłem aplikacji, zgłoszenia trafiają do j.czyzkowski@wiseb2b.eu. Ustawienia w `.env` (poza gitem). Strona testowa startuje z `node --env-file=.env dist/server/entry.mjs`. Test wysyłki 2026-12-04: działa.

## 2026-12-07: przekierowania, artykuł o Panelu Handlowca, landing /lp/
- Stare adresy (WordPress `?page_id=`, `?p=`, wersje z marca i maja) przekierowane 301 na nowe strony: Astro `redirects` dla ścieżek, Caddy (`server-config/caddy/sites/_wp-redirects.caddy`) dla parametrów. Sprawdzone 63 adresy.
- Wpis WP „Panel Handlowca w B2B: dlaczego warto zainwestować…” (?p=1464) przeniesiony do Bazy wiedzy jako piąty artykuł (P24 a). Poprawki tylko słownikowe (eCommerce, Panel Handlowca, Agent Handlowca zamiast „Asystent AI”) i linki wewnętrzne.
- Landing kampanijny `/lp/` nie jest przenoszony, przekierowuje na stronę główną (P25 a).
- Audyt SEO przed przełączeniem domeny (P26 a): raporty w `.analiza-tmp/seo-audit/` (poza gitem). Od razu poprawione: ceny w danych strukturalnych (było 0 zł), okruszki z tytułami artykułów i case study, autor case study jako firma, `og:type` article, polska strona 404, `llms.txt` z aktualnymi adresami (generowany przy buildzie), `/sitemap.xml` → mapa strony (Caddy), tło hero w WebP (1,5 MB → 0,3 MB), etykieta pola newslettera, przycisk menu 44 px, tekst cookies `kv-small`.
- Decyzje CEO do audytu SEO (2026-12-07):
  - P27: H1 strony głównej zawiera dla Google i czytników ekranu jedno zdanie z trzema hasłami (`.sr-only`), rotator jest tylko warstwą wizualną (`aria-hidden`). Wygląd bez zmian.
  - P28: „Jedyna platforma…” (własne badanie rynku CEO) i „średnio 80% obrotu” (własne badanie procesowe) zostają bez zmian.
  - P29/P35: na stronie jest tylko Google Analytics 4, licznik `G-RTM6MHPQ8W` (usługa 515271773 na koncie Analytics „WiseB2B”, do którego CEO ma dostęp). Ładuje się po pierwszej interakcji albo 4 s po załadowaniu strony. Usunięte: stary kontener GTM-T8FXB66 (z Universal Analytics) i Snitcher. Obecny WordPress używa GTM-TKXZ75TP (G-YPPW0JQE70 i Google Ads) na koncie, do którego CEO nie ma dostępu; świadomie nie przenosimy go na nową stronę (statystyki starej usługi i konwersje Ads skończą się w dniu przełączenia domeny).
  - P30: z zgody newslettera usunięte słowo „regulamin”.
  - P31: klucze Google dla pluginu claude-seo w `~/.config/claude-seo/` (poza repo).
- **Typografia pilnowana automatycznie (2026-12-07).** Przyczyna powtarzających się różnic w czcionkach: w `global.css` zostało ok. 260 starych reguł `font-size` z WordPressa; klasy KV wygrywają tylko tam, gdzie są w znacznikach, więc elementy bez klasy (formularze, okienka, etykiety, treść artykułów) brały stare rozmiary. Poprawione na wszystkich stronach, dodane role `kv-label`, `kv-micro`, `kv-prose`, a smoke test sprawdza teraz rozmiar każdego tekstu względem skali KV. Następny krok: usuwanie martwych reguł `font-size` z komponentów.
- **Przed przełączeniem domeny (2026-12-07):** audyt gotowości w `.analiza-tmp/golive-audit/RAPORT.md`. Decyzje: P36 a (baner zgody na cookies, GA4 tylko po „Akceptuję”, decyzję zmienia link „Ustawienia cookies” w stopce), P37 (brak kampanii Google Ads), P38 a (próba generalna na https://nowa.wiseb2b.eu przed przełączeniem). Bloki Caddy gotowe w `server-config/caddy/sites/*.caddy.gotowe` (włączane zmianą nazwy). Dodany obrazek do udostępnień `public/images/wiseb2b-og.png`.
- **2026-12-07, ok. 17:40 czasu polskiego: nowa strona działa pod https://wiseb2b.eu** (przełączenie DNS w home.pl przez CEO, HTTPS przez Caddy). WordPressa nie zmieniano; stary serwis pod old.wiseb2b.eu (potrzebny certyfikat SSL w home.pl). Push na `main` wdraża produkcję automatycznie.
- **Ochrona formularzy przed spamem (2026-12-08, P41).** Pierwsze 2 zgłoszenia od robotów ominęły honeypot. Decyzja CEO: kontrola czasu wypełnienia, token z przeglądarki i niewidoczna weryfikacja ALTCHA (własny serwer, bez cookies i zewnętrznych kont). Bez limitu zgłoszeń per IP. Na produkcji potrzebna zmienna `ALTCHA_HMAC_KEY`.
- **Porządki w katalogu (2026-12-08, P42 a).** Kopia plików WordPressa spakowana do `archiwum/wordpress-kopia-plikow-2026-11.tar.zst` (585 MB, sprawdzona, poza gitem), katalogi `wp/`, `figma-renders/`, `.netlify` i stare zrzuty usunięte. Plik `WiseB2B.eu.fig` zostaje (kopia także w `/home/ubuntu/marketing/wiseb2b/source/`).

## 2026-12-08: system boxów KV
- Zgłoszenie CEO: sekcje i karty pod hero wyglądały różnie na różnych stronach (szerokość, marginesy, tło, zaokrąglenia, odstępy, ramki, odstęp od hero). Wprowadzony jeden system jak dla typografii: tokeny w `tokens.css` i klasy `kv-section`, `kv-band`, `kv-panel`, `kv-card`, `kv-tile`, `kv-cell`, `kv-media` (opis w `CLAUDE.md`, sekcja „System boxów KV”). Wartości z Figmy: panel 1480 px z wcięciem 60 px, promień 20, odstęp między blokami i od hero 120 px.
- Smoke test zgłasza każdą sekcję i box spoza systemu. Zrzuty przed/po i inwentaryzacja: `.analiza-tmp/boxy/` (poza gitem).
- Pytania do CEO z tej zmiany: w raporcie sesji (kolor kart #F6F6F6 vs #FBFBFB w Figmie, szerokość na ekranach szerszych niż 1600 px, tło sekcji artykułów i karty planów).
- **System boxów zatwierdzony (2026-12-08, P44 do P49).** CEO zaakceptował stronę testową („Jest ok”), więc zostają ustawienia rekomendowane: karty #F6F6F6 (P44 a), treść maks. 1480 px wyśrodkowana na ekranach szerszych niż 1600 px (P45 a), „Mogą Cię zainteresować” na białym tle (P46 a), 120 px od hero także w artykułach (P47 a), fioletowa ramka polecanego planu zostaje (P48 a).
- Poprawki 2026-12-08: ozdobniki zza siatki kart (Dla dystrybutorów, Dla producentów, Funkcje) wyglądają zza dwóch narożników symetrycznie (klasa `kv-deco`). W Figmie 68:124 górny kształt jest w połowie górnej krawędzi i schowany w 2/3 pod kartą, co na stronie wyglądało jak błąd. Liczby w karcie „Ponad 25 lat” (O nas) są tuż pod tekstem, jak w Figmie 35:2.

## 2026-12-08: definicja WiseB2B i FAQ dla wyszukiwarek AI (P51 do P57)
Numery P51 do P57 to pytania z sesji 2026-12-08 (audyt GEO), nie pozycje P51 do P54 z `.knowledge/projekt/decyzje-do-podjecia.md`.
- **P51: zdanie definiujące, wariant B.** Brzmienie: „WiseB2B to platforma Commerce B2B, w której w jednym środowisku spotykają się samoobsługa klienta, praca handlowca i agenci AI. Służy dystrybutorom i producentom, którzy sprzedają stałym klientom: pracuje na cenach i warunkach z ERP (gotowe integracje z Teneum, Comarch XL, Comarch Optima, enova365 i Subiektem), działa w WiseB2B Cloud albo OnPremise i nie pobiera prowizji od obrotu.” CEO nie chciał go pod claimem „Jedyna platforma…” (za długie, popsułoby obraz), więc stoi niżej: blok „Czym jest WiseB2B?” w wąskim jasnym panelu między sliderem „Funkcjonalności” a artykułami. Hero i górna część strony bez zmian. Copy deck: `.knowledge/teksty/strona-glowna.md`, sekcja S6a.
- **P52 a: jedna definicja w trzech miejscach.** To samo zdanie otwiera `llms.txt` (z dopiskiem „Producent: WiseB2B Sp. z o.o., Wrocław.”) i jest opisem `Organization` w danych strukturalnych. Jedno źródło w kodzie: stała `DEFINICJA_WISEB2B` w `src/data/firma.ts`.
- **P53 b: 20 do 30% czasu handlowca to deklaracja.** W FAQ Panelu Handlowca piszemy „może uwolnić nawet 20 do 30% czasu handlowca”, nie „uwalnia”.
- **P54 a: FAQ i definicja bez dopisków o pakietach.** Pakiety i ceny zostają na stronie Plany.
- **P55: Agent Klienta a składanie zamówień.** Może przygotować zamówienie do zatwierdzenia przez klienta albo, na jego polecenie, złożyć je sam. Dopisane do księgi (`.knowledge/WiseB2B - kontekst marketingowy.md`, opis agentów) i do odpowiedzi 3 w FAQ Agenta AI.
- **P56: data założenia w danych strukturalnych.** `foundingDate: "2022-06-07"` w `Organization` (data umowy spółki wg KRS 0000979851; wpis do KRS 30.06.2022). Wartość w `src/data/firma.ts`.
- **P57 b: bez relacji z Sente w danych strukturalnych.**
- FAQ po 6 pytań wdrożone na `/panel-handlowca/` (po „Korzyści dla firmy”, przed ekspertem) i `/agent-ai/` (po demo, przed ekspertem), tym samym wzorcem co na pozostałych stronach, z danymi `FAQPage`. Copy decki oznaczone „ZATWIERDZONE przez CEO 2026-12-08”.
- **Drugi audyt SEO na wiseb2b.eu (2026-12-08):** wynik 82/100 (poprzednio 77), bez problemów krytycznych; wydajność mobile 88 (było 48), dane strukturalne 88, wyszukiwarki AI 80, gotowość na agentów AI 84. Plan: `.analiza-tmp/seo-audit-2/ACTION-PLAN.md`.

## 2026-12-08: paczka techniczna z drugiego audytu SEO
Zgoda CEO pod warunkiem: bez zmian treści i bez widocznych zmian wyglądu (poza minimalną poprawką kontrastu). Zrzuty przed i po oraz pomiary: `.analiza-tmp/seo-pakiet-techniczny/` (poza gitem).
- **Szybkość na telefonie.** Font Manrope z własnego serwera (`public/fonts/`, dwa pliki woff2, preload), bez Google Fonts. Siatka bootstrapa w tym samym pliku CSS co style strony. Swiper (CSS i JS) tylko na stronie głównej i `/wdrozenia/`. Tło hero podstron jako `kv-hero-bg.webp`: 25 KB zamiast 286 KB (ten sam obraz bez kanału alfa), z preloadem.
- **Obrazy.** 28 największych obrazów w WebP (`scripts/optimize-images.mjs`), razem 1,2 MB zamiast 5,7 MB; wymiary `width`/`height`, `srcset` dla szerokich zrzutów. Zastąpione pliki PNG/JPG usunięte, o ile nie wskazuje ich frontmatter (`og:image`, JSON-LD). Pasek logotypów funduszy (`FEDDS-kolor-poziom.svg`) po svgo: 63 KB zamiast 119 KB.
- **Mapa strony.** Bez polityki prywatności (ma `noindex`). `lastmod` to data ostatniej zmiany strony w repozytorium, dla artykułów `dateModified` z frontmattera.
- **Formularze.** Etykiety pól powiązane z polami (`for`/`id`), `aria-required` na polach wymaganych w formularzu demo. Antyspam i walidacja bez zmian.
- **Kontrast (WCAG AA 4,5:1).** `--color-dark-300` i `--kv-c-muted`: #686C71 zamiast #6A6E73. Nowy token `--color-muted-on-dark` (#8C8F93) dla dolnej linii stopki i słowa „lub” w hero Zamów demo. Akcent „eCommerce” w ciemnej sekcji partnera na stronie głównej: `--kv-accent-light` jak w pozostałych ciemnych sekcjach. Na Planach etykieta „Wszystkie plany” i podpisy planów w tabeli na telefonie: `--color-dark-300`.
- **Cele dotykowe na telefonie.** Linki „Zobacz…” w kartach, kontakt i linki w stopce, logo, link do polityki przy zgodach mają pole dotyku 44 px (padding z ujemnym marginesem, wygląd bez zmian).
- **Dane strukturalne.** Logo w `Organization` jako PNG 512 x 512. `VideoObject` dla filmu na `/agent-ai/`: tytuł i data premiery (2026-01-28) z YouTube, kanał WiseB2B Commerce Platform. `public/favicon.ico` dodany.
- **Porównanie planów.** Siatka dostała role ARIA tabeli (`table`, `row`, `columnheader`, `rowheader`, `cell`) i opisy ikon („Start: W pakiecie”). Bez przebudowy na `<table>`, bo na telefonie wiersz zmienia się w kartę i wygląd by się zmienił.
- **Nie zrobione w tej paczce (do decyzji albo poza repo):** przekierowanie `http://www` jednym skokiem, `/index.html` na `/` i lista domen w CSP (konfiguracja Caddy, propozycja w raporcie sesji); hierarchia nagłówków na Planach; `Claude-SearchBot` w `robots.txt`; leniwe ładowanie skryptu ALTCHA.
- **Search Console i dane Google (2026-12-08).** Domena zweryfikowana w Search Console rekordem TXT (konto CEO), mapa `sitemap-index.xml` zgłoszona. Audyt czyta dane przez logowanie kontem CEO (projekt Google Cloud `wiseb2b-seo`, pliki w `~/.config/claude-seo/`); konto usługi `seo-audyt@wiseb2b-seo.iam.gserviceaccount.com` istnieje, ale Search Console go nie przyjmuje („nie znaleziono adresu e-mail”). Klucz API (szybkość z prawdziwych urządzeń) i dostęp do GA4 nadal do zrobienia. Usunięty nieznany właściciel `webanalityka400@gmail.com`.
- **Włamanie na starego WordPressa, 05.2026 (ustalone z danych Google).** 29 maja 2026 zgłoszono mapy `goods.php?sitemap.xml` i `shop.php?sitemap.xml`; Google poznał ok. 4900 spamowych adresów (`/items/…`, `shop.php`, `goods.php`), szczyt 31.05 do 09.06. Od lipca WordPress działał pod adresami `?page_id=`, a kliknięcia z Google spadły z 40 do 65 na 14 do 25 miesięcznie; „wiseb2b” z pozycji 1 na 4. Ruch był i jest prawie wyłącznie z nazwy firmy. Szczegóły: `.analiza-tmp/seo-audit-2/findings/google.md`.
- **Wdrożone 2026-12-08 (P63 a, P64 a):** paczka techniczna SEO oraz przekierowania `/case-study/liderzy-rynku-wdrazaja-wise/` i `/2026/05/09/dedykowana-…/`. W Caddy: spamowe adresy zwracają 410, `http://www` jednym skokiem, `/index.html` na `/`, z CSP usunięte Google Fonts, `favicon.ico` w regule cache.
- **2026-12-09:** CEO poprosił w Search Console o zindeksowanie 7 stron (główna, dla producentów, dla dystrybutorów, platforma commerce B2B, bezpieczna migracja, panel handlowca, zamów demo). Data filmu Agent AI (28.01.2026) potwierdzona. P62: 4 stare mapy witryn usunięte przez API. Następny krok: ok. 2026-12-23 sprawdzić przez URL Inspection API indeks i canonical tych stron. Do zrobienia po stronie CEO: zamknąć old.wiseb2b.eu przed Google.
- **2026-12-09, potwierdzenie formularza demo (P66, P67):** osoba, która wyśle formularz prezentacji lub konsultacji na `/zamow-demo/`, dostaje mail z potwierdzeniem i treściami marketingowymi (program spotkania, film Agent AI, case study VMP i Triplex, 3 artykuły, kanał YouTube). Szablon `src/lib/confirmation-email.ts`, tekst w `.knowledge/teksty/zamow-demo.md`. Bez danych wpisanych w formularz. Linki z UTM `utm_source=potwierdzenie-demo`. CEO zaakceptował wygląd, wdrożone.
- **2026-12-10, Google Analytics (P77 b):** konto usługi `seo-audyt@wiseb2b-seo.iam.gserviceaccount.com` dostaje w usłudze GA4 515271773 rolę Edytujący, żeby Claude sam obserwował ruch, wyciągał wnioski i poprawiał konfigurację. Raporty: `ga4_report.py -p 515271773` z pluginu claude-seo. Ruch z komputera CEO (IP 46.205.247.172) ma być oznaczony jako wewnętrzny i wykluczony filtrem danych; reguły IP CEO wpisuje ręcznie w ustawieniach tagu strumienia. Ruch w GA4 liczy się tylko po zgodzie na cookies.
- **2026-12-13, kontrola indeksowania (wcześniej niż planowane 2026-12-23):** URL Inspection API dla 10 stron (główna, dla producentów, dla dystrybutorów, platforma commerce B2B, bezpieczna migracja, panel handlowca, zamów demo, proces wdrożenia, Agent AI, Plany): wszystkie „Submitted and indexed”, canonical Google zgodny z naszym, ostatnie odwiedziny Google 9 do 13 grudnia. Search Console, 90 dni do 2026-12-10: ok. 63 kliknięcia, wszystkie przypisane frazom z nazwą firmy („wise b2b” poz. 3,5, „wiseb2b” 4,3); frazy ogólne ok. 3400 wyświetleń, 0 kliknięć, zwykle pozycje 55 do 80. Najbliżej pierwszej strony: „ecommerce b2b dla producentów” (6,5), „triplex b2b” (5 do 6), „platforma b2b dla producentów” (18). Wyświetlenia są jeszcze głównie na starych adresach `?page_id=`; porównanie przed i po przełączeniu domeny na początku stycznia 2027.
- **2026-12-14, tytuł i podlinki (P3 a, P4 a, wpis `2026-12-13-01`):** tytuł strony głównej „WiseB2B: eCommerce B2B z Panelem Handlowca i wbudowanym AI” (58 znaków; pełna wersja ze słowem „platforma” ucinałaby „AI”). Podlinków pod wynikiem Google nie da się ustawić ręcznie; tymczasowa mapa `sitemap-stare-adresy.xml` (47 starych adresów WP z 301) ma przyspieszyć przeniesienie historii na nowe adresy. Usunąć plik i zgłoszenie w Search Console ok. 2027-01-10. Kontrole podlinków: 2026-12-27 i 2027-01-10. Menu i linki do Agenta AI bez zmian (już są na każdej stronie i w artykułach).
- **2026-12-14, maile Google o indeksowaniu:** w Search Console 3 artykuły (`e-commerce-w-modelu-b2b`, `jak-wybrac-najlepsza-platforme-b2b`, `korzysci-z-wdrozenia-platformy-b2b`) i `/case-study/vmp/` mają „Not found (404)” z wizyt Google w lipcu i sierpniu, zanim istniały; dziś zwracają 200. `/zespol-wiseb2b/` i artykuł o Panelu Handlowca Google jeszcze nie zna. Do zrobienia przez CEO: „Poproś o zindeksowanie” dla tych 6 adresów. Mapy zgłaszamy przez API (token OAuth ma uprawnienie `webmasters`).
