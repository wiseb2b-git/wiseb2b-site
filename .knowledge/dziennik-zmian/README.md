# Dziennik zmian strony wiseb2b.eu

Każde wdrożenie na produkcję (push na `main`) ma tu wpis: co zmieniliśmy, na których stronach, po co, z jakiego powodu (decyzja CEO, audyt, dane), jak to sprawdziliśmy i czy zadziałało. Dziennik służy do audytu zmian i decyzji: po pomiarze widać, które decyzje dały efekt.

Proces prowadzi skill `website-editor` (`.claude/skills/website-editor/SKILL.md`). Repo jest publiczne: we wpisach nie zapisujemy haseł, danych osobowych ani poufnych ustaleń handlowych.

**Jak czytać wpis:** nagłówek (status, daty, strony, decyzje, termin pomiaru), „Po co”, tabela „Co się zmienia” (strona, element, było, jest, cel, powód), weryfikacja przed i po wdrożeniu, pomiar skuteczności.

**Statusy:** `szkic` (zmiany w toku) → `test` (na wersji testowej, raport u CEO) → `wdrożone` (na produkcji) → `zmierzone` (jest wynik i wniosek). Do tego `wycofane`.

**Narzędzia:**
- `node scripts/dziennik.mjs nowy <slug> "<Tytuł>"`: nowy wpis z `_szablon.md`;
- `node scripts/dziennik.mjs indeks`: odświeża tabelę niżej;
- `node scripts/dziennik.mjs pomiary`: które wpisy czekają na pomiar;
- `node scripts/dziennik.mjs gsc <id> przed|po`: dane Search Console dla stron wpisu;
- `node scripts/raport-zmian.mjs`: automatyczny raport różnic między produkcją i wersją testową (tekst, metadane, zrzuty).

Wcześniejsze zmiany (do 2026-12-09) opisuje `.knowledge/projekt/ustalenia-projektu.md`.

## Wpisy

<!-- INDEKS:START (generuje: node scripts/dziennik.mjs indeks) -->
| Wpis | Zmiana | Status | Wdrożone | Strony | Decyzje | Pomiar do | Wynik |
|---|---|---|---|---|---|---|---|
| [2026-12-13-01](2026/2026-12-13-01-tytul-strony-glownej-wbudowane-ai.md) | Tytuł strony głównej z „wbudowanym AI”, mapa starych adresów | wdrożone | 2026-12-14 | [/, /sitemap-stare-adresy.xml] | [P3, P4] | 2027-01-11 | - |
| [2026-12-09-03](2026/2026-12-09-03-frazy-producenci-migracja-wdrozenie.md) | Treść pod frazy: producenci, migracja, wdrożenie | wdrożone | 2026-12-13 | [/dla-producentow/, /bezpieczna-migracja/, /proces-wdrozenia/] | [P72] | 2027-01-10 | - |
| [2026-12-09-02](2026/2026-12-09-02-strona-glowna-h1-tytul-stopka-cookies.md) | Strona główna: H1 i tytuł, stopka, baner cookies | wdrożone | 2026-12-09 | [/] | [P68, P69, P70, P71] | 2027-01-06 | - |
| [2026-12-09-01](2026/2026-12-09-01-potwierdzenie-formularza-demo.md) | Mail z potwierdzeniem dla osoby z formularza demo | wdrożone | 2026-12-09 | [/zamow-demo/] | [P66, P67] | 2027-01-09 | - |
<!-- INDEKS:KONIEC -->
