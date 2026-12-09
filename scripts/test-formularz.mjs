#!/usr/bin/env node
// Test wysyłki formularza demo przez przeglądarkę (ALTCHA, walidacja, /api/contact/, maile).
//   node scripts/test-formularz.mjs <adres-email-odbiorcy-testu> [baseUrl] [prezentacja|konsultacja]
// Zgłoszenie przechodzi całą ścieżkę: powiadomienie idzie na MAIL_TO, potwierdzenie na podany adres.
// Na produkcji (https://wiseb2b.eu) używać tylko po zgodzie CEO: to prawdziwe zgłoszenie.
import { chromium } from 'playwright';

const [email, baseArg, rodzaj = 'prezentacja'] = process.argv.slice(2);
if (!email) { console.error('Podaj adres e-mail odbiorcy testu.'); process.exit(1); }
const BASE = (baseArg || 'http://213.32.66.251:4321').replace(/\/$/, '');

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: BASE.startsWith('http://') ? [`--unsafely-treat-insecure-origin-as-secure=${BASE}`] : [],
});
const page = await browser.newPage();
const log = [];
page.on('response', async (r) => { if (r.url().includes('/api/contact/')) log.push(`${r.status()} ${await r.text()}`); });
page.on('console', (m) => { if (m.type() === 'error') log.push('console: ' + m.text()); });

await page.goto(BASE + '/zamow-demo/', { waitUntil: 'networkidle' });
await page.locator(rodzaj === 'konsultacja' ? '.js-presentation-contact-us-top' : '.js-presentation-form-call').first().click();
await page.fill('#demo-name', 'Test formularza');
await page.fill('#demo-email', email);
await page.check('#demo-policy');
await page.waitForTimeout(3500); // minimalny czas wypełnienia (ALTCHA, 3 s)
await page.click('#presentation-form__popup button[type="submit"]');
await page.waitForSelector('.form-response__ok:visible, .form-response__error:visible', { timeout: 30000 });
const ok = await page.locator('.form-response__ok').isVisible();
console.log(`${ok ? 'OK' : 'BŁĄD'}: ${await page.locator('.form-response p:visible').textContent()}`);
console.log(log.join('\n'));
await browser.close();
process.exit(ok ? 0 : 1);
