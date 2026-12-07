// CENY PLANÓW: jedyne miejsce w serwisie (decyzja CEO 2026-12-04).
// Kwoty netto miesięcznie. Widoczne tylko na /plany-wiseb2b/; inne strony linkują tam zamiast podawać kwoty.
// Liczby trafiają też do danych strukturalnych (SoftwareApplication w BaseLayout), żeby Google widział te same ceny.
export const CENY_PLANOW = {
  start: { nazwa: 'Start', kwota: 1990 },
  professional: { nazwa: 'Professional', kwota: 3490 },
  enterprise: { nazwa: 'Enterprise', kwota: 6990 },
} as const;

// „1 990 zł”: spacja co trzy cyfry (toLocaleString('pl-PL') nie grupuje liczb czterocyfrowych).
export const formatCena = (kwota: number) =>
  `${String(kwota).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} zł`;
