// Shared helpers for the AI endpoints. All calls go through Vercel AI Gateway,
// which authenticates the deployment automatically (no API key in the code).
import { generateText } from 'ai';

export const CHAT_MODEL = process.env.AI_CHAT_MODEL || 'anthropic/claude-haiku-5.5';
export const STORY_MODEL = process.env.AI_STORY_MODEL || 'anthropic/claude-sonnet-5';

export const SAFETY = `Tu écris pour des enfants de 5 à 9 ans qui apprennent à lire l'arabe.
Règles absolues :
- Arabe standard (fuṣḥā) simple, ENTIÈREMENT vocalisé (tashkīl complet sur chaque mot).
- Ton joyeux, doux, encourageant. Jamais de peur, de violence, de moquerie, de sujets d'adultes, de religion, de politique, de marques.
- Ne demande jamais d'information personnelle (nom, adresse, école, photo, téléphone).
- Si la question sort du jeu ou n'est pas adaptée à un enfant, ramène gentiment la conversation vers les lettres et les mots.
- Phrases très courtes. Mots concrets et familiers.`;

// Tiny per-instance limiter: enough to stop a runaway loop from one visitor.
const hits = new Map();
export function limited(req, max = 20, windowMs = 60_000) {
  const ip = String(req.headers['x-forwarded-for'] || 'x').split(',')[0].trim();
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}

export function params(req) {
  const q = req.query || {};
  const b = typeof req.body === 'string' ? safeParse(req.body) : (req.body || {});
  return { ...q, ...b };
}
function safeParse(s) { try { return JSON.parse(s); } catch { return {}; } }

export function extractJson(text) {
  const m = String(text).match(/\{[\s\S]*\}/);
  if (!m) throw new Error('no json');
  return JSON.parse(m[0]);
}

export async function askJson({ model, system, prompt, maxOutputTokens = 600 }) {
  const { text } = await generateText({ model, system, prompt, maxOutputTokens, temperature: 0.7 });
  return extractJson(text);
}

const AR = /[ء-ي]/;
const MARK = /[ً-ْ]/;
export const isArabic = s => typeof s === 'string' && AR.test(s);
// "Vocalised enough": at least one mark for every three letters.
export function vocalised(s) {
  const letters = [...s].filter(c => AR.test(c)).length;
  const marks = [...s].filter(c => MARK.test(c)).length;
  return letters > 0 && marks * 3 >= letters;
}
export const clean = (s, n) => String(s ?? '').replace(/[<>]/g, '').trim().slice(0, n);
