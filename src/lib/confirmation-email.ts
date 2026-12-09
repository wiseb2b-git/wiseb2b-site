// Mail z potwierdzeniem dla osoby, która wysłała formularz demo (od 2026-12-09, prośba CEO).
// Tekst: .knowledge/teksty/zamow-demo.md (S5, „Mail z potwierdzeniem”). Zmiana tekstu: najpierw tam.
// Zasada bezpieczeństwa: mail idzie na adres wpisany przez nieznaną osobę, więc NIE wstawiamy tu
// niczego, co wpisała w formularz (imię, telefon). Jedyna zmienna to rodzaj spotkania z naszej listy.
// HTML mailowy: tabele i style inline (Outlook, Gmail), szerokość 600 px, logo jako obraz CID.
import { FIRMA } from '../data/firma';
import { EMAIL_LOGO } from './email-logo';

const SITE = 'https://wiseb2b.eu';
const YOUTUBE = 'https://www.youtube.com/@WiseB2B';
const VIDEO = { url: 'https://www.youtube.com/watch?v=-l65_JZ0HVg', thumb: 'https://i.ytimg.com/vi/-l65_JZ0HVg/hqdefault.jpg', title: 'Agent AI wspierający zakupy w B2B' };
const UTM = 'utm_source=potwierdzenie-demo&utm_medium=email&utm_campaign=zamow-demo';
const link = (path: string) => `${SITE}${path}?${UTM}`;

const CASES = [
  { stat: '60%', text: 'krócej trwa obsługa zamówienia w VMP Group (bielizna premium, 13 krajów)', path: '/case-study/vmp/' },
  { stat: '49,55%', text: 'obrotu Triplex, dystrybutora pirotechniki, przechodzi przez platformę B2B', path: '/case-study/triplex/' },
];
const ARTICLES = [
  { title: 'Jak wybrać najlepszą platformę B2B?', path: '/baza-wiedzy/jak-wybrac-najlepsza-platforme-b2b/' },
  { title: 'Dedykowana czy gotowa platforma B2B: na co się zdecydować?', path: '/baza-wiedzy/dedykowana-czy-gotowa-platforma-b2b-na-co-sie-zdecydowac/' },
  { title: 'Panel Handlowca w B2B: dlaczego warto zainwestować w nowoczesne narzędzie sprzedażowe?', path: '/baza-wiedzy/panel-handlowca-w-b2b-dlaczego-warto-zainwestowac-w-nowoczesne-narzedzie-sprzedazowe/' },
];
const AGENDA = [
  'porozmawiamy o sytuacji Twojej firmy, wyzwaniach i celach w sprzedaży,',
  'pokażemy WiseB2B na żywo, na scenariuszach z Twojej sprzedaży: sklep B2B, Panel Handlowca i Agenta AI,',
  'wyjaśnimy, jak działa integracja z Twoim systemem ERP,',
  'omówimy plany WiseB2B (Start, Professional, Enterprise) i podpowiemy, który pasuje do Twojego biznesu.',
];

const C = { dark: '#20262e', purple: '#512da8', text: '#20262e', muted: '#686c71', card: '#f6f6f6', tint: '#eeeaf6', line: '#e6e6e6' };
const FONT = "font-family:Manrope,Arial,Helvetica,sans-serif;";
const LOGO_CID = 'logo-wiseb2b@wiseb2b.eu';

export function confirmationEmail(kind: string) {
  const subject = 'Dziękujemy za zgłoszenie. Oto co dalej | WiseB2B';
  const footerNote = 'Otrzymujesz tę wiadomość, bo ktoś podał ten adres w formularzu na wiseb2b.eu. Jeśli to nie Ty, zignoruj ją.';

  const text = [
    'Dzień dobry,',
    '',
    `dziękujemy za zgłoszenie (${kind}). Odezwiemy się, żeby ustalić termin spotkania.`,
    '',
    'Jak wygląda spotkanie (około 60 minut):',
    ...AGENDA.map((a) => `- ${a}`),
    'Jeśli uznamy, że WiseB2B nie pasuje do Twojej sprzedaży, powiemy Ci to otwarcie.',
    '',
    'Zanim się spotkamy:',
    `- Film: ${VIDEO.title}: ${VIDEO.url}`,
    ...CASES.map((c) => `- ${c.stat} ${c.text}: ${link(c.path)}`),
    ...ARTICLES.map((a) => `- ${a.title}: ${link(a.path)}`),
    `- Nasz kanał na YouTube: ${YOUTUBE}`,
    '',
    'Jeśli chcesz coś dodać przed spotkaniem, odpowiedz na tę wiadomość.',
    '',
    'Zespół WiseB2B',
    `${FIRMA.telefonWidoczny} | ${FIRMA.email} | ${SITE}`,
    '',
    '--',
    footerNote,
  ].join('\n');

  const h2 = (t: string) => `<h2 style="margin:0 0 16px;${FONT}font-size:20px;line-height:1.3;font-weight:700;color:${C.text};">${t}</h2>`;
  const p = (t: string, extra = '') => `<p style="margin:0 0 12px;${FONT}font-size:15px;line-height:1.6;color:${C.text};${extra}">${t}</p>`;
  const a = (href: string, t: string, color: string = C.purple) => `<a href="${href}" style="color:${color};text-decoration:underline;">${t}</a>`;

  const agenda = AGENDA.map((item, i) => `
    <tr>
      <td width="36" valign="top" style="padding:0 0 10px;">
        <div style="width:26px;height:26px;border-radius:13px;background:${C.tint};color:${C.purple};${FONT}font-size:13px;font-weight:700;line-height:26px;text-align:center;">${i + 1}</div>
      </td>
      <td valign="top" style="padding:2px 0 10px;${FONT}font-size:15px;line-height:1.5;color:${C.text};">${item.charAt(0).toUpperCase() + item.slice(1)}</td>
    </tr>`).join('');

  const cases = CASES.map((c, i) => `
    <td width="50%" valign="top" style="padding:${i ? '0 0 0 8px' : '0 8px 0 0'};">
      <a href="${link(c.path)}" style="display:block;text-decoration:none;background:${C.card};border-radius:16px;padding:20px;">
        <span style="display:block;${FONT}font-size:30px;line-height:1.1;font-weight:800;color:${C.purple};">${c.stat}</span>
        <span style="display:block;margin-top:8px;${FONT}font-size:14px;line-height:1.5;color:${C.text};">${c.text}</span>
        <span style="display:block;margin-top:12px;${FONT}font-size:14px;font-weight:700;color:${C.purple};">Czytaj case study &rarr;</span>
      </a>
    </td>`).join('');

  const articles = ARTICLES.map((art) => `
    <tr>
      <td style="padding:12px 0;border-top:1px solid ${C.line};${FONT}font-size:15px;line-height:1.5;">
        <a href="${link(art.path)}" style="color:${C.text};text-decoration:none;font-weight:600;">${art.title}</a>
        <a href="${link(art.path)}" style="color:${C.purple};text-decoration:none;font-weight:700;">&nbsp;&rarr;</a>
      </td>
    </tr>`).join('');

  const html = `<!DOCTYPE html>
<html lang="pl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${subject}</title></head>
<body style="margin:0;padding:0;background:#f3f3f3;">
<div style="display:none;max-height:0;overflow:hidden;">Odezwiemy się, żeby ustalić termin. Zanim się spotkamy: film o Agencie AI i wyniki naszych klientów.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f3f3f3;">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden;">

  <tr><td style="background:${C.dark};padding:28px 36px 36px;">
    <a href="${link('/')}"><img src="cid:${LOGO_CID}" width="${EMAIL_LOGO.width}" height="${EMAIL_LOGO.height}" alt="WiseB2B" style="display:block;border:0;"></a>
    <p style="margin:32px 0 10px;${FONT}font-size:13px;line-height:1.4;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#b9a8e6;">Zgłoszenie przyjęte</p>
    <h1 style="margin:0 0 12px;${FONT}font-size:28px;line-height:1.25;font-weight:800;color:#ffffff;">Dziękujemy. Odezwiemy się, żeby ustalić termin spotkania.</h1>
    <p style="margin:0;${FONT}font-size:15px;line-height:1.6;color:#d2d4d6;">Twoje zgłoszenie (${kind}) trafiło do naszego zespołu.</p>
  </td></tr>

  <tr><td style="padding:36px 36px 12px;">
    ${h2('Jak wygląda spotkanie')}
    ${p('Zarezerwuj około 60 minut. W tym czasie:')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;">${agenda}</table>
    ${p('Jeśli uznamy, że WiseB2B nie pasuje do Twojej sprzedaży, powiemy Ci to otwarcie.', `margin-top:6px;color:${C.muted};`)}
  </td></tr>

  <tr><td style="padding:24px 36px 8px;">
    ${h2('Zanim się spotkamy: zobacz Agenta AI w akcji')}
    <a href="${VIDEO.url}" style="display:block;text-decoration:none;">
      <img src="${VIDEO.thumb}" width="528" alt="Film: ${VIDEO.title}" style="display:block;width:100%;max-width:528px;height:auto;border:0;border-radius:16px;">
      <span style="display:block;margin-top:12px;${FONT}font-size:15px;line-height:1.5;font-weight:700;color:${C.text};">&#9654;&nbsp; ${VIDEO.title}</span>
    </a>
  </td></tr>

  <tr><td style="padding:28px 36px 8px;">
    ${h2('Wyniki naszych klientów')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${cases}</tr></table>
  </td></tr>

  <tr><td style="padding:28px 36px 8px;">
    ${h2('Do poczytania w Bazie wiedzy')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${articles}</table>
  </td></tr>

  <tr><td align="center" style="padding:28px 36px 36px;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="border-radius:999px;background:${C.purple};">
        <a href="${YOUTUBE}" style="display:inline-block;padding:14px 28px;${FONT}font-size:15px;font-weight:700;color:#ffffff;text-decoration:none;">Zobacz nasz kanał na YouTube</a>
      </td>
    </tr></table>
    ${p(`Chcesz coś dodać przed spotkaniem? Odpowiedz na tę wiadomość.`, 'margin:20px 0 0;text-align:center;')}
  </td></tr>

  <tr><td style="background:${C.dark};padding:28px 36px;">
    <p style="margin:0 0 6px;${FONT}font-size:15px;line-height:1.5;font-weight:700;color:#ffffff;">Zespół WiseB2B</p>
    <p style="margin:0 0 14px;${FONT}font-size:14px;line-height:1.6;color:#d2d4d6;">
      ${a(`tel:${FIRMA.telefon}`, FIRMA.telefonWidoczny, '#ffffff')} &nbsp;|&nbsp; ${a(`mailto:${FIRMA.email}`, FIRMA.email, '#ffffff')} &nbsp;|&nbsp; ${a(link('/'), 'wiseb2b.eu', '#ffffff')}
    </p>
    <p style="margin:0 0 18px;${FONT}font-size:14px;line-height:1.6;">
      ${a(FIRMA.linkedin, 'LinkedIn', '#b9a8e6')} &nbsp;&middot;&nbsp; ${a(FIRMA.facebook, 'Facebook', '#b9a8e6')} &nbsp;&middot;&nbsp; ${a(YOUTUBE, 'YouTube', '#b9a8e6')}
    </p>
    <p style="margin:0;${FONT}font-size:12px;line-height:1.5;color:#8c8f93;">${FIRMA.nazwaPrawna}, ${FIRMA.ulica}, ${FIRMA.kodPocztowy} ${FIRMA.miasto}<br>${footerNote}</p>
  </td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;

  const attachments = [{ filename: 'logo-wiseb2b.png', content: Buffer.from(EMAIL_LOGO.base64, 'base64'), cid: LOGO_CID, contentDisposition: 'inline' as const }];
  return { subject, text, html, attachments };
}
