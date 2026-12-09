---
name: website-editor
description: Powtarzalny proces zmian na stronie wiseb2b.eu, od treści po mechanizmy (formularze, maile, SEO, style, przekierowania). Prowadzi zmianę na wersji testowej, testy, automatyczny raport różnic, raport dla CEO przed wdrożeniem, wdrożenie, weryfikację po wdrożeniu, dziennik zmian i pomiar skuteczności. Używaj przy każdej zmianie, która ma trafić na produkcję (push na main), oraz gdy użytkownik mówi o wdrożeniu, aktualizacji strony, raporcie zmian, dzienniku zmian albo pomiarze efektów zmian.
---

# Wdrożenie zmian na wiseb2b.eu

Każda zmiana na produkcji przechodzi ten sam proces i zostawia wpis w dzienniku `.knowledge/dziennik-zmian/`. Bez wpisu i bez akceptacji raportu przez CEO nie ma pushu na `main` (push = wdrożenie w ok. 2 minuty).

Zasady z `CLAUDE.md` projektu obowiązują dalej: copy deck przed `src/`, typografia tylko `.kv-*`, boxy tylko wzorce KV, zakaz myślników, krótkie odpowiedzi, pytania numerowane P## w tekście (nigdy `AskUserQuestion`), zapis tylko w katalogu projektu i miejscach z wyjątków w globalnym `CLAUDE.md`. Subagentom przekazuj regułę zapisu.

Kilka drobnych zmian można zebrać w jeden wpis i jedno wdrożenie. Pilna poprawka (strona nie działa) może iść od razu, ale wpis i raport powstają zaraz po niej, z dopiskiem „poprawka pilna”.

## Etap 1. Start
1. Przeczytaj `.knowledge/projekt/ustalenia-projektu.md` (jeśli nie w tej sesji) i `node scripts/dziennik.mjs pomiary` (zaległe pomiary zgłoś CEO jednym zdaniem).
2. `git status` czysty, `main` zgodny z `origin/main`. Niezatwierdzone cudze zmiany: zapytaj, nie nadpisuj.
3. `node scripts/dziennik.mjs nowy <slug> "<Tytuł>"`. W nagłówku wpisu uzupełnij `strony` i `decyzje`, w treści „Po co”.

## Etap 2. Stan przed (pomiar bazowy)
Zanim cokolwiek zmienisz, zapisz w sekcji „Pomiar skuteczności” hipotezę, miarę i stan bazowy:
- SEO (tytuły, H1, treść, linkowanie): `node scripts/dziennik.mjs gsc <id> przed` (28 dni; frazy i strony z wpisu). Przy indeksowaniu: URL Inspection (`claude-seo run gsc_inspect.py`).
- Konwersja (formularze, CTA, maile): liczba zgłoszeń z logu serwera (`journalctl -u wiseb2b-site` linie formularza) albo GA4, jeśli jest dostęp.
- Wydajność: Lighthouse mobile na stronach z wpisu.
- Zmiana bez mierzalnego celu (np. poprawka prawna): napisz „bez pomiaru” i dlaczego.
Termin pomiaru (`pomiar_do`): SEO 4 tygodnie po wdrożeniu, konwersja 2 do 4 tygodni.

## Etap 3. Zmiana
1. Tekst: najpierw copy deck `.knowledge/teksty/<strona>.md`, potem `src/`. Fakty z księgi marketingowej, liczby tylko z pokryciem.
2. Mechanizm: kod w `src/`, sekrety tylko w `.env` (nigdy w repo ani we wpisie).
3. Na bieżąco wypełniaj tabelę „Co się zmienia”: strona, element, było, jest, cel, powód i źródło (P##, audyt, dane). Jeden wiersz = jedna zmiana widoczna dla człowieka lub Google.

## Etap 4. Wersja testowa i testy
```bash
npm run build
kill $(ss -ltnp | grep ':4321 ' | grep -oP 'pid=\K\d+') 2>/dev/null
(set -a; . ./.env; set +a; HOST=0.0.0.0 PORT=4321 nohup node dist/server/entry.mjs > .analiza-tmp/serwer-testowy.log 2>&1 &)
node scripts/smoke.mjs http://213.32.66.251:4321            # 0 problemów, inaczej poprawiamy
node scripts/raport-zmian.mjs --out .analiza-tmp/raporty-zmian/<id> --wpis <ścieżka wpisu>
```
Nie używaj `pkill -f` z wzorcem pasującym do własnej powłoki. Smoke i raport trwają kilka minut: uruchom w tle i w tym czasie odpowiadaj użytkownikowi.

Testy mechanizmów, gdy zmiana ich dotyczy:
- formularz, maile: `node scripts/test-formularz.mjs <e-mail CEO> [baseUrl] [prezentacja|konsultacja]`, CEO potwierdza, że maile doszły i wyglądają dobrze;
- przekierowania: `curl -sI` na stare adresy (status i `location`);
- Caddy: tylko po zgodzie (może odciąć dostęp), `./wgraj.sh` w `/home/ubuntu/server-config/caddy/`.

**Kontrola raportu różnic (obowiązkowa):** każda zmieniona strona i element z `raport.md` musi mieć wiersz w tabeli wpisu. Zmiana, której nie planowaliśmy (np. inna strona zmieniła wygląd po edycji wspólnego stylu), to błąd do poprawienia albo świadoma zmiana do dopisania z uzasadnieniem. Różnice tylko z animacji lub karuzeli (mały procent, brak zmian treści) opisz jednym zdaniem w „Weryfikacji”.

## Etap 5. Raport dla CEO przed wdrożeniem
1. Uzupełnij „Weryfikację na wersji testowej” we wpisie, ustaw `status: test` i wygeneruj raport jeszcze raz z `--wpis` (HTML łączy wpis z automatycznymi różnicami i zrzutami: przed, po, mapa różnic).
2. Opublikuj `.analiza-tmp/raporty-zmian/<id>/` jako artefakt (narzędzia `claude-artifacts`: najpierw `guide`, potem `publish_files` z `index.html` i `zrzuty-male/*.jpg`, nie z pełnymi `zrzuty/`, które są za duże; przy kolejnej wersji raportu republish tego samego artefaktu). Po uzupełnieniu wpisu HTML odświeża `--tylko-html` bez ponownego przeglądania stron. Zmianę baneru cookies pokazuje `--z-cookies`. Jeśli artefakty są niedostępne: wyślij `index.html` przez `SendUserFile`.
3. Wpisz link do raportu we wpisie.
4. Wiadomość do CEO: 3 do 5 linijek (ile stron, co najważniejsze, wynik testów, link) i pytanie P## o zgodę na wdrożenie. Bez zgody nie ma pushu.

## Etap 6. Wdrożenie i weryfikacja po wdrożeniu
1. Commit (kod + copy deck + wpis), tożsamość i stopki commitów z `CLAUDE.md`/instrukcji sesji, push na `git@github.com:wiseb2b-git/wiseb2b-site.git main`.
2. Czekaj na wdrożenie (Monitor): `git -C /home/ubuntu/wiseb2b_site_prod rev-parse HEAD` równy nowemu commitowi i `systemctl is-active wiseb2b-site`.
3. Sprawdź produkcję: `node scripts/smoke.mjs https://wiseb2b.eu` oraz `node scripts/raport-zmian.mjs --out .analiza-tmp/raporty-zmian/<id>-po --bez-zrzutow` (oczekiwane: 0 zmienionych stron, bo produkcja = test). Mechanizmy: test na produkcji tylko za zgodą CEO.
4. Wpis: `status: wdrożone`, `data_wdrozenia`, `commit`, `pomiar_do`, sekcja „Weryfikacja po wdrożeniu”. `node scripts/dziennik.mjs indeks`. Jedno zdanie w `ustalenia-projektu.md` z odnośnikiem do wpisu, jeśli zmiana wynika z nowej decyzji CEO. Commit dokumentacji (może iść z następnym wdrożeniem; jeśli pushujesz osobno, to też wdrożenie, ale bez zmian strony).
5. Krótko do CEO: wdrożone, wynik sprawdzenia, termin pomiaru.

## Etap 7. Pomiar skuteczności
Na początku sesji i gdy CEO pyta o efekty: `node scripts/dziennik.mjs pomiary`. Dla wpisu po terminie:
1. Te same miary co w stanie bazowym, ten sam zakres dni (`node scripts/dziennik.mjs gsc <id> po`).
2. Uzupełnij „Wynik” i „Wniosek i decyzja”, w nagłówku `wynik:` (jedno zdanie, np. „CTR +0,8 pp”), `status: zmierzone`, odśwież indeks.
3. Uczciwie: przy małym ruchu napisz, że wynik nie przesądza, i zaproponuj nowy termin. Pamiętaj o czynnikach zewnętrznych (aktualizacje Google: `claude-seo run seo_updates.py --since RRRR-MM`, sezon, inne wdrożenia w tym samym czasie).
4. Wynik zły: zaproponuj CEO poprawkę albo wycofanie (`git revert`) jako nowy wpis w tym samym procesie.

## Wycofanie zmiany
`git revert <commit>` → nowy wpis „Wycofanie <id>” z powodem → etapy 4 do 6. W starym wpisie `status: wycofane` i odnośnik do nowego.
