// Full play-through of the game without the AI endpoints (offline fallbacks).
// Plays in English with phonetics on, with a fake microphone, and checks that
// no French help text is left untranslated.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');

const url = 'file://' + fileURLToPath(new URL('../public/index.html', import.meta.url));
const shots = process.env.SHOTS;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 420, height: 860 } });
const errs = [];
const fail = m => errs.push(m);
p.on('pageerror', e => errs.push(e.message));
await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
// A fake speech recogniser that "hears" whatever window.__say holds.
await p.addInitScript(() => {
  window.SpeechRecognition = class {
    start() { setTimeout(() => { const t = window.__say; if (t) this.onresult({ results: [[{ transcript: t }]] }); this.onend(); }, 30); }
    stop() {} abort() {}
  };
});
await p.goto(url);
const shot = async n => { if (shots) await p.screenshot({ path: `${shots}/${n}.png` }); };
const frenchLeft = () => p.evaluate(() => {
  const out = [], w = document.createTreeWalker(document.querySelector('.screen.on'), NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) {
    const v = n.nodeValue.trim(), el = n.parentElement;
    if (!v || v.startsWith('«') || el.closest('.ph, #langSeg') || !el.offsetParent) continue;
    if (/[éèêàùçôî]|\b(le|la|les|un|une|des|est|et|ton|ta|tu|je)\b/i.test(v)) out.push(v);
  }
  return out;
});
const checkEnglish = async where => { const left = await frenchLeft(); if (left.length) fail(`French left on ${where}: ${JSON.stringify(left)}`); };

// 1. phonetics rules
const tl = await p.evaluate(() => {
  const go = (lang, list) => { S.lang = lang; return list.map(translit); };
  return { fr: go('fr', ['جَمَل', 'الشَّمْسُ', 'كِتَاب', 'قِطًّا', 'اِفْتَحِ الْبَابَ', 'تُفَّاحَة', 'لَيْمُون']), en: go('en', ['شَمْس', 'حُوت', 'اِلْعَبْ بِالْكُرَةِ', 'وَافْعَلْ', 'وَالنَّجْمَةُ']) };
});
const want = { fr: ['jamal', 'ach-chamsou', 'kitāb', 'qiṭṭan', 'iftaḥi al-bāba', 'touffāḥa', 'laymoūn'], en: ['shams', 'ḥūt', 'ilʿab bil-kurati', 'wa-fʿal', 'wan-najmatu'] };
if (JSON.stringify(tl) !== JSON.stringify(want)) fail('translit: ' + JSON.stringify(tl));

// 2. English + phonetics from the title screen
await p.click('#langSeg [data-l="en"]'); await p.click('#phonToggle');
await p.waitForTimeout(200); await shot('title'); await checkEnglish('title');
if ((await p.textContent('#play small')) !== 'Play') fail('title not in English');
await p.click('#play'); await checkEnglish('avatar');
await p.fill('#avName', 'Test'); await p.click('#avOk');
await p.waitForTimeout(300); await shot('map'); await checkEnglish('map');

let micSeen = 0;
for (let w = 0; w < 7; w++) {
  await p.click(`.region[data-w="${w}"]`);
  await p.waitForFunction(() => typeof L !== 'undefined' && L.list && L.list.length);
  let k = 0;
  while (await p.isVisible('#level')) {
    const ch = await p.evaluate(() => L.list[L.k]);
    await p.waitForTimeout(80);
    if (k === 0) { await checkEnglish('world ' + (w + 1)); if (!(await p.locator('#bubble .ph').count())) fail('no phonetics in world ' + (w + 1)); }
    if (w === 1 && (await p.locator('#stage .word .ph').count())) fail('phonetics gives away the missing letter');
    if (ch.build) {
      for (const letter of ch.build.letters) {
        for (const t of await p.$$('.tile:not(.used)')) {
          if ((await t.textContent()) === letter) { await t.click(); break; }
        }
      }
    } else {
      const idx = ch.choices.findIndex(c => c.ok);
      if (idx < 0) throw new Error(`no correct choice in world ${w} item ${k}`);
      if (k === 0) {
        const wrong = ch.choices.findIndex(c => !c.ok);
        await p.click(`#choices .choice:nth-child(${wrong + 1})`);
        await p.waitForTimeout(300); await checkEnglish('hint of world ' + (w + 1));
      }
      await p.click(`#choices .choice:nth-child(${idx + 1})`);
    }
    await p.waitForTimeout(1000);
    if (k === 0) await shot('w' + w);
    if (k === 1 && (await p.locator('#nextRow .mic').count())) {
      micSeen++;
      await p.evaluate(() => { const c = L.list[L.k]; window.__say = c.read || (c.transform && c.transform.neu) || c.afterSpeak; });
      await p.click('#nextRow .mic'); await p.waitForSelector('#nextRow .mic.done', { timeout: 3000 }).catch(() => {});
      if (!(await p.locator('#nextRow .mic.done').count())) fail('reading aloud not accepted in world ' + (w + 1));
    }
    await p.click('#nextRow .big-btn'); k++;
  }
  await checkEnglish('result ' + (w + 1));
  await p.click('#result [data-go="map"]');
}
if (micSeen < 4) fail('microphone button shown in only ' + micSeen + ' worlds');

const stars = await p.evaluate(() => S.stars);
const miss = await p.evaluate(() => Object.keys(S.miss).length);

// 3. reading studio: a wrong reading, then a right one
await p.click('#openStudio'); await p.waitForTimeout(150); await checkEnglish('studio');
const before = await p.evaluate(() => S.voice);
await p.evaluate(() => { window.__say = 'مرحبا'; }); await p.click('#studioMic'); await p.waitForTimeout(500);
if ((await p.evaluate(() => S.voice)) !== before) fail('a wrong reading was accepted');
await checkEnglish('studio after a miss');
await p.evaluate(() => { window.__say = $('#studioWord').firstChild.textContent.replace(/[ً-ْ]/g, ''); });
await p.click('#studioMic'); await p.waitForTimeout(500); await shot('studio');
if ((await p.evaluate(() => S.voice)) !== before + 1) fail('a right reading was refused');
await p.click('#studioNext'); await p.click('#studio [data-go="map"]');

// 4. chat, book and parent area
await p.click('#openBook'); await checkEnglish('book'); await p.click('#book [data-go="map"]');
await p.click('#openChat'); await p.click('.chip'); await p.waitForTimeout(400); await shot('chat'); await checkEnglish('chat');
const msgs = await p.locator('.msg').count();
if (!(await p.locator('.msg .ph').count())) fail('no phonetics in chat');
await p.evaluate(() => show('title'));
await p.click('#openParent');
const g = (await p.textContent('#gateQ')).split('+').map(Number);
await p.fill('#gateA', String(g[0] + g[1])); await p.click('#gateOk');
await p.waitForTimeout(200); await shot('parent'); await checkEnglish('parent');
const bars = await p.locator('#pBars .b').count();

// 5. back to French and to Arabic only
await p.evaluate(() => show('title')); await p.click('#langSeg [data-l="fr"]');
if ((await p.textContent('#play small')) !== 'Jouer') fail('French not restored');
await p.click('#langSeg [data-l="ar"]');
if (await p.isVisible('#play small')) fail('help text still visible in Arabic-only mode');
await b.close();

console.log(JSON.stringify({ stars, miss, msgs, bars, micSeen, errs }, null, 1));
if (errs.length || stars.some(s => s < 1) || msgs < 3 || bars !== 7 || miss < 1) { console.error('FAIL'); process.exit(1); }
console.log('PASS');
