/* التحقق المحلي الدقيق لتسميع الورد.
   المحرّك يعمل داخل الصفحة: نموذج Quran Lab يُنزَّل مرة واحدة عند أول طلب صريح من المستخدمة،
   ثم يُحفظ في المتصفح، ولا يُرسل صوتها إلى أي خادم. النتيجة: مواضع الكلمات المتروكة أو المبدَّلة فقط. */
(function () {
  const LOADER = 'https://web.quranlab.ai/4/loader.js';
  const KEY = 'qlk_v1_kwjp4ut7jpq6_7y327PXNhewjQBgOGmwQBa'; // مفتاح ويب مقيّد على أصل الموقع (ginasamir383.github.io) — ظهوره في الصفحة طبيعي لهذا النوع من المفاتيح
  const NOTICE = 'يُنزَّل ملف التعرّف الصوتي مرة واحدة (نحو ٥٥ ميجابايت) ويُحفظ على هذا الجهاز، فلا يُنزَّل ثانية. لا يُرسل الصوت إلى أي خادم.';
  const state = { cap: null, client: null, model: null, loading: null, refs: new Map(), busy: false };

  // ---------- التقاط الصوت أثناء الجلسة (بلا شبكة وبلا تكلفة) ----------
  function startCapture(stream) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC || !stream) return null;
      const ctx = new AC();
      const src = ctx.createMediaStreamSource(stream);
      const proc = ctx.createScriptProcessor(4096, 1, 1);
      const parts = []; let frames = 0;
      proc.onaudioprocess = (ev) => {
        const inp = ev.inputBuffer.getChannelData(0);
        parts.push(new Float32Array(inp)); frames += inp.length;
      };
      src.connect(proc); proc.connect(ctx.destination);
      const cap = {
        rate: ctx.sampleRate,
        stop() {
          try { proc.disconnect(); src.disconnect(); } catch (e) {}
          try { ctx.close(); } catch (e) {}
          const all = new Float32Array(frames); let o = 0;
          for (const p of parts) { all.set(p, o); o += p.length; }
          return { samples: resample(all, cap.rate, 16000), rate: 16000 };
        }
      };
      state.cap = cap; return cap;
    } catch (e) { return null; }
  }
  // إعادة أخذ العينات إلى ١٦ كيلوهرتز — نفس الدالة يستعملها الميكروفون والملفات، ولا مسار آخر.
  // عند التصغير يُطبَّق مرشّح تمرير منخفض (sinc بنافذة هامينغ) قبل الأخذ، وإلا رجع الصدى العالي إلى نطاق الكلام.
  function resample(x, from, to) {
    if (from === to) return x;
    const r = from / to;
    if (r < 1) {
      const n = Math.floor(x.length / r), out = new Float32Array(n);
      for (let i = 0; i < n; i++) { const p = i * r, j = Math.floor(p), f = p - j; out[i] = (x[j] || 0) * (1 - f) + (x[Math.min(j + 1, x.length - 1)] || 0) * f; }
      return out;
    }
    const taps = 15, fc = 0.5 / r, h = new Float32Array(taps);
    let sum = 0;
    for (let t = 0; t < taps; t++) {
      const m = t - (taps - 1) / 2;
      const v = m === 0 ? 2 * fc : Math.sin(2 * Math.PI * fc * m) / (Math.PI * m);
      const w = 0.54 - 0.46 * Math.cos(2 * Math.PI * t / (taps - 1));
      h[t] = v * w; sum += h[t];
    }
    for (let t = 0; t < taps; t++) h[t] /= sum;
    const n = Math.floor(x.length / r), out = new Float32Array(n), half = (taps - 1) / 2;
    for (let i = 0; i < n; i++) {
      const a = Math.round(i * r) - half;
      let acc = 0;
      for (let t = 0; t < taps; t++) { const j = Math.round(a + t); if (j >= 0 && j < x.length) acc += x[j] * h[t]; }
      out[i] = acc;
    }
    return out;
  }

  // ---------- بوابة نشاط صوتي: صمت أو ضجيج لا يُنتج موضعًا ----------
  function hasSpeech(samples, rate) {
    // بوابة نشاط صوتي: تلاوة حقيقية فيها تقطّع ونبرة؛ الصمت والضجيج المستمر لا يُنتجان موضعًا.
    const win = Math.round(rate * 0.02), v = [];
    for (let i = 0; i + win <= samples.length; i += win) {
      let e = 0; for (let j = 0; j < win; j++) e += samples[i + j] * samples[i + j];
      v.push(Math.sqrt(e / win));
    }
    if (v.length < 25) return false;
    const mean = v.reduce((a, b) => a + b, 0) / v.length;
    const sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) * (b - mean), 0) / v.length);
    const loud = v.filter((r) => r > 0.012).length / v.length;
    const cv = sd / (mean || 1e-9);
    return mean > 0.02 && loud >= 0.3 && cv >= 0.25;
  }

  // ---------- تحميل النموذج عند الطلب فقط ----------
  function loadScript() {
    return new Promise((res, rej) => {
      if (window.QuranLab) return res();
      const s = document.createElement('script');
      s.src = LOADER; s.crossOrigin = 'anonymous';
      s.onload = () => res(); s.onerror = () => rej(new Error('loader'));
      document.head.appendChild(s);
    });
  }
  async function ensureModel(onNote) {
    if (state.model) return state.model;
    if (state.loading) return state.loading;
    state.loading = (async () => {
      onNote(NOTICE, 'start');
      await loadScript();
      if (!KEY) throw new Error('no-key');
      if (!state.client) state.client = await window.QuranLab.TajweedClient.create({ key: KEY });
      const model = await state.client.model();
      state.model = model;
      onNote('', 'done');
      return model;
    })();
    try { return await state.loading; } finally { state.loading = null; }
  }

  // ---------- التشغيل على الجلسة ----------
  async function unitsFor(s, a) {
    const k = s + ':' + a;
    if (state.refs.has(k)) return state.refs.get(k);
    const r = await state.model.reference.units(s, a);
    const units = [], words = [];
    for (let i = 0; i < r.units.length; i++) { if (r.units[i] !== 1) { units.push(r.units[i]); words.push(r.words[i]); } }
    const v = { units, words };
    state.refs.set(k, v); return v;
  }
  // كل مرحلة بسقف زمني: على الهاتف قد يتوقف النموذج أو يطول بلا نهاية، فلا نترك الزر معلّقًا أبدًا.
  function withTimeout(p, ms, tag) {
    return new Promise((res, rej) => {
      let done = false;
      const t = setTimeout(() => { if (!done) { done = true; rej(new Error('timeout:' + tag)); } }, ms);
      Promise.resolve(p).then(
        (v) => { if (!done) { done = true; clearTimeout(t); res(v); } },
        (e) => { if (!done) { done = true; clearTimeout(t); rej(e); } }
      );
    });
  }
  function runWorker(payload) {
    return new Promise((res, rej) => {
      const w = new Worker(new URL('./tasmee3-report-worker.js', document.baseURI), { type: 'module' });
      w.onmessage = (e) => { w.terminate(); e.data.ok ? res(e.data) : rej(new Error(e.data.error)); };
      w.onerror = (e) => { w.terminate(); rej(new Error('worker')); };
      w.postMessage(payload);
    });
  }

  // النص المرجعي الكامل للجلسة: كلمات كل الآيات في مسار واحد، مع خريطة الكلمة إلى موضعها.
  async function fullRef(segs) {
    const units = [], words = [], map = [];
    let nw = 0;
    for (const g of segs) {
      for (let a = g.a0; a <= g.a1; a++) {
        const r = await state.model.reference.units(g.s, a);
        for (let i = 0; i < r.units.length; i++) {
          if (r.units[i] === 1) continue;
          units.push(r.units[i]);
          const w = r.words[i] + nw;
          words.push(w);
          if (!map[w]) map[w] = { s: g.s, a: a, wi: r.words[i] };
        }
        const last = r.words.reduce((m, x) => Math.max(m, x), -1);
        nw += last + 1;
      }
    }
    return { units, words, map, nWords: nw };
  }

  async function check(samples, segs, onNote) {
    if (!hasSpeech(samples, 16000)) return { empty: true, reason: 'silence' };
    const model = await withTimeout(ensureModel(onNote), 300000, 'model');
    const calib = model.calibration ? model.calibration.json : null;
    if (!calib) return { empty: true, reason: 'no-calibration' };
    const ref = await withTimeout(fullRef(segs), 45000, 'ref');
    if (ref.nWords > 260) return { empty: true, reason: 'too-long', nWords: ref.nWords };
    onNote('جارٍ التحقق من التسميع على هذا الجهاز …', 'progress');
    const slow = setTimeout(() => { try { onNote('التحقق على هذا الجهاز يستغرق وقتًا أطول من المعتاد، فلا تُغلق الصفحة …', 'progress'); } catch (e) {} }, 60000);
    let session = null, heads = null;
    try {
      session = await withTimeout(model.listen({ from: samples, sampleRate: 16000, heads: ['log_probs', 'inter1_log_probs'], backend: 'cpu', pace: 'fast' }), 60000, 'listen');
      await withTimeout((async () => { for await (const _ of session.chunks) { } })(), 180000, 'chunks');
      heads = await withTimeout(session.finish(), 90000, 'finish');
    } finally {
      clearTimeout(slow);
      try { if (session && session.cancel) session.cancel(); } catch (e) {}
    }
    const lp = heads.get('log_probs'), i1 = heads.get('inter1_log_probs');
    if (!lp || !i1) throw new Error('no-heads');
    const out = await runWorker({
      id: 'session', logProbs: lp.values, inter1: i1.values,
      frames: lp.frames, classes: lp.classes, units: ref.units, words: ref.words,
      calib, context: model.defaultContext, preset: 'strict'
    });
    const byWord = new Map();
    for (const f of out.siteFlags) if (!byWord.has(f.word)) byWord.set(f.word, f);
    const spots = [];
    for (const w of out.wordFlags) {
      const m = ref.map[w]; if (!m) continue;
      const f = byWord.get(w);
      spots.push({ s: m.s, a: m.a, wi: m.wi, kind: (f && (f.cls === 'cons_del' || f.cls === 'vowel_del')) ? 'del' : 'sub', cls: f ? f.cls : '', v: f ? f.v : null });
    }
    return { spots, nWords: ref.nWords, empty: spots.length === 0 };
  }

  window.WirdRep = { startCapture, check, hasSpeech, resample, _state: state };
})();
