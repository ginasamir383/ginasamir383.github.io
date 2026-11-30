// Wird tasmee3 report engine: the calibrated feedback engine, in plain JS.
const BLANK = 0, BAR = 1;
const CONS = []; for (let i = 2; i <= 30; i++) CONS.push(i);
const VOWELS = [31, 32, 33, 34, 35, 36];
const SHORT_TO_LONG = { 31: 34, 32: 35, 33: 36 };
const LONG_TO_SHORT = { 34: 31, 35: 32, 36: 33 };

export function ctcBatch(H, frames, classes, seqs) {
  const n = seqs.length;
  let maxLen = 0; for (const s of seqs) if (s.length > maxLen) maxLen = s.length;
  const Smax = 2 * maxLen + 1;
  const L = new Int32Array(n * Smax).fill(-1);
  const lens = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const s = seqs[i]; lens[i] = s.length;
    L[i * Smax] = BLANK;
    for (let j = 0; j < s.length; j++) { L[i * Smax + 2 * j + 1] = s[j]; L[i * Smax + 2 * j + 2] = BLANK; }
  }
  const valid = new Uint8Array(n * Smax), skip = new Uint8Array(n * Smax);
  for (let i = 0; i < n; i++) for (let s = 0; s < Smax; s++) {
    const v = L[i * Smax + s] >= 0; valid[i * Smax + s] = v ? 1 : 0;
    if (v && s >= 2 && s % 2 === 1 && L[i * Smax + s - 2] >= 0 && L[i * Smax + s] !== L[i * Smax + s - 2]) skip[i * Smax + s] = 1;
  }
  let alpha = new Float64Array(n * Smax), cur = new Float64Array(n * Smax);
  const ls = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const row = i * Smax;
    alpha[row] = Math.exp(H[L[row]]);
    const l1 = L[row + 1];
    alpha[row + 1] = l1 >= 0 ? Math.exp(H[l1]) : 0;
    let sum = 0; for (let s = 0; s < Smax; s++) sum += alpha[row + s];
    if (!(sum > 0)) sum = 1e-300;
    for (let s = 0; s < Smax; s++) alpha[row + s] /= sum;
    ls[i] = Math.log(sum);
  }
  for (let t = 1; t < frames; t++) {
    const base = t * classes;
    for (let i = 0; i < n; i++) {
      const row = i * Smax; let sum = 0;
      for (let s = 0; s < Smax; s++) {
        if (!valid[row + s]) { cur[row + s] = 0; continue; }
        let acc = alpha[row + s];
        if (s >= 1) acc += alpha[row + s - 1];
        if (s >= 2 && skip[row + s]) acc += alpha[row + s - 2];
        const v = acc * Math.exp(H[base + L[row + s]]);
        cur[row + s] = v; sum += v;
      }
      if (!(sum > 0)) sum = 1e-300;
      for (let s = 0; s < Smax; s++) cur[row + s] /= sum;
      ls[i] += Math.log(sum);
    }
    const tmp = alpha; alpha = cur; cur = tmp;
  }
  const out = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const row = i * Smax, f0 = 2 * lens[i] - 1, f1 = 2 * lens[i];
    out[i] = Math.log((alpha[row + f0] || 0) + (alpha[row + f1] || 0)) + ls[i];
  }
  return out;
}

function classify(orig, next) {
  if (orig >= 31 && orig <= 36 && next >= 31 && next <= 36) {
    if (SHORT_TO_LONG[orig] === next) return 'short_to_long';
    if (LONG_TO_SHORT[orig] === next) return 'long_to_short';
    return 'vowel_sub';
  }
  return 'cons_sub';
}

function prepB(H, frames, classes) {
  const B = Float64Array.from(H);
  for (let t = 0; t < frames; t++) {
    const b = t * classes;
    B[b] = Math.log(Math.exp(H[b]) + Math.exp(H[b + BAR]));
    B[b + BAR] = -Infinity;
  }
  return B;
}

export function siteAlts(P) {
  const out = [];
  for (let k = 0; k < P.length; k++) {
    if (P[k] < 2 || P[k] > 30) continue;
    const hasV = k + 1 < P.length && P[k + 1] >= 31 && P[k + 1] <= 36;
    for (const sub of CONS) { if (sub === P[k]) continue; const S = P.slice(); S[k] = sub; out.push([k, classify(P[k], sub), S]); }
    { const S = P.slice(); S.splice(k, 1); out.push([k, 'cons_del', S]); }
    if (!hasV) { for (const v of VOWELS) { const S = P.slice(); S.splice(k + 1, 0, v); out.push([k, 'vowel_ins', S]); } }
    else {
      for (const sub of VOWELS) { if (sub === P[k + 1]) continue; const S = P.slice(); S[k + 1] = sub; out.push([k, classify(P[k + 1], sub), S]); }
      { const S = P.slice(); S.splice(k + 1, 1); out.push([k, 'vowel_del', S]); }
    }
  }
  return out;
}

export function wordAlts(P, wid, nWords) {
  const out = [], pos = [];
  for (let w = 0; w < nWords; w++) pos.push([]);
  for (let i = 0; i < P.length; i++) pos[wid[i]].push(i);
  for (let w = 0; w < nWords; w++) {
    const p = pos[w]; if (!p.length) continue;
    const last = p[p.length - 1];
    for (const k of p) {
      const u = P[k];
      if (u >= 2 && u <= 30) {
        for (const sub of CONS) { if (sub === u) continue; const S = P.slice(); S[k] = sub; out.push([w, classify(u, sub), S]); }
        if (p.length > 1) { const S = P.slice(); S.splice(k, 1); out.push([w, 'cons_del', S]); }
        const hasV = k + 1 <= last && P[k + 1] >= 31 && P[k + 1] <= 36;
        if (!hasV) for (const v of VOWELS) { const S = P.slice(); S.splice(k + 1, 0, v); out.push([w, 'vowel_ins', S]); }
      } else if (u >= 31 && u <= 36) {
        for (const sub of VOWELS) { if (sub === u) continue; const S = P.slice(); S[k] = sub; out.push([w, classify(u, sub), S]); }
        if (p.length > 1) { const S = P.slice(); S.splice(k, 1); out.push([w, 'vowel_del', S]); }
      }
    }
  }
  return out;
}

export function fuse(llrA, llrB, cls, ctx) {
  const a = ctx.fusion.a[cls] !== undefined ? ctx.fusion.a[cls] : ctx.fusion.a.default;
  let v = a * llrA + (1 - a) * llrB;
  if (!Number.isFinite(v)) v = -30;
  return Math.max(ctx.fusion.clip[0], Math.min(ctx.fusion.clip[1], v));
}

export function scoreTake(input) {
  const { frames, classes } = input;
  const ctx = input.calib.contexts[input.context || input.calib.default_context];
  const preset = input.preset || 'strict';
  const P = input.units, wid = input.words;
  const nWords = wid.reduce((m, w) => Math.max(m, w), -1) + 1;
  const A = input.logProbs, B = prepB(input.inter1, frames, classes);
  const sa = siteAlts(P), wa = wordAlts(P, wid, nWords);
  const seqs = [P];
  for (const x of sa) seqs.push(x[2]);
  for (const x of wa) seqs.push(x[2]);
  const llA = ctcBatch(A, frames, classes, seqs), llB = ctcBatch(B, frames, classes, seqs);
  const baseA = llA[0], baseB = llB[0];
  const best = new Map();
  for (let i = 0; i < sa.length; i++) {
    const k = sa[i][0], cls = sa[i][1];
    const v = fuse(llA[i + 1] - baseA, llB[i + 1] - baseB, cls, ctx);
    const key = k + '|' + cls;
    if (!best.has(key) || best.get(key).v < v) best.set(key, { k, cls, v });
  }
  const siteFlags = [];
  for (const o of best.values()) {
    const st = ctx.sites[o.cls];
    if (st.status === 'validated' && o.v > st.thresholds[preset]) siteFlags.push({ unit: o.k, word: wid[o.k], cls: o.cls, v: o.v });
  }
  siteFlags.sort((x, y) => y.v - x.v);
  const off = 1 + sa.length, wbest = new Map();
  for (let i = 0; i < wa.length; i++) {
    const w = wa[i][0];
    const v = fuse(llA[off + i] - baseA, llB[off + i] - baseB, wa[i][1], ctx);
    if (!wbest.has(w) || wbest.get(w).v < v) wbest.set(w, { w, v });
  }
  const wordV = new Array(nWords).fill(-30);
  for (const o of wbest.values()) wordV[o.w] = o.v;
  const tau = Math.max(ctx.word.presets[preset].tau, ctx.word.floor);
  const wordFlags = [];
  for (let w = 0; w < nWords; w++) if (wordV[w] >= tau) wordFlags.push(w);
  return { wordV, wordFlags, siteFlags, tau, nSites: new Set(sa.map(x => x[0])).size, nWords };
}
