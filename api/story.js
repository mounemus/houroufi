// A brand-new mini story with three questions, for the Palace of Stories.
// The reply is validated before it reaches the child; the game keeps its
// built-in stories as a fallback.
import { askJson, STORY_MODEL, SAFETY, limited, params, isArabic, vocalised, clean, helpLang } from '../lib/ai.js';

const THEMES = ['un chat et un poisson', 'une abeille et une fleur', 'un chameau dans le désert', 'la lune et une étoile', 'un oiseau et un arbre', 'un ballon dans le jardin', 'une petite fille et un livre', 'un garçon et un vélo', 'la pluie et un parapluie', 'un lapin et une carotte', 'Naktouch qui cache un point', 'Loumi qui trouve une lettre'];

export default async function handler(req, res) {
  if (limited(req, 6)) return res.status(429).json({ error: 'slow down' });
  const p = params(req);
  const level = Math.min(3, Math.max(1, parseInt(p.level, 10) || 1));
  const theme = THEMES[Math.floor(Math.random() * THEMES.length)];
  const weak = clean(p.weak, 40);
  try {
    const s = await askJson({
      model: STORY_MODEL,
      system: `${SAFETY}\n\nTu écris une mini-histoire à lire, avec des questions de compréhension.\nRéponds UNIQUEMENT avec ce JSON :\n{"ar":["phrase 1","phrase 2","phrase 3"],"fr":"traduction ${helpLang(p).adj} de l'histoire","qs":[{"q":"question en arabe","fr":"question en ${helpLang(p).name}","choices":["bonne réponse","mauvaise","mauvaise"],"emoji":["🙂","🙂","🙂"]}]}`,
      prompt: `Thème : ${theme}. Niveau ${level} sur 3 (niveau 1 : phrases de 3 ou 4 mots ; niveau 3 : phrases de 6 mots).\nExactement 3 phrases et exactement 3 questions. Chaque question a 3 choix d'un ou deux mots arabes vocalisés ; le PREMIER choix est la bonne réponse et elle se trouve dans l'histoire. "emoji" donne un émoji DIFFÉRENT qui illustre chaque choix. Les questions et les choix sont eux aussi entièrement vocalisés.${weak ? `\nUtilise si possible des mots contenant ces lettres à réviser : ${weak}.` : ''}`,
      maxOutputTokens: 1500,
      check: s => Array.isArray(s.ar) && s.ar.length === 3 && s.ar.every(x => isArabic(x) && vocalised(x) && x.length < 90)
      && Array.isArray(s.qs) && s.qs.length === 3
      && s.qs.every(q => isArabic(q.q) && Array.isArray(q.choices) && q.choices.length === 3 && q.choices.every(isArabic) && new Set(q.choices).size === 3)
    });
    res.setHeader('X-Model', s._model);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      ar: s.ar.map(x => clean(x, 90)), fr: clean(s.fr, 400),
      qs: s.qs.map(q => ({ q: clean(q.q, 80), fr: clean(q.fr, 120), choices: q.choices.map((c, i) => ({ text: clean(c, 30), emoji: new Set(q.emoji || []).size === 3 ? clean(q.emoji[i], 4) : '', ok: i === 0 })) }))
    });
  } catch (e) {
    res.status(502).json({ error: 'ai unavailable', detail: String(e.message || e).slice(0, 700) });
  }
}
