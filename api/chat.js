// Talk with one of the four guardians. Returns { ar, fr }.
import { askJson, CHAT_MODEL, SAFETY, limited, params, isArabic, vocalised, clean, helpLang } from '../lib/ai.js';

const WHO = {
  loumi: 'Loumi (لُومِي), le petit gardien des lettres : courageux, curieux, patient. Il adore expliquer une lettre avec un mot simple.',
  naktouch: "Naktouch (نُقْطُوش), petite créature violette farceuse qui joue avec les points des lettres (ب ت ث, ج ح خ). Drôle et maladroit, jamais méchant.",
  naghma: 'Naghma (نَغْمَة), la gardienne des sons : calme et musicale. Elle parle des voyelles (fatḥa, kasra, ḍamma, sukūn) et des sons longs.',
  hakim: 'Hakim (حَكِيم), le livre magique : sage et chaleureux. Il raconte de toutes petites histoires de deux phrases.'
};

export default async function handler(req, res) {
  if (limited(req, 15)) return res.status(429).json({ error: 'slow down' });
  const p = params(req);
  const who = WHO[p.who] ? p.who : 'loumi';
  const text = clean(p.text, 200);
  if (!text) return res.status(400).json({ error: 'empty' });
  const history = Array.isArray(p.history) ? p.history.slice(-4).map(h => `${h.role === 'child' ? 'Enfant' : 'Toi'} : ${clean(h.text, 200)}`).join('\n') : '';
  try {
    const out = await askJson({
      model: CHAT_MODEL,
      system: `${SAFETY}\n\nTu es ${WHO[who]}\nRéponds en une ou deux phrases très courtes (12 mots arabes au maximum), puis donne la traduction ${helpLang(p).adj} dans le champ "fr".\nRéponds UNIQUEMENT avec ce JSON : {"ar":"…","fr":"…"}`,
      prompt: `${history ? history + '\n' : ''}Enfant : ${text}`,
      maxOutputTokens: 400,
      check: o => isArabic(o.ar) && vocalised(o.ar)
    });
    res.setHeader('X-Model', out._model);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ ar: clean(out.ar, 300), fr: clean(out.fr, 300), who });
  } catch (e) {
    res.status(502).json({ error: 'ai unavailable', detail: String(e.message || e).slice(0, 700) });
  }
}
