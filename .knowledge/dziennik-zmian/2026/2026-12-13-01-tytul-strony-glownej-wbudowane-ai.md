---
id: 2026-12-13-01
tytul: Tytuł strony głównej z „wbudowanym AI”, mapa starych adresów
status: wdrożone
data_wdrozenia: 2026-12-14
commit: 7a9b665
strony: [/, /sitemap-stare-adresy.xml]
decyzje: [P3, P4]
pomiar_do: 2027-01-11
wynik:
---

# Tytuł strony głównej z „wbudowanym AI”, mapa starych adresów

## Po co
W wyniku Google dla nazwy firmy nie widać, że AI jest częścią platformy (CEO 2026-12-13: „nie ma nic o AI”). Tytuł strony głównej ma to mówić wprost: AI wbudowane w platformę, nie dodatek. Pod wynikiem Google pokazuje podlinki wybrane z historii starego WordPressa (dwa razy „Dla producentów”, brak Agenta AI); tymczasowa mapa starych adresów ma przyspieszyć przeniesienie tej historii na nowe adresy (P3 a).

## Co się zmienia

| # | Strona | Element | Było | Jest | Cel | Powód i źródło |
|---|---|---|---|---|---|---|
| 1 | / | Tytuł w Google | WiseB2B: platforma eCommerce B2B z Panelem Handlowca i AI | WiseB2B: eCommerce B2B z Panelem Handlowca i wbudowanym AI | jasny przekaz o AI w wyniku na nazwę firmy; 58 znaków, mieści się bez ucięcia | P4 a (CEO 2026-12-13); słowo „platforma” wypada, bo pełna wersja (68 znaków) ucinałaby „AI” |
| 2 | /sitemap-stare-adresy.xml | Tymczasowa mapa dla Google | brak | 47 starych adresów WordPressa z przekierowaniem 301 | szybsze przeniesienie historii starych adresów na nowe, podlinki bez duplikatu i z nowymi stronami | P3 a (CEO 2026-12-13); Search Console: 74,5% wyświetleń na starych adresach |

## Mechanizmy i rzeczy niewidoczne na stronach
Tytuł trafia też do `og:title` i `twitter:title` (udostępnienia).

Tymczasowa mapa `public/sitemap-stare-adresy.xml` (P3 a): 47 starych adresów WordPressa, każdy sprawdzony, że zwraca 301 na nową stronę (`?page_id=`, `?p=`, stare ścieżki z `astro.config.mjs`). Nie ma jej w `robots.txt` ani w `sitemap-index.xml`; zgłaszana ręcznie w Search Console. Usunąć ok. 2027-01-10 (plik i zgłoszenie w Search Console), gdy stare adresy znikną z raportu stron.

## Weryfikacja na wersji testowej
- Build: OK.
- Test automatyczny: 26 stron x 2 widoki, 0 problemów.
- Raport różnic: zmieniona 1 strona z 26 (/), tylko tytuł, wygląd bez zmian (0% desktop i mobile). Zgodne z tabelą.
- Mapa `sitemap-stare-adresy.xml` na wersji testowej: 200, `application/xml`, 47 adresów; każdy adres sprawdzony na produkcji (301 na nową stronę).
- Raport dla CEO: https://claude.ai/artifact/FxkhGZKVxPcq9ZV7BG641j

## Weryfikacja po wdrożeniu
- Wersja na produkcji: 7a9b665 (2026-12-14), usługa `wiseb2b-site` aktywna. Tytuł i `og:title` sprawdzone na https://wiseb2b.eu.
- Raport różnic produkcja vs test: 0 zmienionych stron z 26.
- Test automatyczny na produkcji: 26 stron x 2 widoki, 0 problemów.
- `sitemap-stare-adresy.xml` na produkcji: 200, 47 adresów. Zgłoszona w Search Console przez API 2026-12-14 (token OAuth z uprawnieniem `webmasters`). Przy okazji ponownie zgłoszona `sitemap-index.xml`, żeby Google szybciej wrócił na 4 strony z błędem 404 z lipca i sierpnia (3 artykuły i /case-study/vmp/).

## Pomiar skuteczności
- **Hipoteza:** CTR strony głównej nie spada, a Google pokazuje nowy tytuł bez przepisywania. Uwaga: pomiar nakłada się na wpis 2026-12-09-02 (tytuł zmieniony 9.12), więc oba oceniamy razem.
- **Miara i źródło:** Search Console, strona /, 28 dni: kliknięcia, wyświetlenia, CTR; tytuł widoczny w wyniku Google na „wiseb2b”.
- **Stan przed (bazowy), 28 dni do 2026-12-13:** / 11 kliknięć, 269 wyświetleń, CTR 4,1%, średnia pozycja 28,5; „wiseb2b” 5 kl. (poz. 1,4), „wise b2b” 4 kl. (poz. 2,8). Dane do 2026-12-10 dotyczą głównie poprzedniego tytułu.
- **Podlinki (P3 a):** stan 2026-12-13 ze zrzutu CEO: Dla producentów (stary adres ?page_id=849), O nas, Dla producentów (nowy), Panel Handlowca, Baza wiedzy; brak Agenta AI. Udział starych adresów w wyświetleniach, 28 dni do 2026-12-13: 74,5% (1479 z 1985). Cel: podlinki bez duplikatu, udział starych adresów poniżej 10%.
- **Kontrole co 2 tygodnie:** 2026-12-27 i 2027-01-10 (podlinki w Google, udział starych adresów w Search Console).
- **Termin pomiaru:** 2027-01-11 (4 tygodnie po wdrożeniu 2026-12-14).
- **Wynik:**
- **Wniosek i decyzja:** zostaje, poprawiamy (nowy wpis), wycofujemy (nowy wpis z `git revert`).
