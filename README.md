# HOUROUFI — حُرُوفِي

Jeu web pour apprendre à lire l'arabe (5 à 9 ans). L'enfant devient le gardien des lettres et répare le royaume en changeant les lettres des mots : جَمَل devient جَبَل, et le chameau devient une montagne.

## Contenu

- `public/index.html` : le jeu complet (7 mondes, carte, Grand Livre, discussion avec les gardiens, espace parent). Il fonctionne aussi hors ligne, sans les fonctions IA.
- `public/extras.js` : les trois langues d'aide (arabe seul, français, anglais), la phonétique sous les mots arabes et la lecture à voix haute avec le micro.
- `api/` : fonctions Vercel pour l'IA.
  - `chat.js` : Loumi, Naktouch, Naghma et Hakim répondent à l'enfant en arabe vocalisé, avec la traduction.
  - `story.js` : Hakim écrit une nouvelle histoire courte avec trois questions de compréhension.
  - `tts.js` : voix arabe naturelle, mise en cache dans Vercel Blob.
  - `coach.js` : conseil pour le parent à partir des étoiles et des confusions.
- `lib/ai.js` : modèles, règles de sécurité pour enfants, limite de débit.
- `scripts/ingest-art.mjs` : au build, récupère les illustrations depuis Vercel Blob et les place dans `public/art/`.
- `tests/play.mjs` : parcours complet du jeu avec Playwright (`npm test`).
- `docs/cahier_des_charges.md` : le concept complet.

## Fonctionnement de l'IA

Les appels passent par Vercel AI Gateway. Sur Vercel, l'authentification est automatique. Aucune information personnelle n'est envoyée : le prénom de l'enfant reste dans le navigateur. Si l'IA ne répond pas, le jeu utilise ses histoires intégrées et la voix du navigateur.

Le jeu s'adapte aussi sans IA : les lettres et les mots ratés reviennent plus souvent dans les parties suivantes.

## Lancer en local

```
npm install
npx vercel dev
```

## Inspiration

Le principe de manipulation des lettres s'inspire des aventures d'Abou Al-Hourouf (émission Al-Manahil). Les personnages, les décors et l'identité graphique de HOUROUFI sont originaux.
