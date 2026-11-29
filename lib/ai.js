// Shared helpers for the AI endpoints. All calls go through Vercel AI Gateway,
// which authenticates the deployment automatically (no API key in the code).
import { generateText } from 'ai';

// Models are tried in order; the first one the account can use is remembered.
// The best Arabic comes from the first entries, which need AI Gateway credits.
const list = (env, def) => (process.env[env] || def).split(',').map(m => m.trim()).filter(Boolean);
const LIGHT = 'openai/gpt-4o-mini,google/gemini-2.5-flash,openai/gpt-5-mini';
export const CHAT_MODEL = list('AI_CHAT_MODEL', 'anthropic/claude-haiku-5.5,' + LIGHT);
export const STORY_MODEL = list('AI_STORY_MODEL', 'anthropic/claude-sonnet-5,anthropic/claude-haiku-5.5,' + LIGHT);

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

// Language of the help text shown next to the Arabic: French unless English is asked for.
export const helpLang = p => p.lang === 'en' ? { adj: 'anglaise', name: 'anglais' } : { adj: 'française', name: 'français' };

export function extractJson(text) {
  const m = String(text).match(/\{[\s\S]*\}/);
  if (!m) throw new Error('no json');
  return JSON.parse(m[0]);
}

const working = new Map();
const dead = new Set(); // models this account cannot use; skipped until the next cold start
export async function askJson({ model, system, prompt, maxOutputTokens = 600, check }) {
  const models = [].concat(model);
  const key = models.join();
  const first = working.get(key);
  let order = (first ? [first, ...models.filter(m => m !== first)] : models).filter(m => !dead.has(m));
  if (!order.length) order = models;
  const errors = [];
  for (const m of order) {
    try {
      const { text } = await generateText({ model: m, system, prompt, maxOutputTokens, temperature: 0.7 });
      const out = extractJson(text);
      if (check && !check(out)) throw new Error('rejected by check');
      working.set(key, m);
      return { ...out, _model: m };
    } catch (e) {
      const msg = String(e?.message || e);
      if (/do not have access|not found|no such model/i.test(msg)) dead.add(m);
      errors.push(m + ': ' + msg.slice(0, 80));
    }
  }
  throw new Error(errors.join(' | '));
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
