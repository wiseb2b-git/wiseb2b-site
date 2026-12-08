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
  email: 'kontakt@wiseb2b.eu',
  telefon: '+48717847933', // format do tel: i JSON-LD
  telefonWidoczny: '+48 71 78 47 933',
  linkedin: 'https://www.linkedin.com/company/wiseb2b/',
  facebook: 'https://www.facebook.com/wiseb2b',
} as const;
