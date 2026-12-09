---
id: 2026-12-09-01
tytul: Mail z potwierdzeniem dla osoby z formularza demo
status: wdrożone
data_wdrozenia: 2026-12-09
commit: d73dc6b
strony: [/zamow-demo/]
decyzje: [P66, P67]
pomiar_do: 2027-01-09
wynik:
---

# Mail z potwierdzeniem dla osoby z formularza demo

> Wpis uzupełniony po wdrożeniu (pierwszy wpis dziennika, proces ze skillem powstał tego samego dnia). Raport różnic przed wdrożeniem nie powstał.

## Po co
Osoba, która zamawia prezentację lub konsultację, dostaje od razu potwierdzenie, że zgłoszenie dotarło, i materiały, które przygotowują ją do spotkania (prośba CEO 2026-12-09: „wykorzystać to jako okazję do marketingu”).

## Co się zmienia

| # | Strona | Element | Było | Jest | Cel | Powód i źródło |
|---|---|---|---|---|---|---|
| 1 | /zamow-demo/ (oba formularze: prezentacja, konsultacja) | Mail do osoby z formularza | brak, tylko powiadomienie do CEO | mail „Dziękujemy za zgłoszenie. Oto co dalej \| WiseB2B”: program spotkania, film Agent AI, case study VMP i Triplex, 3 artykuły, kanał YouTube, kontakt | pewność, że zgłoszenie dotarło; więcej osób przychodzi na spotkanie przygotowanych; ruch na case study i artykuły | prośba CEO 2026-12-09, P66 (pierwsza wersja), P67 (akceptacja wyglądu) |

Newsletter nie wysyła potwierdzenia (bez zmian).

## Mechanizmy i rzeczy niewidoczne na stronach
- `src/pages/api/contact.ts`: po mailu do CEO drugi mail na adres z formularza; jego błąd nie psuje zgłoszenia (zapis w logu `Confirmation mail error`).
- Szablon `src/lib/confirmation-email.ts`, logo jako obraz w mailu (`src/lib/email-logo.ts`, generuje `scripts/generate-brand-assets.mjs`). Tekst w `.knowledge/teksty/zamow-demo.md` (S5).
- Bezpieczeństwo: w mailu nie ma niczego, co wpisała osoba (imię, telefon), bo adres może podać ktoś obcy. Odpowiedź na mail trafia na kontakt@wiseb2b.eu.
- Linki do wiseb2b.eu z UTM `utm_source=potwierdzenie-demo&utm_medium=email&utm_campaign=zamow-demo`.

## Weryfikacja na wersji testowej
- Build: OK.
- Test automatyczny: 26 stron x 2 widoki, 0 problemów (przed obiema wersjami maila).
- Testy mechanizmów: dwie wysyłki testowe na skrzynkę CEO (wersja prosta, potem marketingowa); CEO potwierdził, że doszły, i zaakceptował wygląd (P67).

## Weryfikacja po wdrożeniu
- Produkcja na commicie d73dc6b, `/zamow-demo/` odpowiada 200. Wysyłki na produkcji nie testowaliśmy (byłoby to prawdziwe zgłoszenie).

## Pomiar skuteczności
- **Hipoteza:** potwierdzenie nie zmniejsza liczby zgłoszeń, a część osób klika materiały przed spotkaniem.
- **Miara i źródło:** GA4, sesje z `utm_source=potwierdzenie-demo` (wymaga dostępu do GA4 albo odczytu przez CEO); liczba zgłoszeń demo (log serwera: od następnego wdrożenia każde wysłane zgłoszenie zapisuje linię w logu).
- **Stan przed (bazowy):** Search Console dla /zamow-demo/ (28 dni do 2026-12-09): 0 wyświetleń. Liczby zgłoszeń sprzed zmiany nie liczyliśmy (log nie zapisywał udanych wysyłek).
- **Termin pomiaru:** 2027-01-09.
- **Wynik:**
- **Wniosek i decyzja:**
