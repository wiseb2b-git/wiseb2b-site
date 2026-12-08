import type { APIRoute } from 'astro';
import { newChallenge } from '../../lib/altcha';

export const prerender = false;

// Wyzwanie ALTCHA dla formularzy (pobiera je niewidoczny widget przy pierwszym kontakcie z formularzem).
export const GET: APIRoute = async () => {
  try {
    const challenge = await newChallenge();
    return new Response(JSON.stringify(challenge), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    console.error('ALTCHA challenge error:', err);
    return new Response(JSON.stringify({ error: 'challenge unavailable' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  }
};
