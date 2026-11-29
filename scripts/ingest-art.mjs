// Runs at build time. Copies the game artwork into public/art/.
// Vercel Blob is the durable store: the first build downloads the freshly
// generated images (ART_SOURCES, short-lived links), shrinks them and saves
// them to Blob. Every later build just reads them back from Blob.
// This script never fails the build: without artwork the game falls back to
// its built-in drawings.
import fs from 'node:fs/promises';

const OUT = 'public/art';
const CHARS = ['loumi', 'nak', 'nag', 'hak'];
const SCENES = ['map', 'w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7'];
const BASE = 'https://elevenlabsusercontent.com/database/workspace/6d8e9718b7194bc29ec4ce2e07355794/content_generation/';

// ART_PICK="loumi=2,map=1" chooses which generated variant is used.
const pick = Object.fromEntries((process.env.ART_PICK || '').split(',').filter(Boolean).map(s => s.split('=')));
const sources = {};
for (const line of (process.env.ART_SOURCES || '').split(/[\n;]+/)) {
  const [name, path, sig, exp] = line.trim().split(/\s+/);
  if (name && path && sig) sources[name] = `${BASE}${path}/content.png?Expires=${exp || process.env.ART_EXPIRES}&KeyName=assets-cdn-key-1&Signature=${sig}`;
}

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) { console.log('[art] no Blob store connected, skipping'); return; }
  const { list, put } = await import('@vercel/blob');
  const sharp = (await import('sharp')).default;

  const existing = new Map();
  let cursor;
  do {
    const page = await list({ prefix: 'art/', cursor, token });
    for (const b of page.blobs) existing.set(b.pathname, b.url);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const shrink = async (buf, isChar) => isChar
    ? sharp(buf).trim({ threshold: 8 }).resize({ height: 900, withoutEnlargement: true }).webp({ quality: 90, alphaQuality: 95 }).toBuffer()
    : sharp(buf).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();

  // 1. Save any new source image to Blob.
  for (const [name, url] of Object.entries(sources)) {
    const key = `art/${name}.webp`;
    if (existing.has(key) && !process.env.ART_FORCE) continue;
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const out = await shrink(Buffer.from(await r.arrayBuffer()), CHARS.some(c => name.startsWith(c)));
      const b = await put(key, out, { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'image/webp', token });
      existing.set(key, b.url);
      console.log('[art] stored', key, out.length);
    } catch (e) { console.log('[art] could not store', name, String(e.message || e)); }
  }

  // 2. Copy the chosen variant of each asset into the site.
  const local = {};
  for (const name of [...CHARS, ...SCENES]) {
    const candidates = name.startsWith('w') ? [name] : [`${name}_${pick[name] ?? 0}`, `${name}_0`];
    const key = candidates.map(c => `art/${c}.webp`).find(k => existing.has(k));
    if (!key) { console.log('[art] missing', name); continue; }
    try {
      const buf = Buffer.from(await (await fetch(existing.get(key))).arrayBuffer());
      await fs.writeFile(`${OUT}/${name}.webp`, buf);
      local[name] = buf.length;
    } catch (e) { console.log('[art] could not copy', name, String(e.message || e)); }
  }

  // 3. A contact sheet of every stored variant, to choose from.
  try {
    const keys = [...existing.keys()].filter(k => /art\/[a-z0-9_]+\.webp$/.test(k)).sort();
    const tiles = [];
    for (const [i, k] of keys.entries()) {
      const buf = Buffer.from(await (await fetch(existing.get(k))).arrayBuffer());
      const label = Buffer.from(`<svg width="300" height="200"><rect width="300" height="24" fill="#000a"/><text x="6" y="17" font-size="15" fill="#fff" font-family="sans-serif">${k.slice(4, -5)}</text></svg>`);
      const tile = await sharp(buf).resize(300, 200, { fit: 'contain', background: '#d9c7ff' }).flatten({ background: '#d9c7ff' }).composite([{ input: label }]).toBuffer();
      tiles.push({ input: tile, left: (i % 4) * 300, top: Math.floor(i / 4) * 200 });
    }
    if (tiles.length) await sharp({ create: { width: 1200, height: Math.ceil(tiles.length / 4) * 200, channels: 3, background: '#fff' } }).composite(tiles).jpeg({ quality: 78 }).toFile(`${OUT}/sheet.jpg`);
  } catch (e) { console.log('[art] no contact sheet', String(e.message || e)); }

  await fs.writeFile(`${OUT}/manifest.json`, JSON.stringify(local));
  console.log('[art] ready', JSON.stringify(local));
}

main().catch(e => console.log('[art] skipped:', String(e && e.message || e)));
