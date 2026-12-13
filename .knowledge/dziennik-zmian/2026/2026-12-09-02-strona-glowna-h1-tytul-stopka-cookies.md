---
id: 2026-12-09-02
tytul: Strona główna: H1 i tytuł, stopka, baner cookies
status: wdrożone
data_wdrozenia: 2026-12-09
commit: f725e3a
strony: [/]
decyzje: [P68, P69, P70, P71]
pomiar_do: 2027-01-06
wynik:
---

# Strona główna: H1 i tytuł, stopka, baner cookies

## Po co
Google ma rozumieć stronę główną jako stronę o platformie eCommerce B2B, a nie o trzech hasłach z rotatora. Strona główna przestaje konkurować tytułem z /platforma-commerce-b2b/. Stopka przestaje przeczyć danym o firmie. Baner cookies nie zasłania treści.

## Co się zmienia

| # | Strona | Element | Było | Jest | Cel | Powód i źródło |
|---|---|---|---|---|---|---|
| 1 | / | Nagłówek H1 (dla Google i czytników ekranu) | trzy hasła rotatora sklejone w H1 („Realizuj swoją strategię sprzedaży… z #wiseB2B”) | H1 = zdanie pod hasłami: „Platforma eCommerce B2B dla firm handlowych i produkcyjnych, łącząca sklep B2B, Panel Handlowca i Agenta AI w jednym środowisku.” Hasła są akapitem. Wygląd bez zmian | fraza kategorii w H1, wyższe pozycje na „platforma ecommerce b2b” | P68 a; audyt SEO 2026-12-08 (O1) |
| 2 | / | Tytuł w Google (title) | „Platforma Commerce B2B z Panelem Handlowca i agentami AI \| WiseB2B” | „WiseB2B: platforma eCommerce B2B z Panelem Handlowca i AI” | koniec konkurencji z /platforma-commerce-b2b/ o te same frazy, marka na początku | P69 b; audyt (O2) |
| 3 | wszystkie | Stopka, prawa autorskie | „©2000-2026 WiseB2B” | „©2022-2026 WiseB2B Sp. z o.o.” (rok końcowy liczony przy budowie strony) | zgodność z datą założenia w danych strukturalnych (2022) | P70 a; audyt (T9) |
| 4 | wszystkie | Baner zgody na cookies | karta 400 x 178 px w prawym dolnym rogu, zasłania zrzut panelu w hero strony głównej | niski pasek przez całą szerokość na dole ekranu: tekst i przyciski w jednym wierszu; na telefonie tekst nad przyciskami | baner nie zasłania treści | P71 a; audyt wizualny 2026-12-08 |

## Mechanizmy i rzeczy niewidoczne na stronach
- `BaseLayout.astro`: tytuł zaczynający się od „WiseB2B” nie dostaje drugiego „| WiseB2B”.
- `/api/contact/`: każde udane zgłoszenie z formularza zapisuje w logu linię `Form sent (<formularz>)`, bez danych osoby. Cel: liczba zgłoszeń jako miara w dzienniku zmian (wpis 2026-12-09-01).
- Style: selektory hasła hero zmienione z `.hp-hero h1` na `.hp-hero .hp-hero__title` (ten sam wygląd po zmianie znacznika).

## Weryfikacja na wersji testowej
- Build: OK.
- Test automatyczny: 26 stron x 2 widoki, 0 problemów.
- Raport różnic: 26 z 26 stron zmienionych, wszystkie zgodne z tabelą: na każdej stronie stopka (wiersz 3) i baner cookies (wiersz 4, różnica wizualna 0,4 do 4% pikseli); na / dodatkowo tytuł i H1 (wiersze 1 i 2). Hero strony głównej wygląda tak samo (mapa różnic pokazuje tylko baner). Pierwsze uruchomienie raportu zgłaszało fałszywe różnice na telefonie (przyklejony nagłówek po przewijaniu): skrypt poprawiony, raport powtórzony.
- Testy mechanizmów: linia `Form sent` sprawdzana przy wysyłce testowej razem z wpisem 2026-12-09-03 (nie wysyłamy osobnego zgłoszenia tylko dla logu).
- Raport dla CEO: https://claude.ai/artifact/JoqB8a5DE7WeBFg8oqJDWL (wraz z propozycją tekstów wpisu 2026-12-09-03)

## Weryfikacja po wdrożeniu
- Wersja na produkcji: f725e3a (2026-12-09), tytuł i stopka sprawdzone na https://wiseb2b.eu.
- Raport różnic produkcja vs test: robiony razem z wpisem 2026-12-09-03 (test miał już zmiany 03); różnice tylko na trzech stronach z wpisu 03, więc zmiany z tego wpisu są na produkcji.
- Test automatyczny na produkcji: 26 stron x 2 widoki, 0 problemów.
- Linia `Form sent` w logu: sprawdzona na wersji testowej 2026-12-09.

## Pomiar skuteczności
- **Hipoteza:** strona główna (dokładny adres /) zyskuje wyświetlenia na frazach kategorii („ecommerce b2b”, „platforma b2b”, „platforma ecommerce b2b”) i średnią pozycję.
- **Miara i źródło:** Search Console, strona /, 28 dni: wyświetlenia, kliknięcia, CTR, średnia pozycja; pozycja na „ecommerce b2b”.
- **Stan przed (bazowy), 28 dni do 2026-12-09:** / : 10 kliknięć, 229 wyświetleń, CTR 4,4%, średnia pozycja 28,8; „ecommerce b2b”: 48 wyświetleń, pozycja 38,8; „platforma b2b dla producentów”: 7 wyświetleń, pozycja 15,7. Zastrzeżenie: Google wciąż przenosi ruch ze starych adresów WP (?page_id=) na nowe, co samo podnosi liczby nowych adresów; porównanie z frazami ogólnymi, nie z sumą.
- **Termin pomiaru:** 2027-01-06 (4 tygodnie po wdrożeniu 2026-12-09).
- **Wynik:**
- **Wniosek i decyzja:**
