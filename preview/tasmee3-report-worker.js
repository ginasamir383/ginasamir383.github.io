// يشغّل محرّك التقييم بعيدًا عن الصفحة حتى لا تتجمد الواجهة أثناء الحساب.
import { scoreTake } from './engine.js';
self.onmessage = (e) => {
  const d = e.data;
  try {
    const out = scoreTake({
      logProbs: d.logProbs, inter1: d.inter1, frames: d.frames, classes: d.classes,
      units: d.units, words: d.words, calib: d.calib, context: d.context, preset: d.preset || 'strict'
    });
    self.postMessage({ ok: true, id: d.id, wordV: out.wordV, wordFlags: out.wordFlags, siteFlags: out.siteFlags, nWords: out.nWords });
  } catch (err) {
    self.postMessage({ ok: false, id: d.id, error: String(err && err.message || err) });
  }
};
