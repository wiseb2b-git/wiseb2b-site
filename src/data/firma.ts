// DANE FIRMY: jedyne miejsce w serwisie.
// Z tego pliku korzystają stopka (Footer.astro) i dane strukturalne (Organization w BaseLayout),
// żeby Google, boty AI i ludzie widzieli te same dane.
export const FIRMA = {
  nazwa: 'WiseB2B',
  nazwaPrawna: 'WiseB2B Sp. z o.o.',
  ulica: 'ul. Legnicka 51-53',
  kodPocztowy: '54-203',
  miasto: 'Wrocław',
  kraj: 'PL',
  nip: '8982279515',
  regon: '522441987',
  krs: '0000979851',
  // Data umowy spółki wg KRS 0000979851 (wpis do KRS: 2022-06-30). Decyzja CEO 2026-12-08 (P56).
  dataZalozenia: '2022-06-07',
  email: 'kontakt@wiseb2b.eu',
  telefon: '+48717847933', // format do tel: i JSON-LD
  telefonWidoczny: '+48 71 78 47 933',
  linkedin: 'https://www.linkedin.com/company/wiseb2b/',
  facebook: 'https://www.facebook.com/wiseb2b',
} as const;

// DEFINICJA WISEB2B: jedno brzmienie w trzech miejscach (decyzje CEO 2026-12-08, P51 i P52):
// blok „Czym jest WiseB2B?” na stronie głównej, początek llms.txt i opis Organization w danych strukturalnych.
// Źródło tekstu: .knowledge/teksty/strona-glowna.md (sekcja „Czym jest WiseB2B?”). Zmiana: najpierw tam.
export const DEFINICJA_WISEB2B =
  'WiseB2B to platforma Commerce B2B, w której w jednym środowisku spotykają się samoobsługa klienta, praca handlowca i agenci AI. Służy dystrybutorom i producentom, którzy sprzedają stałym klientom: pracuje na cenach i warunkach z ERP (gotowe integracje z Teneum, Comarch XL, Comarch Optima, enova365 i Subiektem), działa w WiseB2B Cloud albo OnPremise i nie pobiera prowizji od obrotu.';
