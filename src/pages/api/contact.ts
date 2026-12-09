import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
import { rejectReason } from '../../lib/altcha';
import { FIRMA } from '../../data/firma';

export const prerender = false;

// Dane z formularza trafiają do HTML maila: znaki specjalne zamieniamy na encje, długość przycinamy.
const clean = (v: FormDataEntryValue | null, max: number) =>
  (v?.toString() || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
const esc = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Formularze, po których osoba dostaje potwierdzenie (form_name z zamow-demo.astro -> rodzaj w treści maila).
const CONFIRM_KINDS: Record<string, string> = {
  'Zarezerwuj prezentację:': 'rezerwacja prezentacji',
  'Chcę skonsultować się z ekspertem:': 'konsultacja z ekspertem',
};

function confirmation(kind: string) {
  const site = 'https://wiseb2b.eu';
  const subject = 'WiseB2B: otrzymaliśmy Twoje zgłoszenie';
  const lead = `dziękujemy za zgłoszenie przez formularz na wiseb2b.eu (${kind}). Odezwiemy się, żeby ustalić termin spotkania.`;
  const more = 'Jeśli chcesz coś dodać, odpowiedz na tę wiadomość.';
  const footer = 'Otrzymujesz tę wiadomość, bo ktoś podał ten adres w formularzu na wiseb2b.eu. Jeśli to nie Ty, zignoruj ją.';
  const text = [
    'Dzień dobry,', '', lead, more, '', 'Zespół WiseB2B',
    `${FIRMA.telefonWidoczny} | ${FIRMA.email} | ${site}`, '', '--', footer,
  ].join('\n');
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#20262e;max-width:560px;">
      <p>Dzień dobry,</p>
      <p>${lead}</p>
      <p>${more}</p>
      <p style="margin-top:24px;"><strong>Zespół WiseB2B</strong><br>
        <a href="tel:${FIRMA.telefon}" style="color:#512da8;">${FIRMA.telefonWidoczny}</a> |
        <a href="mailto:${FIRMA.email}" style="color:#512da8;">${FIRMA.email}</a> |
        <a href="${site}/" style="color:#512da8;">wiseb2b.eu</a></p>
      <p style="margin-top:24px;font-size:12px;color:#686c71;">${footer}</p>
    </div>
  `;
  return { subject, text, html };
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();

    const name = clean(formData.get('name'), 120);
    const email = clean(formData.get('email'), 254);
    const phone = clean(formData.get('phone'), 40);
    const formName = clean(formData.get('form_name'), 80) || 'Formularz kontaktowy';
    const botField = formData.get('bot-field')?.toString() || '';

    // Spam (honeypot, ALTCHA, za szybko, token użyty ponownie): udajemy sukces, mail nie wychodzi.
    const spamReason = botField ? 'honeypot filled' : await rejectReason(formData.get('altcha')?.toString() || '');
    if (spamReason) {
      console.log(`Form rejected as spam (${formName}): ${spamReason}`);
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ error: 'Nieprawidłowy adres e-mail.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const smtpHost = (process.env.SMTP_HOST ?? import.meta.env.SMTP_HOST);
    const smtpPort = Number((process.env.SMTP_PORT ?? import.meta.env.SMTP_PORT)) || 587;
    const smtpUser = (process.env.SMTP_USER ?? import.meta.env.SMTP_USER);
    const smtpPass = (process.env.SMTP_PASS ?? import.meta.env.SMTP_PASS);
    const mailTo = (process.env.MAIL_TO ?? import.meta.env.MAIL_TO) || 'j.czyzkowski@wiseb2b.eu';
    const mailFrom = (process.env.MAIL_FROM ?? import.meta.env.MAIL_FROM) || smtpUser || 'office@wiseb2b.eu';

    if (!smtpHost) {
      console.error('SMTP not configured. Set SMTP_HOST env var.');
      return new Response(JSON.stringify({ error: 'Konfiguracja serwera e-mail jest niekompletna.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const transportConfig: Record<string, unknown> = {
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      requireTLS: smtpPort !== 465, // STARTTLS z weryfikacją certyfikatu (domyślna w nodemailer)
    };

    if (smtpUser && smtpPass) {
      transportConfig.auth = { user: smtpUser, pass: smtpPass };
    }

    const transporter = nodemailer.createTransport(transportConfig as nodemailer.TransportOptions);

    const subject = `[WiseB2B] ${formName}`;
    const text = [
      `Formularz: ${formName}`,
      `Imię i nazwisko: ${name || '(nie podano)'}`,
      `E-mail: ${email}`,
      `Telefon: ${phone || '(nie podano)'}`,
    ].join('\n');

    const html = `
      <h2>${esc(formName)}</h2>
      <table style="border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Imię i nazwisko:</td><td>${name ? esc(name) : '<em>(nie podano)</em>'}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">E-mail:</td><td><a href="mailto:${esc(email)}">${esc(email)}</a></td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Telefon:</td><td>${phone ? esc(phone) : '<em>(nie podano)</em>'}</td></tr>
      </table>
    `;

    await transporter.sendMail({
      from: mailFrom,
      to: mailTo,
      replyTo: email, // „Odpowiedz” w poczcie trafia od razu do osoby z formularza
      subject,
      text,
      html,
    });

    // Potwierdzenie dla osoby z formularza demo (tekst: .knowledge/teksty/zamow-demo.md, S5).
    // Bez treści wpisanych w formularz: adres podaje nieznana osoba, więc mail nie może nieść jej tekstu.
    // Błąd potwierdzenia nie psuje zgłoszenia (mail do nas już wyszedł).
    const kind = CONFIRM_KINDS[formName];
    if (kind) {
      try {
        await transporter.sendMail({ from: mailFrom, to: email, replyTo: FIRMA.email, ...confirmation(kind) });
      } catch (err) {
        console.error('Confirmation mail error:', err);
      }
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Mail send error:', err);
    return new Response(JSON.stringify({ error: 'Nie udało się wysłać wiadomości.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
