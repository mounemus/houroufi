// A short note for the parent, from the child's results. Returns { fr, ar }.
// Only scores and letters are sent here, never the child's name.
import { askJson, CHAT_MODEL, limited, params, vocalised, clean, helpLang } from '../lib/ai.js';

export default async function handler(req, res) {
  if (limited(req, 6)) return res.status(429).json({ error: 'slow down' });
  const p = params(req);
  const stars = clean(p.stars, 40);
  const weak = clean(p.weak, 120);
  try {
    const out = await askJson({
      model: CHAT_MODEL,
      system: `Tu es un conseiller pédagogique bienveillant, spécialiste de l'apprentissage de la lecture en arabe chez les enfants de 5 à 9 ans. Tu t'adresses au parent, en ${helpLang(p).name}, en 3 phrases courtes et concrètes, sans jargon. Termine par une activité de 5 minutes à faire à la maison. Ajoute un mot d'encouragement pour l'enfant en arabe entièrement vocalisé (6 mots maximum).\nRéponds UNIQUEMENT avec ce JSON : {"fr":"…","ar":"…"}`,
      prompt: `Le jeu a 7 mondes : 1 lettres, 2 points des lettres, 3 voyelles, 4 assemblage de mots, 5 transformation de mots, 6 phrases, 7 histoires.\nÉtoiles obtenues par monde (0 à 3) : ${stars || 'aucune'}.\nÉléments ratés le plus souvent : ${weak || 'aucun pour le moment'}.`,
      maxOutputTokens: 600,
      check: o => typeof o.fr === 'string' && o.fr.length > 20
    });
    res.setHeader('X-Model', out._model);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ fr: clean(out.fr, 700), ar: vocalised(String(out.ar || '')) ? clean(out.ar, 120) : '' });
  } catch (e) {
    res.status(502).json({ error: 'ai unavailable', detail: String(e.message || e).slice(0, 700) });
  }
}
