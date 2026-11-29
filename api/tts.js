// Reads an Arabic word or sentence aloud. Each text is generated once, then
// kept in Vercel Blob, so a word costs nothing the second time.
import { createHash } from 'node:crypto';
import { generateSpeech, gateway } from 'ai';
import { limited, params, isArabic, clean } from '../lib/ai.js';

const VOICES = [
  { model: process.env.AI_TTS_MODEL || 'elevenlabs/eleven-v3', voice: process.env.AI_TTS_VOICE || 'EXAVITQu4vr4xnwDaF1N' },
  { model: 'openai/tts-1', voice: 'nova' }
];

export default async function handler(req, res) {
  const text = clean(params(req).t, 160);
  if (!isArabic(text)) return res.status(400).json({ error: 'arabic text only' });
  const key = `tts/${createHash('sha1').update(text).digest('hex')}.mp3`;
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  let blob;
  try {
    if (token) {
      blob = await import('@vercel/blob');
      const hit = await blob.head(key, { token }).catch(() => null);
      if (hit) { res.setHeader('Cache-Control', 'public, max-age=31536000, immutable'); return res.redirect(302, hit.url); }
    }
  } catch { /* cache is optional */ }
  if (limited(req, 40)) return res.status(429).json({ error: 'slow down' });
  let lastError = '';
  for (const v of VOICES) {
    try {
      const { audio } = await generateSpeech({ model: gateway.speech(v.model), text, voice: v.voice, language: 'ar', outputFormat: 'mp3' });
      const bytes = Buffer.from(audio.uint8Array);
      if (blob) await blob.put(key, bytes, { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'audio/mpeg', token }).catch(() => {});
      res.setHeader('Content-Type', audio.mediaType || 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-Voice', v.model);
      return res.status(200).send(bytes);
    } catch (e) { lastError = String(e.message || e).slice(0, 200); }
  }
  res.status(502).json({ error: 'voice unavailable', detail: lastError });
}
