/* =========================================================
   HOUROUFI extras, loaded after the main script:
   1. help language (Arabic only, French, English)
   2. phonetics under Arabic text
   3. reading aloud with the microphone
   ========================================================= */

/* ---------- 1. English help text ----------
   The game is written with French help text. In English mode every text node
   is looked up here; anything not found stays as it is. */
const EN = {
  // title, avatar, map
  'Chaque lettre est un pouvoir, chaque mot est une aventure.': 'Every letter is a power, every word is an adventure.',
  'Jouer': 'Play', 'Espace parent': 'Parents’ area', 'Phonétique : oui': 'Phonetics: on', 'Phonétique : non': 'Phonetics: off',
  'Crée ton gardien des lettres': 'Create your guardian of letters', 'couleur de la cape': 'cape colour', 'ta lettre emblème': 'your emblem letter',
  'C\'est parti !': 'Let’s go!', 'Parle avec les gardiens': 'Talk with the guardians', 'Je lis à voix haute': 'I read aloud',
  'Choisis une région à réparer.': 'Choose a region to repair.', 'Tu as réparé tout le royaume !': 'You repaired the whole kingdom!',
  'Retour à la carte': 'Back to the map', 'Le Grand Livre des mots': 'The Great Book of Words', 'Page perdue': 'Lost page',
  'Naktouch dit : « Pardon ! On devient amis ? »': 'Naktouch says: “Sorry! Shall we be friends?”',
  'Répare chaque région pour retrouver les pages perdues.': 'Repair each region to find the lost pages.',
  // worlds
  'Le village des lettres': 'The village of letters', 'La ville des points': 'The city of dots', 'L’île des voyelles': 'The island of vowels',
  'La forêt des mots': 'The forest of words', 'Le désert des transformations': 'The desert of transformations',
  'La cité des phrases': 'The city of sentences', 'Le palais des histoires': 'The palace of stories',
  // instructions and hints
  'Par quelle lettre commence ce mot ?': 'Which letter does this word start with?',
  'Naktouch a volé les points ! Quelle lettre manque ?': 'Naktouch stole the dots! Which letter is missing?',
  'Compte bien les points : au-dessus ou en dessous ?': 'Count the dots carefully: above or below?',
  'Écoute et choisis le bon son': 'Listen and choose the right sound', 'Voyelle longue : un son qui dure !': 'Long vowel: a sound that lasts!',
  'prolonge « a », ي prolonge « i », و prolonge « ou ».': 'makes “a” longer, ي makes “i” longer, و makes “u” longer.',
  'Assemble le mot, lettre après lettre': 'Build the word, letter by letter',
  'Commence par la droite : en arabe, on lit de droite à gauche.': 'Start from the right: Arabic is read from right to left.',
  'Change la lettre pour transformer le mot !': 'Change the letter to transform the word!',
  'Lis la phrase et fais l’action !': 'Read the sentence and do the action!',
  'Lis le dernier mot : c’est l’objet à toucher.': 'Read the last word: it is the thing to tap.',
  'Relis l’histoire, la réponse s’y trouve.': 'Read the story again, the answer is in it.',
  'Hakim écrit une nouvelle histoire…': 'Hakim is writing a new story…', 'histoire nouvelle': 'new story',
  'Continuer': 'Next', 'Terminer': 'Finish',
  'Le Grand Livre est reconstruit, et Naktouch devient ton ami !': 'The Great Book is rebuilt, and Naktouch becomes your friend!',
  'Une nouvelle page du Grand Livre est restaurée.': 'A new page of the Great Book is restored.',
  'Tu peux rejouer pour gagner plus d’étoiles.': 'You can play again to win more stars.',
  'un petit trait au-dessus': 'a small stroke above', 'un petit trait en dessous': 'a small stroke below',
  'une petite boucle au-dessus': 'a small loop above', 'un petit rond au-dessus': 'a small circle above',
  // words
  'lapin': 'rabbit', 'canard': 'duck', 'pomme': 'apple', 'renard': 'fox', 'chameau': 'camel', 'cheval': 'horse', 'mouton': 'sheep',
  'ours': 'bear', 'loup': 'wolf', 'plume': 'feather', 'girafe': 'giraffe', 'poisson': 'fish', 'soleil': 'sun', 'faucon': 'falcon',
  'grenouille': 'frog', 'avion': 'plane', 'enveloppe': 'envelope', 'raisin': 'grapes', 'nuage': 'cloud', 'éléphant': 'elephant',
  'chat': 'cat', 'livre': 'book', 'citron': 'lemon', 'banane': 'banana', 'abeille': 'bee', 'téléphone': 'phone', 'rose': 'rose',
  'main': 'hand', 'porte': 'door', 'stylo': 'pen', 'maison': 'house',
  'Chameau → Montagne': 'Camel → Mountain', 'Stylo → Drapeau': 'Pen → Flag', 'Maison → Feu': 'House → Fire',
  'Baleine → Baies': 'Whale → Berries', 'Palmiers → Abeilles': 'Palm trees → Bees', 'Porte → Croc': 'Door → Fang',
  'Cloche → Cheval': 'Bell → Horse', 'Train → Aéroport': 'Train → Airport',
  'Montagne': 'Mountain', 'Drapeau': 'Flag', 'Feu': 'Fire', 'Baies': 'Berries', 'Abeilles': 'Bees', 'Croc': 'Fang', 'Cheval': 'Horse', 'Aéroport': 'Airport',
  'Ouvre la porte.': 'Open the door.', 'Mange la pomme.': 'Eat the apple.', 'Bois le lait.': 'Drink the milk.', 'Lis le livre.': 'Read the book.',
  'Monte sur le vélo.': 'Ride the bike.', 'Nourris le chat.': 'Feed the cat.', 'Mets la casquette.': 'Put on the cap.', 'Joue avec le ballon.': 'Play with the ball.',
  'Sami est allé au jardin. Il a vu un petit chat. Sami a donné du lait au chat.': 'Sami went to the garden. He saw a little cat. Sami gave the cat some milk.',
  'Où est allé Sami ?': 'Where did Sami go?', 'Qu’a vu Sami ?': 'What did Sami see?', 'Qu’a-t-il donné au chat ?': 'What did he give the cat?',
  'Le matin, Naktouch a pris les points de la porte. La porte est devenue un croc ! Loumi a remis le point, et Naktouch a ri.': 'In the morning, Naktouch took the dots from the door. The door became a fang! Loumi put the dot back, and Naktouch laughed.',
  'Qui a pris les points ?': 'Who took the dots?', 'Qu’est devenue la porte ?': 'What did the door become?', 'Qu’a fait Naktouch à la fin ?': 'What did Naktouch do in the end?',
  // chat
  'IA': 'AI', 'Bonjour ! Je suis Loumi, le gardien des lettres.': 'Hello! I am Loumi, the guardian of letters.',
  'Hi hi ! Je suis Naktouch. J’adore les points !': 'Hee hee! I am Naktouch. I love dots!',
  'Bienvenue ! Je suis Naghma. Entends-tu le son ?': 'Welcome! I am Naghma. Can you hear the sound?',
  'Bienvenue mon ami ! Je suis Hakim, le livre des histoires.': 'Welcome, my friend! I am Hakim, the book of stories.',
  'Comment tu t’appelles ?': 'What is your name?', 'Apprends-moi un mot': 'Teach me a word', 'Raconte-moi une histoire': 'Tell me a story',
  'C’est quoi la lettre bāʾ ?': 'What is the letter bāʾ?', 'Pourquoi prends-tu les points ?': 'Why do you take the dots?',
  'Je suis là ! Lisons un mot : lune.': 'I am here! Let’s read a word: moon.', 'Bravo ! La lettre bāʾ est dans le mot porte.': 'Well done! The letter bāʾ is in the word door.',
  'Connais-tu le mot soleil ?': 'Do you know the word sun?',
  // parent area
  'Pour entrer, combien font': 'To enter, what is', 'Entrer': 'Enter', 'Progression': 'Progress', 'À revoir': 'To review',
  'Conseil personnalisé': 'Personal advice', 'Demander un conseil': 'Ask for advice', 'Réglages': 'Settings',
  'Un conseil rédigé à partir des résultats ci-dessus. Seuls les scores sont envoyés, jamais le prénom.': 'Advice written from the results above. Only the scores are sent, never the first name.',
  'Effacer la progression': 'Erase progress', 'Confirmer l’effacement': 'Confirm erasing', 'Progression effacée.': 'Progress erased.',
  'Voix IA : activée': 'AI voice: on', 'Voix IA : désactivée': 'AI voice: off', 'Micro : activé': 'Microphone: on', 'Micro : désactivé': 'Microphone: off',
  'Ce n’est pas la bonne réponse.': 'That is not the right answer.',
  'Rien à signaler pour le moment. Les éléments ratés reviennent automatiquement plus souvent dans le jeu.': 'Nothing to report for now. Missed items automatically come back more often in the game.',
  'Le conseil n’est pas disponible pour le moment. Réessayez plus tard.': 'Advice is not available right now. Please try again later.',
  'Le micro utilise la reconnaissance vocale de votre navigateur. Houroufi n’enregistre rien.': 'The microphone uses your browser’s speech recognition. Houroufi records nothing.',
  'Lecture à voix haute': 'Reading aloud', 'lus': 'read',
  // voice
  'La lecture à voix haute n’est pas disponible sur cet appareil.': 'Reading aloud is not available on this device.',
  'Aucune voix arabe trouvée : installe une voix arabe dans les réglages de l’appareil pour entendre les mots.': 'No Arabic voice found: install an Arabic voice in the device settings to hear the words.',
  'Écoute, puis lis à voix haute.': 'Listen, then read aloud.', 'Écouter': 'Listen', 'Lire': 'Read', 'Suivant': 'Next',
  'Je t’écoute…': 'I am listening…', 'Bravo, bien lu !': 'Well done, well read!', 'Presque ! Écoute encore et réessaie.': 'Almost! Listen again and try once more.',
  'J’ai entendu :': 'I heard:', 'Je n’ai rien entendu. Réessaie plus près du micro.': 'I heard nothing. Try again closer to the microphone.',
  'Autorise le micro pour que je puisse t’écouter.': 'Allow the microphone so I can listen to you.',
  'Le micro n’est pas disponible ici. Lis à voix haute, puis dis si tu as réussi.': 'The microphone is not available here. Read aloud, then say if you did it.',
  'J’ai bien lu': 'I read it well', 'Encore une fois': 'Once more', 'Lis ce mot à voix haute': 'Read this word aloud'
};
const EN_RULES = [
  [/^C’est la lettre « (.+) »\.$/, (m) => `This is the letter “${m[1]}”.`],
  [/^Quelle lettre transforme (.+) en (.+) \?$/, (m) => `Which letter turns ${m[1]} into ${m[2]}?`],
  [/^(fatḥa|kasra|ḍamma|sukūn) : (.+)\.$/, (m) => `${m[1]}: ${EN[m[2]] || m[2]}.`],
  [/^Bravo ! Région réparée : (.+)\.$/, (m) => `Well done! Region repaired: ${EN[m[1]] || m[1]}.`],
  [/^Termine d’abord la région (\d) pour ouvrir ce chemin\.$/, (m) => `Finish region ${m[1]} first to open this path.`],
  [/^(\d)\. (.+)$/, (m) => EN[m[2]] ? `${m[1]}. ${EN[m[2]]}` : null],
  [/^(\d+) \/ (\d+) lus$/, (m) => `${m[1]} / ${m[2]} read`],
  [/^(.*)\(sans voyelle · sukūn\)(.*)$/, (m) => `${m[1]}(no vowel · sukūn)${m[2]}`]
];
function trText(s) {
  const m = s.match(/^([^A-Za-zÀ-ÖØ-öø-ÿ]*)([\s\S]*?)(\s*)$/);
  const core = m[2];
  if (!core) return s;
  let e = EN[core];
  if (e == null) for (const [re, fn] of EN_RULES) { const k = core.match(re); if (k) { e = fn(k); if (e != null) break; } }
  return e == null ? s : m[1] + e + m[3];
}
/* What a French string becomes in the current help language. */
const T = fr => S.lang === 'en' ? trText(fr) : fr;

const seen = new WeakMap();
function locNode(n) {
  const v = n.nodeValue, o = seen.get(n);
  if (S.lang !== 'en') { if (o && v === o.en) n.nodeValue = o.fr; return; }
  if (o && v === o.en) return;
  if (!/[A-Za-zÀ-ÿ]/.test(v)) return;
  const e = trText(v);
  if (e !== v) { seen.set(n, { fr: v, en: e }); n.nodeValue = e; }
}
function locAll(root = document.body) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) { const p = n.parentElement; if (p && !/^(SCRIPT|STYLE)$/.test(p.tagName) && !p.closest('.ph')) locNode(n); }
}

function applyLang() {
  document.body.classList.toggle('nofr', S.lang === 'ar');
  document.querySelectorAll('#langSeg button').forEach(b => b.classList.toggle('sel', b.dataset.l === S.lang));
  $('#phonState').textContent = 'Phonétique : ' + (S.phon ? 'oui' : 'non');
  $('#avName').placeholder = 'اِسْمُكَ' + (S.lang === 'en' ? ' · your first name' : S.lang === 'fr' ? ' · ton prénom' : '');
  $('#chatText').placeholder = 'اُكْتُبْ هُنَا' + (S.lang === 'en' ? ' · write here' : S.lang === 'fr' ? ' · écris ici' : '');
  locAll(); decorate();
}
document.querySelectorAll('#langSeg button').forEach(b => b.onclick = () => { S.lang = b.dataset.l; save(); tone([700], .08); applyLang(); });
$('#phonToggle').onclick = () => { S.phon = !S.phon; save(); tone([700], .08); applyLang(); };

/* ---------- 2. phonetics ----------
   The Arabic in the game is fully vocalised, so it can be spelled out in Latin
   letters by rule. French help uses "ou" and "ch", the other modes "u" and "sh". */
const HARAKAT = 'ًٌٍَُِّْٰ';
const SUN = 'تثدذرزسشصضطظلن';
function translitWord(word) {
  const fr = S.lang === 'fr', ou = fr ? 'ou' : 'u', OU = fr ? 'oū' : 'ū';
  const C = { 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'ḥ', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': fr ? 'ch' : 'sh',
    'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': 'ʿ', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y' };
  const u = [];
  for (const ch of word) { if (HARAKAT.includes(ch) && u.length) u[u.length - 1].m += ch; else u.push({ b: ch, m: '' }); }
  const isLetter = x => x && /[ء-ي]/.test(x.b);
  let out = '', i = 0;
  // definite article, alone or after a one-letter prefix (wa-, bi-, fa-, ka-),
  // with the "sun letters" that swallow the l
  const bare = x => x && x.b === 'ا' && x.m === '';
  const pre = u.length > 3 && 'وفبك'.includes(u[0].b) && (u[0].m === 'َ' || u[0].m === 'ِ') && bare(u[1]) ? 1 : 0;
  const A = u[pre], Lm = u[pre + 1], X = u[pre + 2];
  if (A && A.b === 'ا' && (A.m === '' || (!pre && A.m === 'َ')) && Lm && Lm.b === 'ل' && (Lm.m === '' || Lm.m === 'ْ') && isLetter(X)) {
    const sun = Lm.m === '' && X.m.includes('ّ') && SUN.includes(X.b);
    out = (pre ? C[u[0].b] + (u[0].m === 'َ' ? 'a' : 'i') : 'a') + (sun ? C[X.b] : 'l') + '-';
    if (sun) u[pre + 2] = { b: X.b, m: X.m.replace('ّ', '') };
    i = pre + 2;
  }
  for (; i < u.length; i++) {
    const { b, m } = u[i], nx = u[i + 1];
    if (!/[ء-يٱ]/.test(b) || b === 'ـ') { out += b === '؟' ? '?' : b === '،' ? ',' : b === 'ـ' ? '' : b; continue; }
    let c;
    if (b === 'ا' || b === 'ٱ') { if (m === '') { if (i === 0) out += 'i'; continue; } c = ''; }
    else if (b === 'آ') { out += (i > 0 ? '’' : '') + 'ā'; continue; }
    else if ('أإؤئء'.includes(b)) c = i === 0 ? '' : '’';
    else if (b === 'ى') continue;
    else if (b === 'ة') c = /[ًٌٍَُِ]/.test(m) ? 't' : '';
    else c = C[b] || '';
    if (m.includes('ّ')) c += c;
    out += c;
    let v = '';
    if (m.includes('ً')) v = 'an'; else if (m.includes('ٌ')) v = ou + 'n'; else if (m.includes('ٍ')) v = 'in';
    else if (m.includes('َ')) v = 'a'; else if (m.includes('ِ')) v = 'i'; else if (m.includes('ُ')) v = ou;
    if (m.includes('ٰ')) v = 'ā';
    else if (v === 'a' && bare(nx) && u[i + 2] && u[i + 2].m.includes('ْ')) { v = 'a-'; i++; } // linking alif: wa-ktub
    else if (v === 'a' && nx && ((nx.b === 'ا' && nx.m === '') || nx.b === 'ى')) { v = 'ā'; i++; }
    else if (v === 'i' && nx && nx.b === 'ي' && nx.m === '') { v = 'ī'; i++; }
    else if (v === ou && nx && nx.b === 'و' && nx.m === '') { v = OU; i++; }
    else if (v === 'an' && nx && (nx.b === 'ا' || nx.b === 'ى') && nx.m === '') i++;
    out += v;
  }
  return out;
}
const translit = text => String(text).trim().split(/\s+/).map(translitWord).join(' ');

/* Adds or refreshes the small Latin line under the Arabic shown on screen. */
const PH_TARGETS = '#stage .word, #stage .sentence, #stage .story, #bubble, .msg:not(.me), #studioWord';
let decoT = 0;
function decorate() {
  document.querySelectorAll(PH_TARGETS).forEach(el => {
    let ph = el.querySelector(':scope > .ph');
    let text = '';
    if (S.phon && !el.classList.contains('built') && !el.querySelector('.slot')) {
      const c = el.cloneNode(true);
      c.querySelectorAll('.fr,.ph,button,.ai-tag,.sparkle,.dots').forEach(x => x.remove());
      text = c.textContent.trim();
      if (!/[ء-ي]/.test(text)) text = '';
    }
    if (!text) { if (ph) ph.remove(); return; }
    const p = translit(text);
    if (!ph) { ph = document.createElement('span'); ph.className = 'ph'; const fr = el.querySelector(':scope > .fr'); if (fr) el.insertBefore(ph, fr); else el.appendChild(ph); }
    if (ph.textContent !== p) ph.textContent = p;
  });
}
new MutationObserver(ms => {
  for (const m of ms) {
    if (m.target.nodeType === 1 && m.target.closest && m.target.closest('.ph')) continue;
    if (m.type === 'characterData') locNode(m.target);
    else m.addedNodes.forEach(a => { if (a.nodeType === 3) locNode(a); else if (a.nodeType === 1 && !a.classList.contains('ph')) locAll(a); });
  }
  clearTimeout(decoT); decoT = setTimeout(decorate, 30);
}).observe(document.body, { subtree: true, childList: true, characterData: true });

/* ---------- 3. reading aloud ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const micOn = () => !!SR && S.mic !== false;
const normAr = s => String(s).replace(/[ً-ْٰـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^ء-ي\s]/g, '').replace(/\s+/g, ' ').trim();
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
const sim = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);
const noAl = w => w.replace(/^ال/, '');
/* Lenient on purpose: a young reader who gets most of the sounds right is right. */
function heardOk(target, alts) {
  const t = normAr(target), tw = t.split(' ');
  return alts.some(a => {
    const h = normAr(a); if (!h) return false;
    if (sim(t.replace(/ /g, ''), h.replace(/ /g, '')) >= .6) return true;
    const hw = h.split(' ');
    return tw.filter(w => hw.some(x => sim(noAl(w), noAl(x)) >= .7)).length / tw.length >= .6;
  });
}
let rec = null;
function listen(target, btn, done) {
  try { if (player) { player.pause(); player = null; } speechSynthesis.cancel(); } catch (e) {}
  if (rec) { try { rec.abort(); } catch (e) {} }
  const r = rec = new SR(); let finished = false;
  const end = (ok, heard, err) => { if (finished) return; finished = true; clearTimeout(timer); btn.classList.remove('rec'); rec = null; done(ok, heard, err); };
  r.lang = 'ar-SA'; r.maxAlternatives = 5; r.interimResults = false;
  r.onresult = e => { const alts = [...e.results[0]].map(a => a.transcript); end(heardOk(target, alts), alts[0]); };
  r.onerror = e => end(false, '', e.error || 'error');
  r.onend = () => end(false, '', 'silence');
  const timer = setTimeout(() => { try { r.stop(); } catch (e) {} }, 8000);
  btn.classList.add('rec');
  try { r.start(); } catch (e) { end(false, '', 'error'); }
}
function verdict(ok, heard, err) {
  if (ok) return '🎤 ' + T('Bravo, bien lu !');
  if (err === 'not-allowed' || err === 'service-not-allowed') return '🎤 ' + T('Autorise le micro pour que je puisse t’écouter.');
  if (!heard) return '🎤 ' + T('Je n’ai rien entendu. Réessaie plus près du micro.');
  return '🎤 ' + T('Presque ! Écoute encore et réessaie.');
}
function goodRead(text) {
  S.voice = (S.voice || 0) + 1; S.read = S.read || {}; S.read[text] = (S.read[text] || 0) + 1; save();
  sfxMagic();
}

/* In a level: after a right answer, the child may read the word to Loumi. */
const readable = ch => { const t = ch.read || (ch.transform && ch.transform.neu) || ch.afterSpeak || ''; const n = normAr(t).replace(/ /g, '').length; return n >= 3 && n <= 30 ? t : ''; };
window.readAloudButton = ch => {
  const text = readable(ch); if (!text || !micOn()) return null;
  const b = document.createElement('button'); b.className = 'icon-btn mic'; b.textContent = '🎤'; b.setAttribute('aria-label', T('Lis ce mot à voix haute'));
  b.onclick = () => listen(text, b, (ok, heard, err) => { $('#hint').textContent = verdict(ok, heard, err); if (ok) { goodRead(text); burst(); b.disabled = true; b.classList.add('done'); } else sfxBad(); });
  return b;
};

/* The reading studio: one word or sentence at a time, easiest and unread first. */
function studioPool() {
  const items = LETTERS.map(x => ({ ar: x[2], emo: x[3], fr: x[4] }));
  if (S.stars[2] > 0) BUILD_WORDS.forEach(x => items.push({ ar: x[0], emo: x[1], fr: x[2] }));
  if (S.stars[3] > 0) TRANSFORMS.forEach(x => items.push({ ar: x[3], emo: x[5], fr: x[6].split('→')[1].trim() }));
  if (S.stars[4] > 0) SENTENCES.forEach(x => items.push({ ar: x[0], emo: x[1], fr: x[2] }));
  const uniq = []; items.forEach(it => { if (!uniq.some(u => u.ar === it.ar)) uniq.push(it); });
  return uniq;
}
let studio = { item: null };
function nextStudio() {
  const pool = studioPool(), read = S.read || {};
  const fresh = pool.filter(it => !read[it.ar] && it !== studio.item);
  studio.item = fresh.length ? fresh[Math.floor(Math.random() * Math.min(4, fresh.length))] : rand(pool.filter(it => it !== studio.item));
  drawStudio();
}
function drawStudio() {
  const it = studio.item, pool = studioPool(), n = pool.filter(x => (S.read || {})[x.ar]).length;
  $('#studioChar').innerHTML = naghma(90);
  $('#studioCount').textContent = `${n} / ${pool.length} lus`;
  $('#studioStars').textContent = '🎤 ' + (S.voice || 0);
  $('#studioEmo').textContent = it.emo;
  $('#studioWord').innerHTML = it.ar;
  $('#studioWord').classList.toggle('long', it.ar.length > 12);
  $('#studioFr').textContent = it.fr;
  $('#studioMsg').textContent = micOn() ? 'Écoute, puis lis à voix haute.' : 'Le micro n’est pas disponible ici. Lis à voix haute, puis dis si tu as réussi.';
  $('#studioMic').style.display = micOn() ? '' : 'none';
  $('#studioSelf').style.display = micOn() ? 'none' : '';
  decorate();
}
function studioWin() { goodRead(studio.item.ar); const st = $('#studioCard'); st.classList.remove('morph'); void st.offsetWidth; st.classList.add('morph'); drawStudio(); $('#studioMsg').textContent = 'Bravo, bien lu !'; }
window.renderStudio = () => { if (!studio.item) nextStudio(); else drawStudio(); };
$('#studioHear').onclick = () => speak(studio.item.ar);
$('#studioNext').onclick = () => { tone([600], .08); nextStudio(); };
$('#studioMic').onclick = () => {
  $('#studioMsg').textContent = 'Je t’écoute…';
  listen(studio.item.ar, $('#studioMic'), (ok, heard, err) => {
    if (ok) return studioWin();
    sfxBad(); $('#studioMsg').textContent = verdict(false, heard, err).replace('🎤 ', '') + (heard ? ' ' + T('J’ai entendu :') + ' ' + heard : '');
  });
};
$('#studioOk').onclick = studioWin;
$('#studioAgain').onclick = () => speak(studio.item.ar);
$('#openStudio').onclick = () => show('studio');
$('#pMic').onclick = () => { S.mic = S.mic === false; save(); drawMic(); };
function drawMic() { $('#pMic').textContent = 'Micro : ' + (S.mic === false ? 'désactivé' : 'activé'); $('#pMic').style.display = SR ? '' : 'none'; }

drawMic(); applyLang();
