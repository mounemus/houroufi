// Full play-through of the game without the AI endpoints (offline fallbacks).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { fileURLToPath } from 'node:url';

const url = 'file://' + fileURLToPath(new URL('../public/index.html', import.meta.url));
const shots = process.env.SHOTS;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 420, height: 860 } });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
await p.goto(url);
const shot = async n => { if (shots) await p.screenshot({ path: `${shots}/${n}.png` }); };

await p.waitForTimeout(300); await shot('title');
await p.click('#play'); await p.fill('#avName', 'Test'); await p.click('#avOk');
await p.waitForTimeout(300); await shot('map');

for (let w = 0; w < 7; w++) {
  await p.click(`.region[data-w="${w}"]`);
  await p.waitForFunction(() => typeof L !== 'undefined' && L.list && L.list.length);
  let k = 0;
  while (await p.isVisible('#level')) {
    const ch = await p.evaluate(() => L.list[L.k]);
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
        await p.waitForTimeout(400);
      }
      await p.click(`#choices .choice:nth-child(${idx + 1})`);
    }
    await p.waitForTimeout(1100);
    if (k === 0) await shot('w' + w);
    await p.click('#nextRow button'); k++;
  }
  await p.click('#result [data-go="map"]');
}

const stars = await p.evaluate(() => S.stars);
const miss = await p.evaluate(() => Object.keys(S.miss).length);

await p.click('#openChat'); await p.click('.chip'); await p.waitForTimeout(400); await shot('chat');
const msgs = await p.locator('.msg').count();

await p.evaluate(() => show('title'));
await p.click('#openParent');
const g = (await p.textContent('#gateQ')).split('+').map(Number);
await p.fill('#gateA', String(g[0] + g[1])); await p.click('#gateOk');
await p.waitForTimeout(200); await shot('parent');
const bars = await p.locator('#pBars .b').count();
await b.close();

console.log(JSON.stringify({ stars, miss, msgs, bars, errs }));
if (errs.length || stars.some(s => s < 1) || msgs < 3 || bars !== 7 || miss < 1) {
  console.error('FAIL'); process.exit(1);
}
console.log('PASS');
