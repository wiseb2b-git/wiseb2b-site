---
id: RRRR-MM-DD-NN
tytul: Krótki tytuł zmiany
status: szkic
data_wdrozenia:
commit:
strony: [/adres/, /inny-adres/]
decyzje: [P00]
pomiar_do:
wynik:
---

# Krótki tytuł zmiany

## Po co
Jedno lub dwa zdania: jaki problem rozwiązujemy i jaki efekt chcemy osiągnąć.

## Co się zmienia

| # | Strona | Element | Było | Jest | Cel | Powód i źródło |
|---|---|---|---|---|---|---|
| 1 | /adres/ | np. tytuł w Google | stary tekst | nowy tekst | np. wyższy CTR na frazę X | np. decyzja P00, audyt SEO 2026-12-08 (O2), dane GSC |

## Mechanizmy i rzeczy niewidoczne na stronach
Formularze, maile, przekierowania, konfiguracja serwera, dane strukturalne. „Brak”, jeśli nie dotyczy.

## Weryfikacja na wersji testowej
- Build:
- Test automatyczny (`scripts/smoke.mjs`):
- Raport różnic (`scripts/raport-zmian.mjs`): zmienione strony X z Y; każda zmiana z raportu ma wiersz w tabeli wyżej albo wyjaśnienie tutaj.
- Testy mechanizmów (np. wysyłka formularza):
- Raport dla CEO: link do artefaktu.

## Weryfikacja po wdrożeniu
- Wersja na produkcji (commit):
- Raport różnic produkcja vs test: 0 różnic?
- Test automatyczny na produkcji:

## Pomiar skuteczności
- **Hipoteza:** co ma się poprawić i o ile (np. „CTR strony głównej z 2% do 3%”).
- **Miara i źródło:** Search Console, GA4, liczba zgłoszeń z formularza, Lighthouse.
- **Stan przed (bazowy):** wartości z datą i zakresem (np. 28 dni do RRRR-MM-DD).
- **Termin pomiaru:** zwykle 4 tygodnie po wdrożeniu (SEO), 2 tygodnie (konwersja, przy ruchu wystarczającym do oceny).
- **Wynik:** (po pomiarze)
- **Wniosek i decyzja:** zostaje, poprawiamy (nowy wpis), wycofujemy (nowy wpis z `git revert`).
