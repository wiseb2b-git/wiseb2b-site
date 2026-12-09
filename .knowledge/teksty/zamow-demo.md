---
strona: zamow-demo
url: /zamow-demo/
figma: 160:2284
title: Zamów demo WiseB2B: pokaz platformy na żywo
description: Zarezerwuj około 60 minut. Pokażemy WiseB2B na żywo, na scenariuszach z Twojej sprzedaży: sklep B2B, Panel Handlowca, Agenta AI i integrację z ERP.
diagnoza: B. Strona z maja (= marzec = Figma = live w treści) to tekst CEO w tonie zaproszenia („To czas dla Ciebie”, „Wysłuchamy Twoich potrzeb”, pięć punktów programu spotkania); trzeba dopisać pokaz na żywo na scenariuszach firmy, nazwy planów i następny krok.
rola_w_mapie: Punkt konwersji. Około 60 minut, pokaz na żywo, dopasowanie do firmy.
---

# zamow-demo: tekst do wdrożenia

## S1. Hero
- **Badge:** Zamów demo
- **H1:** Zarezerwuj około [[60 minut]] w wygodnym dla Ciebie momencie.
- **Lead:** Pokażemy WiseB2B na żywo, na scenariuszach z Twojej sprzedaży: sklep B2B, Panel Handlowca i Agenta AI w jednym środowisku.
- **Przyciski:** Skonsultuj się z nami · lub · Umów się na prezentację
> Źródło: maj (H1; w maju to H2 pod tytułem „Prezentacja produktowa”, na live H1), Figma (lead, przyciski). Zmiany: lead Figmy („Platforma eCommerce B2B dla firm handlowych i produkcyjnych, łącząca sklep B2B, Panel Handlowca i Agenta AI w jednym środowisku.”) zamieniony na zapowiedź pokazu; zostały jego elementy (sklep B2B, Panel Handlowca, Agent AI, „w jednym środowisku”). Powód: brief i mapa §9 (pokaz na żywo, dopasowanie do firmy); stary lead opisywał produkt, a nie to, co dostanie osoba zapisująca się na spotkanie. Przyciski: „Skonsultuj się z nami” otwiera formularz konsultacji, „Umów się na prezentację” formularz prezentacji (jak dziś w kodzie).

## S2. Czego możesz się spodziewać po naszym spotkaniu?
- **Tytuł sekcji:** Czego możesz się spodziewać po naszym spotkaniu?
- **Tekst:** Wysłuchamy Twoich potrzeb i odpowiemy na wszelkie pytania. Podzielimy się swoim doświadczeniem z procesów transformacji sprzedaży w firmach handlowych i produkcyjnych. Jeśli uznamy, że WiseB2B nie pasuje do Twojej sprzedaży, powiemy Ci to otwarcie.
> Źródło: maj = Figma. Zmiany: dopisane ostatnie zdanie. Powód: zasada głosu marki „szczery” (kontekst §11, zdanie CEO: „WiseB2B powie o tym otwarcie”); obniża obawę, że godzina skończy się naciskiem na zakup.

## S3. To czas dla Ciebie
- **Tytuł sekcji:** To czas dla Ciebie. Porozmawiamy o najważniejszych dla Ciebie tematach, a także:
- **Lista:**
  1. Porozmawiamy o aktualnej sytuacji Twojej firmy, wyzwaniach i celach w obszarze sprzedaży.
  2. Pokażemy możliwości WiseB2B na żywo, na scenariuszach z Twojej firmy, i opowiemy o efektach wdrożeń.
  3. Wyjaśnimy, jak działa integracja z Twoim systemem ERP.
  4. Opowiemy o planach WiseB2B (Start, Professional, Enterprise) i omówimy, który z nich byłby najlepszy dla Twojego biznesu.
  5. Odpowiemy na wszystkie Twoje pytania i wątpliwości.
- **Tekst pod listą:** Jeśli po spotkaniu zechcesz iść dalej, proponujemy sprint analityczny (1–4 tygodnie). Na jego końcu znasz zakres, czas i budżet wdrożenia.
> Źródło: maj = Figma (tytuł i 5 punktów). Zmiany: punkt 2: „Przybliżymy możliwości” → pokaz na żywo na scenariuszach firmy (brief, kontekst §13). Punkt 3: przecinek przed „jak”, „z systemem ERP” → „z Twoim systemem ERP”. Punkt 4: „wersjach” → „planach” z nazwami (słownik: Start, Professional, Enterprise), forma „który… byłby najlepszy” zgodna z rodzajem. Punkty 1 i 5 bez zmian. Tekst pod listą to NOWY ELEMENT (poza Figmą): drugi krok planu (StoryBrand: plan procesu), sprint jako punkt konwersji w procesie (kontekst §13). Cen nie podajemy, bo omawia je punkt 4 na spotkaniu, a jest strona Plany.

## S4. Chcę się umówić na prezentację
- **Tytuł:** Chcę się umówić na prezentację.
- **CTA:** Wybieram
> Źródło: maj = Figma. Bez zmian. Przycisk otwiera formularz prezentacji.

## S5. Formularze (teksty; pola i logika zostają w kodzie)
- **Formularz prezentacji, tytuł:** Zarezerwuj prezentację:
- **Formularz konsultacji, tytuł:** Chcę skonsultować się z ekspertem:
- **Pola:** Imię i nazwisko (podpowiedź: np. Adam Kowalski) · Adres e-mail* (podpowiedź: przykład@mail.pl) · Telefon (podpowiedź: np. +48 500 001 002)
- **Zgoda:** Zapoznałem się z polityką prywatności i wyrażam zgodę na przetwarzanie moich danych osobowych*
- **Przycisk:** Porozmawiajmy
- **Komunikat po wysłaniu:** Dziękujemy. Odezwiemy się, żeby ustalić termin spotkania.
- **Komunikat błędu pola:** To pole jest wymagane
> Źródło: maj (tytuł formularza prezentacji, pola, zgoda, komunikat błędu), live (tytuł formularza konsultacji), kod (podpowiedzi, przycisk). Komunikat po wysłaniu nowy, bez czasu odpowiedzi (zasada CEO: czasy reakcji określa umowa, tu nie obiecujemy terminu).

### Mail z potwierdzeniem do osoby z formularza (od 2026-12-09, prośba CEO: ma też robić marketing)
Szablon: `src/lib/confirmation-email.ts` (HTML mailowy z logo, wersja tekstowa z tymi samymi treściami).
- **Temat:** Dziękujemy za zgłoszenie. Oto co dalej | WiseB2B
- **Nagłówek (ciemny pas z logo):** eyebrow „Zgłoszenie przyjęte”, tytuł „Dziękujemy. Odezwiemy się, żeby ustalić termin spotkania.”, pod nim „Twoje zgłoszenie ({rezerwacja prezentacji | konsultacja z ekspertem}) trafiło do naszego zespołu.”
- **Jak wygląda spotkanie:** „Zarezerwuj około 60 minut. W tym czasie:” + punkty 1 do 4 z S3 (sytuacja firmy, pokaz na żywo, integracja z ERP, plany Start, Professional, Enterprise) + zdanie z S2 „Jeśli uznamy, że WiseB2B nie pasuje do Twojej sprzedaży, powiemy Ci to otwarcie.”
- **Zanim się spotkamy: zobacz Agenta AI w akcji:** miniatura i link do filmu „Agent AI wspierający zakupy w B2B” (YouTube).
- **Wyniki naszych klientów:** VMP 60% (obsługa zamówienia krócej), Triplex 49,55% (obrót przez platformę), linki do case study.
- **Do poczytania w Bazie wiedzy:** Jak wybrać najlepszą platformę B2B?; Dedykowana czy gotowa platforma B2B; Panel Handlowca w B2B.
- **Przycisk:** Zobacz nasz kanał na YouTube (`https://www.youtube.com/@WiseB2B`), pod nim „Chcesz coś dodać przed spotkaniem? Odpowiedz na tę wiadomość.”
- **Stopka (ciemna):** Zespół WiseB2B, telefon, e-mail, wiseb2b.eu, LinkedIn, Facebook, YouTube, nazwa i adres spółki, „Otrzymujesz tę wiadomość, bo ktoś podał ten adres w formularzu na wiseb2b.eu. Jeśli to nie Ty, zignoruj ją.”
> Bez imienia z formularza i bez innych wpisanych danych: mail idzie na adres podany przez nieznaną osobę, więc nie może nieść treści od niej (ochrona przed wysyłaniem spamu naszym serwerem). Bez terminu odpowiedzi (jak wyżej). Odpowiedź trafia na `kontakt@wiseb2b.eu`. Linki do wiseb2b.eu mają UTM `utm_source=potwierdzenie-demo&utm_medium=email&utm_campaign=zamow-demo` (widać je w GA4).

## S6. Zaplecze: Sente
- **Eyebrow:** Sente, zaplecze WiseB2B
- **Tekst:** Od 25 lat projektujemy i wdrażamy rozwiązania informatyczne wspierające efektywność i rozwój biznesu naszych klientów. Z naszych rozwiązań skorzystało już ponad 100 klientów z różnych branż. Wspieramy firmy poprzez dostarczanie dopasowanych systemów ERP, WMS, CRM i B2B oraz dedykowanych narzędzi, takich jak WiseB2B.
> Źródło: maj (blok pod formularzem; nie ma go w Figmie ani na live). Zmiany: „efektywności” → „efektywność” (składnia); dodany eyebrow, bo tekst mówi głosem Sente („Od 25 lat projektujemy…, takich jak WiseB2B”) i bez podpisu czytelnik przypisze 25 lat samemu WiseB2B. Sente w drugiej linii, zgodnie z zasadą CEO nr 8. Liczba „ponad 100 klientów” zostaje (zasada: nie usuwamy liczb), patrz [P40].

## S7. Newsletter
- **Tytuł:** Bądź na bieżąco z nowościami eCommerce i WiseB2B
- **Pole:** E-mail...
- **CTA:** Zapisz się
> Źródło: Figma. Komponent wspólny, bez zmian.

## Otwarte kwestie
- [P40] Blok Sente: „ponad 100 klientów” (maj) obok „ponad 120 projektów” (`marketing/01`, `06`). To różne liczby (klienci i projekty), ale czytelnik może je zestawić. Do decyzji CEO, czy zostaje „ponad 100 klientów”, czy zmieniamy na „ponad 120 projektów”.
- [NEED] Zgoda w formularzu ma formę męską („Zapoznałem się”). Tekst prawny CEO, nie zmieniam; do decyzji, czy dać „Zapoznałem/-am się” albo „Zapoznaję się z polityką prywatności i wyrażam zgodę…”.
- [NEED] Czy na stronie ma być bezpośredni kontakt (wersja v4: „Wolisz napisać od razu? Jakub Czyżkowski, CEO: kontakt@wiseb2b.eu”). Nie ma go w maju ani w Figmie, więc pominięty. Mapa §9 dla strony głównej przewiduje „kontakt z CEO”; tutaj byłby dobrym uzupełnieniem dla osób, które nie lubią formularzy.
- Dowody (Triplex, VMP) celowo pominięte: Figma ich tu nie ma, a strona ma jedno zadanie (zapis na spotkanie).
