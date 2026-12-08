// Ochrona formularzy przed robotami: ALTCHA (proof of work, self-hosted, bez cookies).
// Wyzwanie jest podpisane HMAC i zawiera czas wydania (data.iat) oraz wygaśnięcie,
// więc serwer sam wie, ile czasu minęło od otwarcia formularza (klient tego nie zmieni).
import { createChallenge, randomInt, verifySolution } from 'altcha-lib';
import type { Challenge, Payload } from 'altcha-lib';
import { deriveKey } from 'altcha-lib/algorithms/pbkdf2';
import { createHmac, randomBytes } from 'node:crypto';

/** Zgłoszenie szybsze niż tyle ms od wydania wyzwania traktujemy jako robota. */
export const MIN_FILL_MS = 3000;
/** Ważność wyzwania (s). */
const TTL_S = 10 * 60;
/** Koszt PoW: iteracje PBKDF2 na próbę i zakres licznika (liczba prób po stronie przeglądarki). */
const COST = 500;
const COUNTER_MIN = 1000;
const COUNTER_MAX = 2500;

let secrets: { sig: string; key: string } | null = null;

function getSecrets() {
  if (secrets) return secrets;
  let master = process.env.ALTCHA_HMAC_KEY ?? import.meta.env.ALTCHA_HMAC_KEY;
  if (!master) {
    master = randomBytes(32).toString('hex');
    console.warn('ALTCHA_HMAC_KEY not set: using a random per-process key (open forms stop validating after a restart).');
  }
  secrets = {
    sig: master,
    key: createHmac('sha256', master).update('altcha-key-signature').digest('hex'),
  };
  return secrets;
}

export async function newChallenge(): Promise<Challenge> {
  const { sig, key } = getSecrets();
  return createChallenge({
    algorithm: 'PBKDF2/SHA-256',
    cost: COST,
    counter: randomInt(COUNTER_MAX, COUNTER_MIN),
    deriveKey,
    hmacSignatureSecret: sig,
    hmacKeySignatureSecret: key,
    expiresAt: Math.floor(Date.now() / 1000) + TTL_S,
    data: { iat: Date.now() },
  });
}

// Zużyte rozwiązania: nonce -> koniec ważności wyzwania (ms). Jeden proces Node, więc mapa w pamięci wystarcza.
const used = new Map<string, number>();
const USED_MAX = 50_000;

function sweep(now: number) {
  for (const [k, exp] of used) if (exp <= now) used.delete(k);
}
// Sprzątanie co 5 minut; unref, żeby timer nie trzymał procesu.
setInterval(() => sweep(Date.now()), 5 * 60 * 1000).unref?.();

/**
 * Sprawdza pole `altcha` z formularza (base64 JSON { challenge, solution }):
 * podpis, rozwiązanie PoW, wygaśnięcie, minimalny czas od wydania i ponowne użycie.
 * Poprawne rozwiązanie od razu oznacza jako zużyte. Zwraca null albo powód odrzucenia.
 */
export async function rejectReason(raw: string): Promise<string | null> {
  if (!raw) return 'missing altcha token';
  let payload: Payload | null = null;
  try {
    payload = JSON.parse(Buffer.from(raw, 'base64').toString('utf8'));
  } catch {
    return 'malformed altcha token';
  }
  if (!payload || typeof payload !== 'object' || !payload.challenge?.parameters || !payload.solution) {
    return 'malformed altcha token';
  }
  const { sig, key } = getSecrets();
  let result;
  try {
    result = await verifySolution({
      challenge: payload.challenge,
      solution: payload.solution,
      deriveKey,
      hmacSignatureSecret: sig,
      hmacKeySignatureSecret: key,
    });
  } catch {
    return 'altcha verification error';
  }
  if (!result.verified) {
    return `altcha ${result.expired ? 'expired' : result.invalidSignature ? 'invalid signature' : 'invalid solution'}`;
  }
  const params = payload.challenge.parameters;
  const now = Date.now();
  const iat = Number(params.data?.iat);
  if (!Number.isFinite(iat)) return 'altcha without issue time';
  if (now - iat < MIN_FILL_MS) return `submitted too fast (${now - iat} ms after form load)`;
  // Bez await między sprawdzeniem a zapisem: dwa równoległe żądania z tym samym tokenem nie przejdą oba.
  if (used.has(params.nonce)) return 'altcha token reused';
  if (used.size >= USED_MAX) sweep(now);
  if (used.size >= USED_MAX) used.delete(used.keys().next().value as string);
  used.set(params.nonce, (params.expiresAt ?? now / 1000 + TTL_S) * 1000);
  return null;
}
