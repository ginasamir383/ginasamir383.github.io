var se = Object.defineProperty;
var oe = (e, n, t) =>
  n in e
    ? se(e, n, { enumerable: !0, configurable: !0, writable: !0, value: t })
    : (e[n] = t);
var m = (e, n, t) => oe(e, typeof n != "symbol" ? n + "" : n, t);
import { q as v, l as re, u as le } from "./db-BHL1dmcD.js";
const V =
    "238241990747-egrpj6ege9ego93lb0olm91304th72b1.apps.googleusercontent.com",
  G = {
    apiKey: "AIzaSyDC8Jt4OKg7eDw556MAbL-nR8IAr0OQpg4",
    authDomain: "wird-a1545.firebaseapp.com",
    projectId: "wird-a1545",
    appId: "1:238241990747:web:99b7c87381888f7d6e577e",
  },
  ce = new Set();
let B = 0,
  T = 0;
function J() {
  ce.forEach((e) => {
    try {
      e();
    } catch {}
  });
}
if (typeof window < "u" && !window.__kalimatyOpenPatched) {
  window.__kalimatyOpenPatched = !0;
  const e = window.open.bind(window);
  window.open = (...n) => {
    const t = e(...n);
    return (t ? (B = Date.now()) : J(), t);
  };
}
let I = !1;
typeof window < "u" &&
  !window.__kalimatyMsgWatch &&
  ((window.__kalimatyMsgWatch = !0),
  window.addEventListener("message", (e) => {
    e?.origin === "https://accounts.google.com" &&
      (I ||
        ((I = !0),
        window.setTimeout(() => {
          I = !1;
          const n = B > 0 && Date.now() - B < 9e4,
            t = T > 0 && Date.now() - T < 9e4;
          !n && !t && J();
        }, 8e3)));
  }));
function H(e) {
  const t = (e.split(".")[1] ?? "").replace(/-/g, "+").replace(/_/g, "/"),
    a = t + "=".repeat((4 - (t.length % 4)) % 4),
    i = decodeURIComponent(
      atob(a)
        .split("")
        .map((s) => "%" + ("00" + s.charCodeAt(0).toString(16)).slice(-2))
        .join(""),
    );
  return JSON.parse(i);
}
function ue() {
  return new Promise((e, n) => {
    const t = window.google?.accounts?.id;
    if (!t) return n(new Error("جوجل مش متاح دلوقتي. جرّب تحديث الصفحة."));
    let a = !1;
    const i = (s) => {
      a || ((a = !0), s());
    };
    try {
      (t.initialize({
        client_id: V,
        ux_mode: "popup",
        auto_select: !1,
        callback: (s) => {
          try {
            const o = H(s.credential);
            if (!o?.email) throw new Error("مفيش بريد");
            i(() =>
              e({
                email: o.email,
                uid: String(o.sub ?? o.email),
                name: o.name ?? null,
              }),
            );
          } catch (o) {
            i(() => n(new Error(o?.message ?? "رد جوجل مش مفهوم")));
          }
        },
      }),
        t.prompt((s) => {
          if (s?.isNotDisplayed?.() || s?.isSkippedMoment?.()) {
            const o = s?.getNotDisplayedReason?.() ?? "unknown";
            i(() =>
              n(
                new Error(
                  "جوجل مقفل النافذة (" +
                    o +
                    "). جرّب تاني أو استخدم البريد وكلمة السر.",
                ),
              ),
            );
          }
        }));
    } catch (s) {
      i(() => n(new Error(s?.message ?? "جوجل مش متاح")));
    }
  });
}
function Z() {
  const e = window.firebase;
  return !e || !e.auth ? null : e;
}
async function pe() {
  const e = Z();
  if (!e) throw new Error("جوجل مش متاح دلوقتي. جرّب تحديث الصفحة.");
  const n = e.apps && e.apps.length ? e.app() : e.initializeApp(G),
    t = e.auth(n),
    a = new e.auth.GoogleAuthProvider();
  (a.setCustomParameters({ prompt: "select_account" }),
    await t.signInWithRedirect(a));
}
async function Qe() {
  const e = Z();
  if (!e) return null;
  const n = e.apps && e.apps.length ? e.app() : e.initializeApp(G),
    i = (await e.auth(n).getRedirectResult())?.user;
  return i?.email
    ? { email: i.email, uid: i.uid, name: i.displayName ?? null }
    : null;
}
function Ye(e) {
  const n = H(e);
  if (!n?.email) throw new Error("جوجل مارجعش بريد إلكتروني");
  return {
    email: n.email,
    uid: String(n.sub ?? n.email),
    name: n.name ?? null,
  };
}
let A = null;
function Xe() {
  return typeof window > "u"
    ? Promise.resolve(!1)
    : window.google?.accounts?.id
      ? Promise.resolve(!0)
      : A ||
        ((A = new Promise((e) => {
          const n = document.createElement("script");
          ((n.src = "https://accounts.google.com/gsi/client"),
            (n.async = !0),
            (n.defer = !0));
          let t = !1;
          const a = (i) => {
            t || ((t = !0), e(i));
          };
          ((n.onload = () => a(!!window.google?.accounts?.id)),
            (n.onerror = () => {
              ((A = null), a(!1));
            }),
            document.head.appendChild(n),
            setTimeout(() => a(!!window.google?.accounts?.id), 12e3));
        })),
        A);
}
function et(e, n) {
  const t = window.google?.accounts?.id;
  if (!t) return !1;
  try {
    t.initialize({
      client_id: V,
      ux_mode: "popup",
      auto_select: !1,
      locale: "ar",
      callback: (i) => {
        i?.credential && ((T = Date.now()), n(i.credential));
      },
    });
    const a = Math.max(220, Math.min(320, Math.round(e.clientWidth || 320)));
    return (
      (e.style.minHeight = "48px"),
      t.renderButton(e, {
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "continue_with",
        logo_alignment: "center",
        width: a,
      }),
      !0
    );
  } catch {
    return !1;
  }
}
async function tt() {
  return window.google?.accounts?.id ? ue() : (await pe(), null);
}
class b extends Error {
  constructor(n, t, a) {
    (super(n), (this.service = t), (this.detail = a));
  }
}
async function x(e, n = { service: "api" }) {
  const { timeout: t = 12e3, service: a, retries: i = 1 } = n;
  let s;
  for (let o = 0; o <= i; o++) {
    const l = new AbortController(),
      c = setTimeout(() => l.abort(), t);
    try {
      const r = await fetch(e, {
        signal: l.signal,
        headers: { Accept: "application/json" },
      });
      if (!r.ok)
        throw new b(`خدمة ${a} ردت بخطأ ${r.status}`, a, String(r.status));
      return await r.json();
    } catch (r) {
      ((s = r),
        r?.name === "AbortError" && (s = new b(`خدمة ${a} خدت وقت طويل`, a)),
        o < i && (await new Promise((h) => setTimeout(h, 900 * (o + 1)))));
    } finally {
      clearTimeout(c);
    }
  }
  throw s instanceof b
    ? s
    : new b(`تعذر الاتصال بخدمة ${a}`, a, String(s?.message ?? s));
}
const j = (e) =>
    e
      .replace(/<[^>]*>/g, "")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/\s+/g, " ")
      .trim(),
  K = (e) =>
    e
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .trim();
async function Q(e, n, t) {
  const a = `https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&dt=bd&sl=${n}&tl=${t}&q=${encodeURIComponent(e)}`,
    i = await x(a, { service: "الترجمة", retries: 1 }),
    __q0 = Array.isArray(i?.[0])
      ? K(i[0].map((c) => c?.[0] ?? "").join(""))
      : "";
  let s = __q0;
  if (!s) throw new b("الترجمة رجعت فاضية", "الترجمة");
  const o = [],
    l = i?.[1];
  if (/^[يتأن]\u064F/.test(s))
    for (const c of Array.isArray(l) ? l : []) {
      const p = String(c?.[0] ?? ""),
        h = Array.isArray(c?.[1]) ? c[1][0] : "";
      if (!/^verb$/i.test(p) && typeof h == "string" && h && h !== s) {
        s = h;
        break;
      }
    }
  if (s !== __q0) o.push(__q0);
  if (Array.isArray(l))
    for (const c of l) {
      const r = c?.[1];
      if (Array.isArray(r)) {
        for (const h of r)
          if (
            (typeof h == "string" &&
              h.length <= 40 &&
              !o.includes(h) &&
              h !== s &&
              o.push(h),
            o.length >= 6)
          )
            break;
      }
      if (o.length >= 6) break;
    }
  return { main: s, alts: o, provider: "Google" };
}
async function Y(e, n, t) {
  const a = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(e)}&langpair=${n}|${t}`,
    i = await x(a, { service: "الترجمة", retries: 1 }),
    s = t === "ar",
    o = (u) =>
      s
        ? /[\u0600-\u06FF]/.test(u) && !/[A-Za-z]/.test(u)
        : /[A-Za-z]/.test(u) && !/[\u0600-\u06FF]/.test(u),
    l = (u) => K(String(u).replace(/\s*\/\s*[A-Za-z\u0600-\u06FF ']+$/, "")),
    c = [],
    r = (u, d) => {
      const f = l(u);
      !f ||
        f.length > 30 ||
        (f.toLowerCase() !== e.trim().toLowerCase() &&
          (/[.!?]$/.test(f) || (o(f) && c.push({ text: f, quality: d }))));
    };
  for (const u of i?.matches ?? [])
    r(String(u.translation ?? ""), Number(u.quality ?? 0));
  if (
    (i?.responseData?.translatedText &&
      r(
        String(i.responseData.translatedText),
        Number(i.responseData.match ?? 0) * 50,
      ),
    !c.length)
  )
    throw new b("الترجمة رجعت فاضية", "الترجمة");
  c.sort((u, d) => d.quality - u.quality);
  const h = c[0].text,
    p = c
      .slice(1)
      .map((u) => u.text)
      .filter((u, d, f) => u !== h && f.indexOf(u) === d)
      .slice(0, 5);
  return { main: h, alts: p, provider: "MyMemory" };
}
const he = [Q, Y];
async function de(e, n, t) {
  const a = `v2:${n}:${t}:${e.trim().toLowerCase()}`,
    i = await v("select payload from translation_cache where key = $1", [a]);
  if (i.length) return { ...i[0].payload, cached: !0 };
  let s = null;
  const o = [];
  for (const c of he)
    try {
      ((s = await c(e, n, t)),
        console.debug("[translate] provider", s.provider, e, "->", s.main));
      break;
    } catch (r) {
      (o.push((c.name || "provider") + ": " + (r?.message ?? String(r))),
        console.debug("[translate] provider failed", c.name, r?.message));
    }
  if (!s)
    throw new b(
      "خدمة الترجمة مش راجعة نتيجة، جرّب تاني",
      "الترجمة",
      o.join(" | "),
    );
  const l = {
    translation: s.main,
    alternatives: s.alts,
    provider: s.provider,
    cached: !1,
  };
  return (
    await v(
      "insert into translation_cache (key, term, src, dst, payload, provider) values ($1,$2,$3,$4,$5,$6) on conflict (key) do update set payload = excluded.payload",
      [a, e, n, t, JSON.stringify(l), s.provider],
    ),
    l
  );
}
async function O(e, n, t) {
  const a = `s:${n}:${t}:${e.slice(0, 120).toLowerCase()}`,
    i = await v("select payload from translation_cache where key = $1", [a]);
  if (i.length) return i[0].payload.text;
  let s = "";
  try {
    s = (await Q(e.slice(0, 480), n, t)).main;
  } catch {
    s = (await Y(e.slice(0, 480), n, t)).main;
  }
  return s
    ? (await v(
        "insert into translation_cache (key, term, src, dst, payload, provider) values ($1,$2,$3,$4,$5,$6) on conflict (key) do update set payload = excluded.payload",
        [
          a,
          e.slice(0, 480),
          n,
          t,
          JSON.stringify({ text: s }),
          "provider-chain",
        ],
      ),
      s)
    : "";
}
const fe = new RegExp(
    "(" +
      [
        "ISO 639",
        "language code",
        "\\bsurname\\b",
        "given name",
        "patronymic",
        "\\binitialism\\b",
        "\\bacronym\\b",
        "\\babbreviation\\b",
        "alternative (form|spelling|letter-case form)",
        "misspelling",
        "plural of",
        "diminutive of",
        "\\bobsolete\\b",
        "\\barchaic\\b",
        "\\bnonstandard\\b",
        "eye dialect",
        "ellipsis of",
        "clipping of",
        "synonym of",
        "^see also",
        "^used (to|as)\\b",
        "^terms? (relating|pertaining) to",
        "\\bsymbol\\b",
        "the letter",
        "letter of the",
        "internet slang",
        "text messaging",
        "\\bunit of\\b",
        "\\bcurrency\\b code",
        "\\bUnicode\\b",
      ].join("|") +
      ")",
    "i",
  ),
  me = (e) =>
    e
      .replace(/\((?:[^()]|\([^()]*\))*\)/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  ge = (e) =>
    e
      .replace(/\.mw-parser-output[^{}]*\{[^{}]*\}/g, " ")
      .replace(/\{[^{}]*\}/g, " ")
      .replace(/&nbsp;|&#160;/g, " ")
      .replace(/\s*\[[^\]]*\]\s*/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  M =
    /\b(genus|genera|species|subfamily|family|order|class|binomial|taxonom\w*)\b/i,
  ye = (e) =>
    e
      .replace(
        /\s+of\s+(?:most\s+|some\s+|the\s+|any\s+)?(?:genera|genus|family|species|subfamily|order|class)\b[^,.;]*/gi,
        "",
      )
      .replace(/\s*\(\s*(?:[A-Z][a-z]+(?:\s+[a-z]+)?)\s*\)/g, "")
      .trim(),
  we = [
    ", which ",
    ", that ",
    ", who ",
    ", usually ",
    ", typically ",
    ", chiefly ",
    ", especially ",
    ", such as ",
    ", e.g. ",
    ", i.e. ",
    ", often ",
    ", mostly ",
    ", generally ",
    ", produced by ",
    ", found in ",
    ", used ",
    ", having ",
    ", with ",
    ", but ",
    ", and ",
    ", in ",
    ", of ",
    ", as ",
    ", so ",
  ],
  be =
    /(?:\s*,?\s+(?:produced|found|used|made|grown|having|containing|consisting|derived|formed|typically|usually|chiefly|especially|often)\b[^,]*)$/i,
  xe =
    /[\s,]+(?:of|in|with|by|that|which|who|from|for|to|the|a|an|and|or|at|on|as|used|found|produced|usually|typically)+[\s,]*$/i;
function U(e, n = 90) {
  let t = ge(j(e));
  ((t = me(t)),
    (t = t.split(/[;:]/)[0].trim()),
    (t = t
      .replace(/\.\s.*$/, "")
      .replace(/\.+$/, "")
      .trim()));
  const a = t;
  if (((t = ye(t)), M.test(t))) {
    const s = t.search(M),
      o = t.slice(0, s),
      l = Math.max(
        o.lastIndexOf(", "),
        o.lastIndexOf(" of "),
        o.lastIndexOf(" with "),
      );
    l > 14 && (t = o.slice(0, l));
  }
  if (
    ((t = t.replace(/\s*,?\s*(etc\.?|and so on)$/i, "").trim()), t.length > 60)
  ) {
    const s = t.indexOf(", ");
    s >= 20 && (t = t.slice(0, s));
  }
  if (t.length > n) {
    let s = -1;
    for (const o of we) {
      const l = t.indexOf(o);
      l > 14 && (s === -1 || l < s) && (s = l);
    }
    s > 14 ? (t = t.slice(0, s)) : (t = t.slice(0, n).replace(/\s+\S*$/, ""));
  }
  for (let s = 0; s < 3; s += 1) t = t.replace(xe, "");
  const i = t.replace(be, "");
  return (
    i.length >= 22 && (t = i),
    t.length < 15 && (t = a),
    t.replace(/[\s,;:]+$/, "").trim()
  );
}
function ke(e, n) {
  const t = j(e).replace(/\s+/g, " ").trim();
  if (
    t.length < 12 ||
    t.length > 170 ||
    !/[.!?]$/.test(t) ||
    !/^["“'A-Z\u0600-\u06FF]/.test(t)
  )
    return "";
  const a = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return (
    t
      .toLowerCase()
      .match(
        new RegExp(
          `(^|[^a-z\\u0600-\\u06FF])${a.toLowerCase()}([^a-z\\u0600-\\u06FF]|$)`,
          "g",
        ),
      ) ?? []
  ).length > 2 ||
    (t.match(/,/g) ?? []).length >= 3 ||
    /\b(BrE|AmE)\b/.test(t) ||
    !/\s/.test(t)
    ? ""
    : __okExample(t, a)
      ? t
      : "";
}
const __det =
  "a|an|the|this|that|these|those|my|your|his|her|its|our|their|some|any|many|few|one|two|three|four|five|every|each|no";
function __okExample(t, termEsc) {
  const f = `(?:${termEsc}|${termEsc}(?:s|es|ed|ing|d))`;
  return (
    new RegExp(`\\b(?:${__det})\\s+${f}\\b`, "i").test(t) ||
    new RegExp(`^["\u201c']?\\s*${f}\\b`, "i").test(t)
  );
}
const N =
    /(angiosperm|inorganic|molecular|\bgenus\b|\bgenera\b|\bspecies\b|taxonom|botanical|anatomical|physiolog|geometric|linguistic)/i,
  ve =
    /^(a serving|an individual|a portion|the quantity|the liquid form|the aforementioned|any |something |a unit|a group of|a collection of|in particular|often with|chiefly)/i;
function Ae(e) {
  if (e.length < 2) return e;
  const n = e[0];
  if (!N.test(n)) return e;
  for (let t = 1; t < Math.min(e.length, 3); t += 1) {
    const a = e[t];
    if (!(N.test(a) || ve.test(a)) && a.length >= 15 && a.length <= 75)
      return [a, ...e.filter((i) => i !== a)];
  }
  return e;
}
function Se(e, n) {
  const t = e.en ?? e["*"] ?? Object.values(e)[0];
  if (!t?.length) return { senses: [] };
  const senses = [],
    per = [];
  for (const o of t) {
    const pos = o.partOfSpeech || "",
      exs = [];
    for (const l of o.definitions ?? []) {
      const c = l.definition ? j(l.definition) : "";
      exs.push(
        ...[
          ...(l.parsedExamples ?? []).map((d) => d.example),
          ...(l.examples ?? []),
        ]
          .map((d) => ke(d, n))
          .filter(Boolean),
      );
      if (!c || c.length < 4 || fe.test(c)) continue;
      const r = U(c);
      r.length >= 3 && !senses.includes(r) && senses.push(r);
    }
    per.push({ pos, exs });
  }
  if (!senses.length) return { senses: [] };
  const withPos = per.filter((p) => p.pos),
    preferred = withPos.find((p) => __posOrder.includes(p.pos)),
    partOfSpeech = (preferred || withPos[0] || {}).pos,
    example =
      per
        .filter((p) => p.pos === partOfSpeech)
        .flatMap((p) => p.exs)
        .find((x) => __okExample(x, n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))) ||
      "";
  return { partOfSpeech, senses: Ae(senses.slice(0, 4)), example };
}
const __posOrder = [
  "Noun",
  "Verb",
  "Adjective",
  "Adverb",
  "Pronoun",
  "Preposition",
  "Conjunction",
  "Interjection",
  "Numeral",
  "Determiner",
  "Article",
  "Particle",
];
async function _e(e, n) {
  const t = encodeURIComponent(e.trim());
  try {
    const a = await x(
        `https://en.wiktionary.org/api/rest_v1/page/definition/${t}`,
        { service: "القاموس", retries: 1 },
      ),
      { partOfSpeech: i, senses: s, example: o } = Se(a, e);
    return s.length
      ? {
          partOfSpeech: i,
          definition: s[0],
          senses: s,
          example: o,
          sourceUrl: `https://en.wiktionary.org/wiki/${t}`,
          license: "Wiktionary, CC BY-SA 4.0",
        }
      : null;
  } catch {
    return null;
  }
}
const $e = {
    Noun: "اسم",
    Verb: "فعل",
    Adjective: "صفة",
    Adverb: "ظرف",
    Pronoun: "ضمير",
    Preposition: "حرف جر",
    Conjunction: "حرف عطف",
    Interjection: "تعجب",
    Numeral: "عدد",
    "Proper noun": "اسم",
    "Proper noun form": "اسم",
    "Noun form": "اسم",
    "Verb form": "فعل",
    "Adjective form": "صفة",
    Symbol: "رمز",
    Determiner: "أداة",
    Article: "أداة",
    Particle: "أداة",
    Phrase: "تعبير",
    "Prepositional phrase": "تعبير",
    Idiom: "تعبير",
  },
  Ce = (e) => (e ? ($e[e] ?? e) : ""),
  X = /\.(jpe?g)$/i,
  ee =
    /\b(logo|icon|wordmark|map|maps|flag|coat of arms|diagram|chart|graph|screenshot|poster|cover|stamp|coin|banknote|seal|emblem|clipart|sign|signs|symbol|glyph|font|letter|text|banner|ticket|advert)\b/i,
  C = (e) =>
    e
      .toLowerCase()
      .replace(/[_\-.]+/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  te = (e) => {
    const n = e.imageinfo?.[0],
      t = n?.extmetadata ?? {},
      a = t.Artist?.value
        ? t.Artist.value.replace(/<[^>]*>/g, "").trim()
        : "Wikimedia Commons";
    return {
      thumb: n?.thumburl || n?.url || "",
      url: n?.url || "",
      credit: (a || "Wikimedia Commons").slice(0, 60),
      license: t.LicenseShortName?.value ?? "CC",
      pageUrl: n?.descriptionurl ?? "https://commons.wikimedia.org",
    };
  };
async function Ee(e) {
  const n =
      "https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&titles=" +
      encodeURIComponent(e) +
      "&prop=pageimages|pageprops&piprop=name|thumbnail&pithumbsize=640&ppprop=disambiguation",
    t = await x(n, { service: "الصور", retries: 2 }),
    a = Object.values(t.query?.pages ?? {})[0];
  if (
    !a ||
    a.missing !== void 0 ||
    a.pageprops?.disambiguation !== void 0 ||
    !a.thumbnail?.source ||
    !a.pageimage ||
    !X.test(a.pageimage) ||
    C(a.title) !== C(e) ||
    ee.test(a.pageimage)
  )
    return null;
  const i =
      "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&titles=" +
      encodeURIComponent("File:" + a.pageimage) +
      "&prop=imageinfo&iiprop=url|extmetadata",
    s = await x(i, { service: "الصور", retries: 2 }).catch(() => null),
    o = Object.values(s?.query?.pages ?? {})[0],
    l = o ? te(o) : null;
  return {
    url: l?.url || a.thumbnail.source,
    thumb: a.thumbnail.source,
    credit: l?.credit ?? "Wikipedia",
    license: l?.license ?? "CC",
    pageUrl:
      l?.pageUrl ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(e)}`,
    verifiedBy: `lead image of the Wikipedia article "${a.title}"`,
    file: a.pageimage,
  };
}
async function Ie(e) {
  const n =
      "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=12&gsrsearch=" +
      encodeURIComponent(`filetype:bitmap ${e}`) +
      "&prop=imageinfo|categories&iiprop=url|extmetadata&iiurlwidth=640&cllimit=30",
    t = await x(n, { service: "الصور", retries: 2 }),
    a = Object.values(t.query?.pages ?? {});
  for (const i of a) {
    const s = te(i),
      o = s.thumb || s.url;
    if (!o || !X.test(i.title)) continue;
    const l = i.title.replace(/^File:/, "");
    if (ee.test(l)) continue;
    const c = (i.categories ?? []).map((p) =>
        p.title.replace(/^Category:/, ""),
      ),
      r = C(e),
      h = c.find((p) => {
        const u = C(p);
        return (
          u === r ||
          u === r + "s" ||
          u.startsWith(r + " ") ||
          u.startsWith(r + " (")
        );
      });
    if (h)
      return {
        url: s.url || o,
        thumb: o,
        credit: s.credit,
        license: s.license,
        pageUrl: s.pageUrl,
        verifiedBy: `Commons category "${h}"`,
        file: l,
      };
  }
  return null;
}
async function Oe(e, n = "en") {
  const t = e.trim();
  if (!t || !/[A-Za-z]/.test(t)) return null;
  for (const a of [Ee, Ie])
    try {
      const i = await a(t);
      if (i) return i;
    } catch {}
  return null;
}
async function Re(e, n) {
  const t =
    n === "en"
      ? [
          `File:En-us-${e}.ogg`,
          `File:En-${e}.ogg`,
          `File:LL-Q1860 (eng)-${e}.wav`,
        ]
      : [`File:Ar-${e}.ogg`, `File:LL-Q13955 (ara)-${e}.wav`];
  for (const a of t)
    try {
      const i =
          "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&titles=" +
          encodeURIComponent(a) +
          "&prop=imageinfo&iiprop=url%7Cmime",
        s = await x(i, { service: "النطق", retries: 0 }),
        o = Object.values(s.query?.pages ?? {}),
        l = o[0]?.imageinfo?.[0];
      if (l?.url && !/missing/i.test(o[0]?.title ?? "")) return l.url;
    } catch {}
  return null;
}
const P = {
    ا: "ألف",
    أ: "ألف",
    إ: "ألف",
    آ: "ألف",
    ب: "باء",
    ت: "تاء",
    ث: "ثاء",
    ج: "جيم",
    ح: "حاء",
    خ: "خاء",
    د: "دال",
    ذ: "ذال",
    ر: "راء",
    ز: "زاي",
    س: "سين",
    ش: "شين",
    ص: "صاد",
    ض: "ضاد",
    ط: "طاء",
    ظ: "ظاء",
    ع: "عين",
    غ: "غين",
    ف: "فاء",
    ق: "قاف",
    ك: "كاف",
    ل: "لام",
    م: "ميم",
    ن: "نون",
    ه: "هاء",
    ة: "تاء مربوطة",
    و: "واو",
    ي: "ياء",
    ى: "ألف مقصورة",
    ء: "همزة",
    ئ: "ياء همزة",
    ؤ: "واو همزة",
    لا: "لام ألف",
  },
  Be = {
    a: "ay",
    b: "bee",
    c: "see",
    d: "dee",
    e: "ee",
    f: "ef",
    g: "jee",
    h: "aitch",
    i: "eye",
    j: "jay",
    k: "kay",
    l: "el",
    m: "em",
    n: "en",
    o: "oh",
    p: "pee",
    q: "cue",
    r: "ar",
    s: "ess",
    t: "tee",
    u: "you",
    v: "vee",
    w: "double you",
    x: "ex",
    y: "why",
    z: "zed",
  },
  Te = {
    a: "a as in cat",
    b: "b as in ball",
    c: "k as in cat",
    d: "d as in dog",
    e: "e as in bed",
    f: "f as in fish",
    g: "g as in goat",
    h: "h as in hat",
    i: "i as in sit",
    j: "j as in jam",
    k: "k as in kite",
    l: "l as in leg",
    m: "m as in map",
    n: "n as in net",
    o: "o as in top",
    p: "p as in pen",
    q: "kw as in queen",
    r: "r as in red",
    s: "s as in sun",
    t: "t as in top",
    u: "u as in cup",
    v: "v as in van",
    w: "w as in wet",
    x: "ks as in box",
    y: "y as in yes",
    z: "z as in zip",
  };
function Ue(e, n) {
  const t = [];
  if (n === "ar") {
    const a = Array.from(e.trim());
    for (let i = 0; i < a.length; i++) {
      const s = a[i];
      if (/[\u064B-\u0652\u0670]/.test(s)) {
        t.length && (t[t.length - 1].char += s);
        continue;
      }
      s !== " " &&
        t.push({
          char: s,
          name: P[s] ?? s,
          sound: P[s] ?? s,
          spoken:
            s +
            (a[i + 1] && /[\u064B-\u0652\u0670]/.test(a[i + 1])
              ? a[i + 1]
              : ""),
        });
    }
    return t;
  }
  for (const a of Array.from(e.trim())) {
    if (a === " " || a === "-") continue;
    const i = a.toLowerCase();
    t.push({ char: a, name: Be[i] ?? a, sound: Te[i] ?? a, spoken: a });
  }
  return t;
}
function nt(e) {
  const n = (e.match(/[\u0600-\u06FF]/g) || []).length,
    t = (e.match(/[A-Za-z]/g) || []).length;
  return n >= t ? "ar" : "en";
}
function at(e) {
  return e
    .split(/[\n,،;؛\t•·]+/)
    .map((n) => n.replace(/^[\s\-*\d.)]+/, "").trim())
    .filter((n) => n.length > 0 && n.length <= 40)
    .filter(
      (n, t, a) =>
        a.findIndex((i) => i.toLowerCase() === n.toLowerCase()) === t,
    );
}
const it = (e) => e.replace(/[\u064B-\u0652\u0670\u0640]/g, "");
function je(e, n) {
  const t = e.trim();
  if (!t) return [];
  if (n === "en") {
    const a = t.match(
      /[^aeiouy]*[aeiouy]+(?:[^aeiouy]*$|[^aeiouy](?=[^aeiouy]))?/gi,
    );
    return a && a.join("").toLowerCase() === t.toLowerCase() ? a : [t];
  }
  return Fe(t);
}
const Le = /[\u064B-\u0652\u0670]/,
  R = /[\u064B-\u0650\u0670]/,
  q = /[\u0627\u0648\u064A\u0649]/;
function Fe(e) {
  const n = [];
  for (const i of e)
    Le.test(i) && n.length ? (n[n.length - 1] += i) : i === "ـ" || n.push(i);
  if (n.length < 3) return [e];
  const t = [];
  if (n.some((i) => R.test(i))) {
    let i = "";
    for (const s of n) {
      const o = R.test(s);
      if (!i) {
        i = s;
        continue;
      }
      const l = R.test(i);
      if (o && l) {
        (t.push(i), (i = s));
        continue;
      }
      if (q.test(s) && !o && l) {
        i += s;
        continue;
      }
      i += s;
    }
    i && t.push(i);
  } else {
    let i = "";
    for (let s = 0; s < n.length; s += 1)
      ((i += n[s]), q.test(n[s]) && s < n.length - 1 && (t.push(i), (i = "")));
    i && t.push(i);
  }
  const a = [];
  for (const i of t)
    i.replace(/[\u064B-\u0652\u0670]/g, "").length <= 1 && a.length
      ? (a[a.length - 1] += i)
      : a.push(i);
  return a.length ? a : [e];
}
const __kMap = {
  hand: "raised-hand",
  foot: "foot",
  eye: "eye",
  ear: "ear",
  nose: "nose",
  mouth: "mouth",
  arm: "flexed-biceps",
  leg: "leg",
  finger: "backhand-index-pointing-up",
  face: "smiling-face",
  tooth: "tooth",
  tongue: "tongue",
  heart: "red-heart",
  apple: "red-apple",
  banana: "banana",
  orange: "tangerine",
  grape: "grapes",
  strawberry: "strawberry",
  watermelon: "watermelon",
  lemon: "lemon",
  peach: "peach",
  pear: "pear",
  cherry: "cherries",
  tomato: "tomato",
  potato: "potato",
  carrot: "carrot",
  onion: "onion",
  garlic: "garlic",
  cucumber: "cucumber",
  corn: "ear-of-corn",
  rice: "cooked-rice",
  bread: "bread",
  cheese: "cheese-wedge",
  egg: "egg",
  milk: "glass-of-milk",
  water: "droplet",
  juice: "beverage-box",
  tea: "teacup-without-handle",
  coffee: "hot-beverage",
  honey: "honey-pot",
  salt: "salt",
  butter: "butter",
  cake: "shortcake",
  cookie: "cookie",
  chocolate: "chocolate-bar",
  "ice-cream": "ice-cream",
  soup: "pot-of-food",
  cat: "cat-face",
  dog: "dog-face",
  bird: "bird",
  fish: "fish",
  horse: "horse-face",
  cow: "cow-face",
  sheep: "ewe",
  goat: "goat",
  chicken: "chicken",
  duck: "duck",
  rabbit: "rabbit-face",
  mouse: "mouse-face",
  lion: "lion",
  tiger: "tiger-face",
  elephant: "elephant",
  monkey: "monkey-face",
  bear: "bear",
  fox: "fox",
  wolf: "wolf",
  deer: "deer",
  frog: "frog",
  snake: "snake",
  turtle: "turtle",
  spider: "spider",
  bee: "honeybee",
  butterfly: "butterfly",
  ant: "ant",
  house: "house",
  door: "door",
  window: "window",
  chair: "chair",
  bed: "bed",
  sofa: "couch-and-lamp",
  school: "school",
  book: "books",
  pen: "pen",
  pencil: "pencil",
  paper: "page-facing-up",
  bag: "backpack",
  box: "package",
  key: "key",
  clock: "alarm-clock",
  watch: "watch",
  phone: "mobile-phone",
  computer: "laptop",
  television: "television",
  radio: "radio",
  mirror: "mirror",
  cup: "cup-with-straw",
  plate: "fork-and-knife-with-plate",
  spoon: "spoon",
  fork: "fork-and-knife",
  knife: "kitchen-knife",
  pan: "shallow-pan-of-food",
  soap: "soap",
  shirt: "t-shirt",
  dress: "dress",
  trousers: "jeans",
  shoes: "running-shoe",
  socks: "socks",
  hat: "billed-cap",
  scarf: "scarf",
  gloves: "gloves",
  coat: "coat",
  sun: "sun",
  moon: "crescent-moon",
  star: "star",
  cloud: "cloud",
  rain: "cloud-with-rain",
  snow: "cloud-with-snow",
  wind: "wind-face",
  fire: "fire",
  tree: "deciduous-tree",
  flower: "blossom",
  grass: "herb",
  leaf: "maple-leaf",
  mountain: "mountain",
  sea: "water-wave",
  beach: "beach-with-umbrella",
  road: "motorway",
  city: "cityscape",
  car: "automobile",
  bus: "bus",
  train: "train",
  plane: "airplane",
  ship: "ship",
  boat: "motor-boat",
  bicycle: "bicycle",
  run: "person-running",
  walk: "person-walking",
  swim: "person-swimming",
  climb: "person-climbing",
  sleep: "sleeping-face",
  read: "open-book",
  write: "writing-hand",
  sing: "microphone",
  dance: "woman-dancing",
  play: "soccer-ball",
  laugh: "rolling-on-the-floor-laughing",
  smile: "smiling-face",
  cry: "crying-face",
  cook: "cooking",
  buy: "shopping-cart",
  drive: "automobile",
  ride: "bicycle",
  think: "thinking-face",
  happy: "grinning-face-with-smiling-eyes",
  sad: "pensive-face",
  angry: "angry-face",
  tired: "tired-face",
  sleepy: "sleepy-face",
  scared: "fearful-face",
  worried: "worried-face",
  funny: "grinning-squinting-face",
  cold: "cold-face",
  hot: "hot-face",
  good: "thumbs-up",
  bad: "thumbs-down",
  red: "red-circle",
  blue: "blue-circle",
  green: "green-circle",
  yellow: "yellow-circle",
  black: "black-circle",
  white: "white-circle",
  brown: "brown-circle",
  purple: "purple-circle",
  pink: "pink-heart",
  baby: "baby",
  boy: "boy",
  girl: "girl",
  man: "man",
  woman: "woman",
  teacher: "teacher",
  student: "student",
  farmer: "farmer",
  police: "police-officer",
  pilot: "pilot",
  artist: "artist",
  scientist: "scientist",
  doctor: "health-worker",
  nurse: "health-worker",
  morning: "sunrise",
  night: "night-with-stars",
  week: "calendar",
  month: "calendar",
  year: "calendar",
  today: "calendar",
  zebra: "zebra",
  giraffe: "giraffe",
  camel: "camel",
  penguin: "penguin",
  dolphin: "dolphin",
  whale: "whale",
  shark: "shark",
  owl: "owl",
  eagle: "eagle",
  parrot: "parrot",
  peacock: "peacock",
  kangaroo: "kangaroo",
  panda: "panda",
  koala: "koala",
  crocodile: "crocodile",
  hedgehog: "hedgehog",
  snail: "snail",
  worm: "worm",
  mosquito: "mosquito",
  beetle: "beetle",
  olive: "olive",
  mango: "mango",
  pineapple: "pineapple",
  coconut: "coconut",
  avocado: "avocado",
  pepper: "bell-pepper",
  mushroom: "mushroom",
  beans: "beans",
  candy: "candy",
  popcorn: "popcorn",
  pizza: "pizza",
  sandwich: "sandwich",
  fries: "french-fries",
  shower: "shower",
  toilet: "toilet",
  broom: "broom",
  bucket: "bucket",
  island: "desert-island",
  desert: "desert",
  volcano: "volcano",
  rainbow: "rainbow",
  lightning: "cloud-with-lightning",
  ice: "ice",
  fog: "fog",
  truck: "delivery-truck",
  taxi: "taxi",
  motorcycle: "motorcycle",
  scooter: "kick-scooter",
  helicopter: "helicopter",
  rocket: "rocket",
  tractor: "tractor",
  ambulance: "ambulance",
  ruler: "straight-ruler",
  scissors: "scissors",
  crayon: "crayon",
  notebook: "notebook",
  backpack: "backpack",
  globe: "globe-showing-americas",
  map: "world-map",
  flag: "triangular-flag",
  umbrella: "umbrella",
  square: "black-large-square",
  sunflower: "sunflower",
  rose: "rose",
  cactus: "cactus",
  salad: "green-salad",
  garden: "house-with-garden",
  hospital: "hospital",
  mosque: "mosque",
  church: "church",
  firefighter: "firefighter",
  football: "soccer-ball",
  basketball: "basketball",
  swimming: "man-swimming",
  tennis: "tennis",
  camera: "camera",
  keyboard: "keyboard",
  printer: "printer",
  kitchen: "fork-and-knife-with-plate",
  bathroom: "bathtub",
  airport: "airplane",
  pharmacy: "pill",
  bakery: "bread",
  restaurant: "fork-and-knife-with-plate",
  supermarket: "shopping-cart",
  library: "books",
  dentist: "tooth",
  headphones: "headphone",
  teeth: "tooth",
  hippo: "hippopotamus",
  ladybug: "lady-beetle",
  burger: "hamburger",
  pasta: "spaghetti",
  noodles: "steaming-bowl",
  nuts: "peanuts",
  tie: "necktie",
  jump: "person-bouncing-ball",
  quiet: "shushing-face",
  loud: "speaker-high-volume",
  taste: "tongue",
  touch: "pinched-fingers",
  stand: "person-standing",
  grandmother: "old-woman",
  grandfather: "old-man",
  friend: "handshake",
  spring: "cherry-blossom",
  summer: "sun",
  autumn: "maple-leaf",
  winter: "snowflake",
  sick: "face-with-thermometer",
  strong: "flexed-biceps",
  wheat: "sheaf-of-rice",
  sandals: "thong-sandal",
  jacket: "coat",
  listen: "ear",
  smell: "nose",
  one: "keycap-1",
  two: "keycap-2",
  three: "keycap-3",
  four: "keycap-4",
  five: "keycap-5",
  six: "keycap-6",
  seven: "keycap-7",
  eight: "keycap-8",
  nine: "keycap-9",
  ten: "keycap-10",
};
const __kNames =
  "1st-place-medal,2nd-place-medal,3rd-place-medal,a-button-blood-type,ab-button-blood-type,abacus,accordion,adhesive-bandage,admission-tickets,aerial-tramway,airplane,airplane-arrival,airplane-departure,alarm-clock,alembic,alien,alien-monster,ambulance,american-football,amphora,anatomical-heart,anchor,anger-symbol,angry-face,angry-face-with-horns,anguished-face,ant,antenna-bars,anxious-face-with-sweat,aquarius,aries,articulated-lorry,artist,artist-palette,astonished-face,astronaut,atm-sign,atom-symbol,auto-rickshaw,automobile,avocado,axe,b-button-blood-type,baby,baby-angel,baby-bottle,baby-chick,baby-symbol,back-arrow,backhand-index-pointing-down,backhand-index-pointing-left,backhand-index-pointing-right,backhand-index-pointing-up,backpack,bacon,badger,badminton,bagel,baggage-claim,baguette-bread,balance-scale,ballet-shoes,balloon,ballot-box-with-ballot,banana,banjo,bank,bar-chart,barber-pole,baseball,basket,basketball,bat,bathtub,battery,beach-with-umbrella,beaming-face-with-smiling-eyes,beans,bear,beating-heart,beaver,bed,beer-mug,beetle,bell,bell-pepper,bell-with-slash,bellhop-bell,bento-box,beverage-box,bicycle,bikini,billed-cap,biohazard,bird,birthday-cake,bison,biting-lip,black-cat,black-circle,black-flag,black-heart,black-large-square,black-nib,black-small-square,black-square-button,blackbird,blossom,blowfish,blue-book,blue-circle,blue-heart,blue-square,blueberries,boar,bomb,bone,bookmark,bookmark-tabs,books,boomerang,bottle-with-popping-cork,bouquet,bow-and-arrow,bowl-with-spoon,bowling,boxing-glove,boy,brain,bread,breast-feeding,brick,bridge-at-night,briefcase,briefs,bright-button,broccoli,broken-chain,broken-heart,broom,brown-circle,brown-heart,brown-mushroom,brown-square,bubble-tea,bubbles,bucket,bug,building-construction,bullet-train,bullseye,burrito,bus,bus-stop,bust-in-silhouette,busts-in-silhouette,butter,butterfly,cactus,calendar,call-me-hand,camel,camera,camera-with-flash,camping,cancer,candle,candy,canned-food,canoe,capricorn,card-file-box,card-index,card-index-dividers,carousel-horse,carp-streamer,carpentry-saw,carrot,castle,cat,cat-face,cat-with-tears-of-joy,cat-with-wry-smile,chains,chair,chart-decreasing,chart-increasing,chart-increasing-with-yen,check-box-with-check,check-mark,check-mark-button,cheese-wedge,chequered-flag,cherries,cherry-blossom,chess-pawn,chestnut,chicken,child,children-crossing,chipmunk,chocolate-bar,chopsticks,christmas-tree,church,cigarette,cinema,circled-m,circus-tent,cityscape,cityscape-at-dusk,cl-button,clamp,clapper-board,clapping-hands,classical-building,clinking-beer-mugs,clinking-glasses,clipboard,clockwise-vertical-arrows,closed-book,closed-mailbox-with-lowered-flag,closed-mailbox-with-raised-flag,closed-umbrella,cloud,cloud-with-lightning,cloud-with-lightning-and-rain,cloud-with-rain,cloud-with-snow,clown-face,club-suit,clutch-bag,coat,cockroach,cocktail-glass,coconut,coffin,coin,cold-face,collision,comet,compass,computer-disk,computer-mouse,confetti-ball,confounded-face,confused-face,construction,construction-worker,control-knobs,convenience-store,cook,cooked-rice,cookie,cooking,cool-button,copyright,coral,couch-and-lamp,counterclockwise-arrows-button,cow,cow-face,cowboy-hat-face,crab,crayon,credit-card,crescent-moon,cricket,cricket-game,crocodile,croissant,cross-mark,cross-mark-button,crossed-fingers,crossed-flags,crossed-swords,crown,crutch,crying-cat,crying-face,crystal-ball,cucumber,cup-with-straw,cupcake,curling-stone,curly-loop,currency-exchange,curry-rice,custard,customs,cut-of-meat,cyclone,dagger,dango,dashing-away,deciduous-tree,deer,delivery-truck,department-store,derelict-house,desert,desert-island,desktop-computer,detective,diamond-suit,diamond-with-a-dot,dim-button,disappointed-face,disguised-face,divide,diving-mask,diya-lamp,dizzy,dna,dodo,dog,dog-face,dollar-banknote,dolphin,donkey,door,dotted-line-face,dotted-six-pointed-star,double-curly-loop,double-exclamation-mark,doughnut,dove,down-arrow,down-left-arrow,down-right-arrow,downcast-face-with-sweat,downwards-button,dragon,dragon-face,dress,drooling-face,drop-of-blood,droplet,drum,duck,dumpling,dvd,e-mail,eagle,ear,ear-of-corn,ear-with-hearing-aid,egg,eggplant,eight-oclock,eight-pointed-star,eight-spoked-asterisk,eight-thirty,eject-button,electric-plug,elephant,elevator,eleven-oclock,eleven-thirty,empty-nest,end-arrow,envelope,envelope-with-arrow,euro-banknote,evergreen-tree,ewe,exclamation-question-mark,exploding-head,expressionless-face,eye,eye-in-speech-bubble,eyes,face-blowing-a-kiss,face-exhaling,face-holding-back-tears,face-in-clouds,face-savoring-food,face-screaming-in-fear,face-vomiting,face-with-diagonal-mouth,face-with-hand-over-mouth,face-with-head-bandage,face-with-medical-mask,face-with-monocle,face-with-open-eyes-and-hand-over-mouth,face-with-open-mouth,face-with-peeking-eye,face-with-raised-eyebrow,face-with-rolling-eyes,face-with-spiral-eyes,face-with-steam-from-nose,face-with-symbols-on-mouth,face-with-tears-of-joy,face-with-thermometer,face-with-tongue,face-without-mouth,factory,factory-worker,falafel,fallen-leaf,farmer,fast-down-button,fast-forward-button,fast-reverse-button,fast-up-button,fax-machine,fearful-face,feather,female-sign,ferris-wheel,ferry,field-hockey,file-cabinet,file-folder,film-frames,film-projector,fire,fire-engine,fire-extinguisher,firecracker,firefighter,fireworks,first-quarter-moon,first-quarter-moon-face,fish,fish-cake-with-swirl,fishing-pole,five-oclock,five-thirty,flag-in-hole,flamingo,flashlight,flat-shoe,flatbread,fleur-de-lis,flexed-biceps,floppy-disk,flower-playing-cards,flushed-face,flute,fly,flying-disc,flying-saucer,fog,foggy,folded-hands,folding-hand-fan,fondue,foot,footprints,fork-and-knife,fork-and-knife-with-plate,fortune-cookie,fountain,fountain-pen,four-leaf-clover,four-oclock,four-thirty,fox,framed-picture,free-button,french-fries,fried-shrimp,frog,front-facing-baby-chick,frowning-face,frowning-face-with-open-mouth,fuel-pump,full-moon,full-moon-face,funeral-urn,game-die,garlic,gear,gem-stone,gemini,ghost,ginger-root,giraffe,girl,glass-of-milk,glasses,globe-showing-americas,globe-showing-asia-australia,globe-showing-europe-africa,globe-with-meridians,gloves,glowing-star,goal-net,goat,goblin,goggles,goose,gorilla,graduation-cap,grapes,green-apple,green-book,green-circle,green-heart,green-salad,green-square,grey-heart,grimacing-face,grinning-cat,grinning-cat-with-smiling-eyes,grinning-face,grinning-face-with-big-eyes,grinning-face-with-smiling-eyes,grinning-face-with-sweat,grinning-squinting-face,growing-heart,guard,guide-dog,guitar,hair-pick,hamburger,hammer,hammer-and-pick,hammer-and-wrench,hamsa,hamster,hand-with-fingers-splayed,hand-with-index-finger-and-thumb-crossed,handbag,handshake,hatching-chick,head-shaking-horizontally,head-shaking-vertically,headphone,headstone,health-worker,hear-no-evil-monkey,heart-decoration,heart-exclamation,heart-hands,heart-on-fire,heart-suit,heart-with-arrow,heart-with-ribbon,heavy-dollar-sign,heavy-equals-sign,hedgehog,helicopter,herb,hibiscus,high-heeled-shoe,high-speed-train,high-voltage,hiking-boot,hindu-temple,hippopotamus,hole,hollow-red-circle,honey-pot,honeybee,hook,horse,horse-face,horse-racing,hospital,hot-beverage,hot-dog,hot-face,hot-pepper,hot-springs,hotel,hourglass-done,hourglass-not-done,house,house-with-garden,houses,hugging-face,hundred-points,hushed-face,hut,hyacinth,ice,ice-cream,ice-hockey,ice-skate,id-button,identification-card,inbox-tray,incoming-envelope,index-pointing-at-the-viewer,index-pointing-up,infinity,information,input-latin-letters,input-latin-lowercase,input-latin-uppercase,input-numbers,input-symbols,jack-o-lantern,japanese-acceptable-button,japanese-application-button,japanese-bargain-button,japanese-castle,japanese-congratulations-button,japanese-discount-button,japanese-dolls,japanese-free-of-charge-button,japanese-hear-button,japanese-here-button,japanese-monthly-amount-button,japanese-no-vacancy-button,japanese-not-free-of-charge-button,japanese-open-for-business-button,japanese-passing-grade-button,japanese-post-office,japanese-prohibited-button,japanese-reserved-button,japanese-secret-button,japanese-service-charge-button,japanese-symbol-for-beginner,japanese-vacancy-button,jar,jeans,jellyfish,joker,joystick,judge,kaaba,kangaroo,key,keyboard,keycap-0,keycap-1,keycap-10,keycap-2,keycap-3,keycap-4,keycap-5,keycap-6,keycap-7,keycap-8,keycap-9,keycap-asterisk,keycap-hashtag,khanda,kick-scooter,kimono,kiss-mark,kissing-cat,kissing-face,kissing-face-with-closed-eyes,kissing-face-with-smiling-eyes,kitchen-knife,kite,kiwi-fruit,knocked-out-face,knot,koala,lab-coat,label,lacrosse,ladder,lady-beetle,laptop,large-blue-diamond,large-orange-diamond,last-quarter-moon,last-quarter-moon-face,last-track-button,latin-cross,leaf-fluttering-in-wind,leafy-green,ledger,left-arrow,left-arrow-curving-right,left-facing-fist,left-luggage,left-right-arrow,left-speech-bubble,leftwards-hand,leftwards-pushing-hand,leg,lemon,leo,leopard,level-slider,libra,light-blue-heart,light-bulb,light-rail,lime,link,linked-paperclips,lion,lipstick,litter-in-bin-sign,lizard,llama,lobster,locked,locked-with-key,locked-with-pen,locomotive,lollipop,long-drum,lotion-bottle,lotus,loudly-crying-face,loudspeaker,love-hotel,love-letter,love-you-gesture,low-battery,luggage,lungs,lying-face,magic-wand,magnet,magnifying-glass-tilted-left,magnifying-glass-tilted-right,mahjong-red-dragon,male-sign,mammoth,man,man-artist,man-astronaut,man-bald,man-beard,man-biking,man-blonde-hair,man-bouncing-ball,man-bowing,man-cartwheeling,man-climbing,man-construction-worker,man-cook,man-curly-hair,man-dancing,man-deaf,man-detective,man-elf,man-facepalming,man-factory-worker,man-fairy,man-farmer,man-feeding-baby,man-firefighter,man-frowning,man-genie,man-gesturing-no,man-gesturing-ok,man-getting-haircut,man-getting-massage,man-golfing,man-guard,man-health-worker,man-in-lotus-position,man-in-manual-wheelchair,man-in-manual-wheelchair-facing-right,man-in-motorized-wheelchair,man-in-motorized-wheelchair-facing-right,man-in-steamy-room,man-in-tuxedo,man-judge,man-juggling,man-kneeling,man-kneeling-facing-right,man-lifting-weights,man-mage,man-mechanic,man-merpeople,man-mountain-biking,man-office-worker,man-pilot,man-playing-handball,man-playing-water-polo,man-police-officer,man-pouting,man-raising-hand,man-red-hair,man-rowing-boat,man-running,man-running-facing-right,man-scientist,man-shrugging,man-singer,man-standing,man-student,man-superhero,man-supervillain,man-surfing,man-swimming,man-teacher,man-technologist,man-tipping-hand,man-vampire,man-walking,man-walking-facing-right,man-wearing-turban,man-white-hair,man-with-bunny-ears,man-with-veil,man-with-white-cane,man-with-white-cane-facing-right,man-wrestling,man-zombie,mango,mans-shoe,mantelpiece-clock,manual-wheelchair,map-of-japan,maple-leaf,maracas,martial-arts-uniform,mate,meat-on-bone,mechanic,mechanical-arm,mechanical-leg,medical-symbol,megaphone,melon,melting-face,memo,mending-heart,menorah,mens-room,metro,microbe,microphone,microscope,middle-finger,military-helmet,military-medal,milky-way,minibus,minus,mirror,mirror-ball,moai,mobile-phone,mobile-phone-off,mobile-phone-with-arrow,money-bag,money-mouth-face,money-with-wings,monkey,monkey-face,monorail,moon-cake,moon-viewing-ceremony,moose,mosque,mosquito,motor-boat,motor-scooter,motorcycle,motorized-wheelchair,motorway,mount-fuji,mountain,mountain-cableway,mountain-railway,mouse,mouse-face,mouse-trap,mouth,movie-camera,mrs-claus,multiply,mushroom,musical-keyboard,musical-note,musical-notes,musical-score,muted-speaker,mx-claus,nail-polish,name-badge,national-park,nauseated-face,nazar-amulet,necktie,nerd-face,nest-with-eggs,nesting-dolls,neutral-face,new-button,new-moon,new-moon-face,newspaper,next-track-button,ng-button,night-with-stars,nine-oclock,nine-thirty,ninja,no-bicycles,no-entry,no-littering,no-mobile-phones,no-one-under-eighteen,no-pedestrians,no-smoking,non-potable-water,nose,notebook,notebook-with-decorative-cover,nut-and-bolt,o-button-blood-type,octopus,oden,office-building,office-worker,ogre,oil-drum,ok-button,ok-hand,old-key,old-man,old-woman,older-person,olive,om,on-arrow,oncoming-automobile,oncoming-bus,oncoming-fist,oncoming-police-car,oncoming-taxi,one-oclock,one-piece-swimsuit,one-thirty,onion,open-book,open-file-folder,open-hands,open-mailbox-with-lowered-flag,open-mailbox-with-raised-flag,ophiuchus,optical-disk,orange-book,orange-circle,orange-heart,orange-square,orangutan,orthodox-cross,otter,outbox-tray,owl,ox,oyster,p-button,package,page-facing-up,page-with-curl,pager,paintbrush,palm-down-hand,palm-tree,palm-up-hand,palms-up-together,pancakes,panda,paperclip,parachute,parrot,part-alternation-mark,party-popper,partying-face,passenger-ship,passport-control,pause-button,paw-prints,pea-pod,peace-symbol,peach,peacock,peanuts,pear,pen,pencil,penguin,pensive-face,people-hugging,performing-arts,persevering-face,person,person-bald,person-beard,person-biking,person-blonde-hair,person-bouncing-ball,person-bowing,person-cartwheeling,person-climbing,person-curly-hair,person-deaf,person-elf,person-facepalming,person-fairy,person-feeding-baby,person-fencing,person-frowning,person-genie,person-gesturing-no,person-gesturing-ok,person-getting-haircut,person-getting-massage,person-golfing,person-in-bed,person-in-lotus-position,person-in-manual-wheelchair,person-in-manual-wheelchair-facing-right,person-in-motorized-wheelchair,person-in-motorized-wheelchair-facing-right,person-in-steamy-room,person-in-suit-levitating,person-in-tuxedo,person-juggling,person-kneeling,person-kneeling-facing-right,person-lifting-weights,person-mage,person-merpeople,person-mountain-biking,person-playing-handball,person-playing-water-polo,person-pouting,person-raising-hand,person-red-hair,person-rowing-boat,person-running,person-running-facing-right,person-shrugging,person-standing,person-superhero,person-supervillain,person-surfing,person-swimming,person-taking-bath,person-tipping-hand,person-vampire,person-walking,person-walking-facing-right,person-wearing-turban,person-white-hair,person-with-bunny-ears,person-with-crown,person-with-skullcap,person-with-veil,person-with-white-cane,person-with-white-cane-facing-right,person-wrestling,person-zombie,petri-dish,phoenix-bird,piata,pick,pickup-truck,pie,pig,pig-face,pig-nose,pile-of-poo,pill,pilot,pinched-fingers,pinching-hand,pine-decoration,pineapple,ping-pong,pink-heart,pirate-flag,pisces,pizza,placard,place-of-worship,play-button,play-or-pause-button,playground-slide,pleading-face,plunger,plus,polar-bear,police-car,police-officer,poodle,pool-8-ball,popcorn,post-office,postal-horn,postbox,pot-of-food,potable-water,potato,potted-plant,poultry-leg,pound-banknote,pouring-liquid,pouting-cat,pouting-face,prayer-beads,pregnant-man,pregnant-person,pregnant-woman,pretzel,prince,princess,printer,prohibited,purple-circle,purple-heart,purple-square,purse,pushpin,puzzle-piece,rabbit,rabbit-face,raccoon,racing-car,radio,radio-button,radioactive,railway-car,railway-track,rainbow,rainbow-flag,raised-back-of-hand,raised-fist,raised-hand,raising-hands,ram,rat,razor,receipt,record-button,recycling-symbol,red-apple,red-circle,red-envelope,red-exclamation-mark,red-heart,red-paper-lantern,red-question-mark,red-square,red-triangle,red-triangle-pointed-down,registered,relieved-face,reminder-ribbon,repeat-button,repeat-single-button,rescue-workers-helmet,restroom,reverse-button,revolving-hearts,rhinoceros,ribbon,rice-ball,rice-cracker,right-anger-bubble,right-arrow,right-arrow-curving-down,right-arrow-curving-left,right-arrow-curving-up,right-facing-fist,rightwards-hand,rightwards-pushing-hand,ring,ring-buoy,ringed-planet,roasted-sweet-potato,robot,rock,rocket,roll-of-paper,rolled-up-newspaper,roller-coaster,roller-skate,rolling-on-the-floor-laughing,rooster,rose,rosette,round-pushpin,rugby-football,running-shirt,running-shoe,sad-but-relieved-face,safety-pin,safety-vest,sagittarius,sailboat,sake,salt,saluting-face,sandwich,santa-claus,sari,satellite,satellite-antenna,sauropod,saxophone,scarf,school,scientist,scissors,scorpio,scorpion,screwdriver,scroll,seal,seat,see-no-evil-monkey,seedling,selfie,service-dog,seven-oclock,seven-thirty,sewing-needle,shaking-face,shallow-pan-of-food,shamrock,shark,shaved-ice,sheaf-of-rice,shield,shinto-shrine,ship,shooting-star,shopping-bags,shopping-cart,shortcake,shorts,shower,shrimp,shuffle-tracks-button,shushing-face,sign-of-the-horns,singer,six-oclock,six-thirty,skateboard,skier,skis,skull,skull-and-crossbones,skunk,sled,sleeping-face,sleepy-face,slightly-frowning-face,slightly-smiling-face,slot-machine,sloth,small-airplane,small-blue-diamond,small-orange-diamond,smiling-cat-with-heart-eyes,smiling-face,smiling-face-with-halo,smiling-face-with-heart-eyes,smiling-face-with-hearts,smiling-face-with-horns,smiling-face-with-smiling-eyes,smiling-face-with-sunglasses,smiling-face-with-tear,smirking-face,snail,snake,sneezing-face,snow-capped-mountain,snowboarder,snowflake,snowman,snowman-without-snow,soap,soccer-ball,socks,soft-ice-cream,softball,soon-arrow,sos-button,spade-suit,spaghetti,sparkle,sparkler,sparkles,sparkling-heart,speak-no-evil-monkey,speaker-high-volume,speaker-low-volume,speaking-head,speech-balloon,speedboat,spider,spider-web,spiral-calendar,spiral-notepad,spiral-shell,sponge,spoon,sport-utility-vehicle,sports-medal,spouting-whale,squid,squinting-face-with-tongue,stadium,star,star-and-crescent,star-of-david,star-struck,station,statue-of-liberty,steaming-bowl,stethoscope,stop-button,stop-sign,stopwatch,straight-ruler,strawberry,student,studio-microphone,stuffed-flatbread,sun,sun-behind-cloud,sun-behind-large-cloud,sun-behind-rain-cloud,sun-behind-small-cloud,sun-with-face,sunflower,sunglasses,sunrise,sunrise-over-mountains,sunset,sushi,suspension-railway,swan,sweat-droplets,synagogue,syringe,t-rex,t-shirt,taco,takeout-box,tamale,tanabata-tree,tangerine,taurus,taxi,teacher,teacup-without-handle,teapot,tear-off-calendar,technologist,teddy-bear,telephone,telephone-receiver,telescope,television,ten-oclock,ten-thirty,tennis,tent,test-tube,thermometer,thinking-face,thong-sandal,thought-balloon,thread,three-oclock,three-thirty,thumbs-down,thumbs-up,ticket,tiger,tiger-face,timer-clock,tired-face,toilet,tokyo-tower,tomato,tongue,toolbox,tooth,toothbrush,top-arrow,top-hat,tornado,trackball,tractor,trade-mark,train,tram,tram-car,transgender-flag,transgender-symbol,triangular-flag,triangular-ruler,trident-emblem,troll,trolleybus,trophy,tropical-drink,tropical-fish,trumpet,tulip,tumbler-glass,turkey,turtle,twelve-oclock,twelve-thirty,two-hearts,two-hump-camel,two-oclock,two-thirty,umbrella,umbrella-on-ground,umbrella-with-rain-drops,unamused-face,unicorn,unlocked,up-arrow,up-button,up-down-arrow,up-left-arrow,up-right-arrow,upside-down-face,upwards-button,vibration-mode,victory-hand,video-camera,video-game,videocassette,violin,virgo,volcano,volleyball,vs-button,vulcan-salute,waffle,waning-crescent-moon,waning-gibbous-moon,warning,wastebasket,watch,water-buffalo,water-closet,water-pistol,water-wave,watermelon,waving-hand,wavy-dash,waxing-crescent-moon,waxing-gibbous-moon,weary-cat,weary-face,wedding,whale,wheel,wheel-of-dharma,wheelchair-symbol,white-cane,white-circle,white-exclamation-mark,white-flag,white-flower,white-heart,white-large-square,white-question-mark,white-small-square,white-square-button,wilted-flower,wind-chime,wind-face,window,wine-glass,wing,winking-face,winking-face-with-tongue,wireless,wolf,woman,woman-artist,woman-astronaut,woman-bald,woman-beard,woman-biking,woman-blonde-hair,woman-bouncing-ball,woman-bowing,woman-cartwheeling,woman-climbing,woman-construction-worker,woman-cook,woman-curly-hair,woman-dancing,woman-deaf,woman-detective,woman-elf,woman-facepalming,woman-factory-worker,woman-fairy,woman-farmer,woman-feeding-baby,woman-firefighter,woman-frowning,woman-genie,woman-gesturing-no,woman-gesturing-ok,woman-getting-haircut,woman-getting-massage,woman-golfing,woman-guard,woman-health-worker,woman-in-lotus-position,woman-in-manual-wheelchair,woman-in-manual-wheelchair-facing-right,woman-in-motorized-wheelchair,woman-in-motorized-wheelchair-facing-right,woman-in-steamy-room,woman-in-tuxedo,woman-judge,woman-juggling,woman-kneeling,woman-kneeling-facing-right,woman-lifting-weights,woman-mage,woman-mechanic,woman-merpeople,woman-mountain-biking,woman-office-worker,woman-pilot,woman-playing-handball,woman-playing-water-polo,woman-police-officer,woman-pouting,woman-raising-hand,woman-red-hair,woman-rowing-boat,woman-running,woman-running-facing-right,woman-scientist,woman-shrugging,woman-singer,woman-standing,woman-student,woman-superhero,woman-supervillain,woman-surfing,woman-swimming,woman-teacher,woman-technologist,woman-tipping-hand,woman-vampire,woman-walking,woman-walking-facing-right,woman-wearing-turban,woman-white-hair,woman-with-bunny-ears,woman-with-headscarf,woman-with-veil,woman-with-white-cane,woman-with-white-cane-facing-right,woman-wrestling,woman-zombie,womans-boot,womans-clothes,womans-hat,womans-sandal,womens-room,wood,woozy-face,world-map,worm,worried-face,wrapped-gift,wrench,writing-hand,x-ray,yarn,yawning-face,yellow-circle,yellow-heart,yellow-square,yen-banknote,yin-yang,yo-yo,zany-face,zebra,zipper-mouth-face,zzz".split(
    ",",
  );
const __kCredit = "رسوم Fluent Emoji من Microsoft";
function __kNorm(e) {
  return String(e ?? "")
    .toLowerCase()
    .replace(/[\u2019']/g, "")
    .replace(/[^a-z\u0600-\u06FF -]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
function __kPick(e) {
  const w = __kNorm(e);
  if (!w) return null;
  const c = [w];
  if (w.length > 3 && w.endsWith("s")) c.push(w.slice(0, -1));
  if (w.length > 4 && w.endsWith("es")) c.push(w.slice(0, -2));
  for (const q of c)
    if (Object.prototype.hasOwnProperty.call(__kMap, q))
      return { name: __kMap[q], local: !0 };
  for (const q of c) {
    let best = "",
      bs = -1;
    for (const n of __kNames) {
      let sc = -1;
      if (n === q) sc = 100;
      else if (n.endsWith("-" + q)) sc = 90;
      else if (n.startsWith(q + "-")) sc = 70;
      else if (n.indexOf("-" + q + "-") >= 0) sc = 60;
      if (sc > 0) {
        sc -= n.split("-").length;
        if (sc > bs) {
          bs = sc;
          best = n;
        }
      }
    }
    if (best) return { name: best, local: !1 };
  }
  return null;
}
async function Me(e) {
  const n = "art:" + e.trim().toLowerCase();
  try {
    const a = await v("select payload from word_media where key = $1", [n]);
    if (a.length) return a[0].payload?.none ? null : a[0].payload;
  } catch {}
  let t = null;
  const k = __kPick(e);
  if (k) {
    const u = k.local
      ? "assets/art/" + k.name + ".svg"
      : "https://api.iconify.design/fluent-emoji-flat/" + k.name + ".svg";
    t = {
      thumb: u,
      url: u,
      credit: __kCredit,
      license: "MIT",
      pageUrl: k.local
        ? "https://github.com/microsoft/fluentui-emoji"
        : "https://icon-sets.iconify.design/fluent-emoji-flat/" + k.name + "/",
      verifiedBy: "رسمة توضيحية",
      file: k.name,
    };
  }
  if (!t) t = await Oe(e, "en").catch(() => null);
  if (t)
    try {
      await v(
        "insert into word_media (key, payload) values ($1,$2) on conflict (key) do update set payload = excluded.payload",
        [n, JSON.stringify(t)],
      );
    } catch {}
  return t;
}
function Ne(e, n, t, pos) {
  if (n !== "en") return { sentence: "", translation: "" };
  if (!t) return { sentence: "", translation: "" };
  if (pos && pos !== "اسم") return { sentence: "", translation: "" };
  if (/\s/.test(e) || /[^aeiou]s$/i.test(e)) return { sentence: "", translation: "" };
  return {
    sentence: `This is ${/^[aeiou]/i.test(e) ? "an" : "a"} ${e}.`,
    translation: `دي ${t}.`,
  };
}
async function Pe(e, n, t = "ar") {
  const a = e.trim(),
    s = await de(a, n, n === "ar" ? "en" : "ar"),
    o = n === "en" ? a : s.translation,
    l = await _e(o),
    c = l?.senses ?? [];
  let r = "";
  if (c.length) {
    const y = U(c[0], 90);
    ((r = t === "en" ? y : await O(y, "en", t).catch(() => "")), r || (r = y));
  }
  const h = [];
  for (const y of c.slice(1, 3)) {
    const E = U(y, 80),
      _ = (t === "en" ? E : await O(E, "en", t).catch(() => "")) || E;
    _ && _ !== r && !h.includes(_) && h.push(_);
  }
  let p = "",
    u = "",
    d = "none";
  if (l?.example) {
    ((p = l.example), (d = "wiktionary"));
    if (t !== "en") {
      u = await O(l.example, "en", t).catch(() => "");
      if (!u) ((p = ""), (d = "none"));
    }
  }
  if (!p) {
    const y = Ne(a, n, s.translation, Ce(l?.partOfSpeech));
    y.sentence && ((p = y.sentence), (u = y.translation), (d = "template"));
  }
  const [f, ie] = await Promise.all([Me(o), Re(a, n).catch(() => null)]);
  return {
    term: a,
    lang: n,
    translation: s.translation,
    alternatives: h,
    meaning_simple: r,
    example_sentence: p,
    example_translation: u,
    example_source: d,
    image_url: f?.thumb ?? null,
    image_credit: f ? `${f.credit} · ${f.license}` : null,
    image_page_url: f?.pageUrl ?? null,
    audio_url: ie,
    part_of_speech: Ce(l?.partOfSpeech),
    syllables: je(a, n),
    letters: Ue(a, n),
    source_url: l?.sourceUrl,
  };
}
const g = typeof window < "u" ? window.speechSynthesis : void 0;
let k = [],
  $ = null;
function st() {
  return g
    ? $ ||
        (($ = new Promise((e) => {
          const n = () => {
            ((k = g.getVoices()), k.length && e(k));
          };
          (n(),
            !k.length &&
              (g.addEventListener("voiceschanged", n, { once: !0 }),
              setTimeout(() => e(g.getVoices()), 1500)));
        })),
        $)
    : Promise.resolve([]);
}
function ne(e, n) {
  const t = k.length ? k : (g?.getVoices() ?? []);
  if (!t.length) return null;
  const a = t.filter((c) => c.lang.toLowerCase().startsWith(e));
  if (!a.length) return null;
  const i = a.filter(
      (c) => /eg|sa|arab/i.test(c.lang) || /egypt|arab/i.test(c.name),
    ),
    s = i.length ? i : a,
    o = s.find((c) =>
      /female|sara|hala|zariyah|laila|salma|samantha|karen|moira|tessa|zira/i.test(
        c.name,
      ),
    ),
    l = s.find((c) => /male|hamed|naayf|daniel|alex|fred/i.test(c.name));
  return n === "female" && o
    ? o
    : n === "male" && l
      ? l
      : n === "child"
        ? (o ?? s[0])
        : s[0];
}
function ot(e) {
  return !!ne(e);
}
function L(e, n) {
  return new Promise((t) => {
    if (!g || !e.trim()) return t();
    const a = new SpeechSynthesisUtterance(e),
      i = ne(n.lang, n.prefer);
    (i && (a.voice = i),
      (a.lang = i?.lang ?? (n.lang === "ar" ? "ar-EG" : "en-US")),
      (a.rate = n.rate ?? 0.95),
      (a.pitch = n.pitch ?? (n.prefer === "child" ? 1.35 : 1)),
      (a.volume = n.volume ?? 1));
    let s = !1;
    const o = () => {
      s || ((s = !0), t());
    };
    ((a.onend = o),
      (a.onerror = o),
      setTimeout(o, Math.max(1500, e.length * 220 + 1200)),
      g.speak(a));
  });
}
function qe() {
  try {
    g?.cancel();
  } catch {}
}
function ze() {
  try {
    g?.pause();
  } catch {}
}
function We() {
  try {
    g?.resume();
  } catch {}
}
async function rt(e, n = 120, t = { lang: "en" }, a) {
  for (let i = 0; i < e.length; i++)
    (await L(e[i].text, { ...t, lang: e[i].lang }),
      n && (await new Promise((s) => setTimeout(s, n))));
}
const lt = (e) => (e <= 5 ? 0.72 : e <= 7 ? 0.82 : e <= 9 ? 0.9 : 1);
let w = null;
const z = new Map();
async function De(e, n = 1) {
  try {
    (w || (w = new (window.AudioContext || window.webkitAudioContext)()),
      w.state === "suspended" && (await w.resume()));
    let t = z.get(e);
    if (!t) {
      const s = await fetch(e);
      if (!s.ok) return !1;
      const o = await s.arrayBuffer();
      ((t = await w.decodeAudioData(o)), z.set(e, t));
    }
    const a = w.createBufferSource(),
      i = w.createGain();
    return (
      (i.gain.value = n),
      (a.buffer = t),
      a.connect(i).connect(w.destination),
      a.start(),
      !0
    );
  } catch {
    return !1;
  }
}
async function ct(e, n) {
  return n.audioUrl && (await De(n.audioUrl, n.volume ?? 1))
    ? "recording"
    : g
      ? (await L(e, n), "voice")
      : "none";
}
const Ve = {
  calm: {
    label: "أغنية هادئة",
    tempo: 76,
    emoji: "🌙",
    desc: "إيقاع بطيء ومريح",
  },
  happy: {
    label: "أغنية مرحة",
    tempo: 108,
    emoji: "🎉",
    desc: "حماس ولحن مبهج",
  },
  clap: {
    label: "بإيقاع التصفيق",
    tempo: 100,
    emoji: "👏",
    desc: "تصفيق مع كل كلمة",
  },
  simple: {
    label: "تعليمية بسيطة",
    tempo: 88,
    emoji: "🎓",
    desc: "كلمة واحدة واضحة كل مرة",
  },
  repeat: {
    label: "تكرار الكلمات",
    tempo: 96,
    emoji: "🔁",
    desc: "تكرر الكلمة ثلاث مرات",
  },
  fast: {
    label: "سريعة للمراجعة",
    tempo: 132,
    emoji: "⚡",
    desc: "مراجعة سريعة",
  },
};
function ut(e, n, t) {
  if (!e.length) throw new Error("اختار كلمة واحدة على الأقل");
  const a = t ?? Ve[n].tempo,
    i = n === "fast" ? 4 : 8,
    s = 4,
    o = [],
    l = [];
  e.forEach((r, h) => {
    const p = s + h * i,
      u = [];
    (n === "repeat"
      ? (u.push({ beat: p + 0, kind: "word", text: r.term, lang: r.lang }),
        u.push({ beat: p + 1, kind: "word", text: r.term, lang: r.lang }),
        u.push({
          beat: p + 2,
          kind: "translation",
          text: r.translation,
          lang: r.lang === "ar" ? "en" : "ar",
        }),
        u.push({ beat: p + 3, kind: "word", text: r.term, lang: r.lang }),
        u.push({ beat: p + 4, kind: "word", text: r.term, lang: r.lang }),
        u.push({
          beat: p + 5,
          kind: "translation",
          text: r.translation,
          lang: r.lang === "ar" ? "en" : "ar",
        }))
      : n === "simple"
        ? (u.push({ beat: p + 0, kind: "word", text: r.term, lang: r.lang }),
          u.push({
            beat: p + 2,
            kind: "translation",
            text: r.translation,
            lang: r.lang === "ar" ? "en" : "ar",
          }),
          u.push({ beat: p + 4, kind: "word", text: r.term, lang: r.lang }))
        : n === "fast"
          ? (u.push({ beat: p + 0, kind: "word", text: r.term, lang: r.lang }),
            u.push({
              beat: p + 2,
              kind: "translation",
              text: r.translation,
              lang: r.lang === "ar" ? "en" : "ar",
            }))
          : (u.push({ beat: p + 0, kind: "word", text: r.term, lang: r.lang }),
            u.push({ beat: p + 2, kind: "word", text: r.term, lang: r.lang }),
            u.push({
              beat: p + 4,
              kind: "translation",
              text: r.translation,
              lang: r.lang === "ar" ? "en" : "ar",
            }),
            u.push({ beat: p + 6, kind: "word", text: r.term, lang: r.lang })),
      u.forEach((d) => o.push({ ...d, wordIndex: h })),
      l.push({ wordIndex: h, main: r.term, sub: r.translation }));
  });
  const c = s + e.length * i + 4;
  return {
    title: `أغنية ${e
      .slice(0, 3)
      .map((r) => r.term)
      .join(" و ")}`,
    style: n,
    tempo: a,
    beatsPerWord: i,
    words: e,
    events: o,
    totalBeats: c,
    lyrics: l,
  };
}
const F = (e) => 60 / e,
  W = [
    [261.63, 329.63, 392],
    [196, 246.94, 392],
    [220, 261.63, 329.63],
    [174.61, 220, 349.23],
  ];
function S(e, n, t, a, i, s, o, l) {
  const c = e.createOscillator(),
    r = e.createGain();
  ((c.type = s),
    c.frequency.setValueAtTime(t, a),
    l && c.frequency.exponentialRampToValueAtTime(Math.max(30, l), a + i * 0.9),
    r.gain.setValueAtTime(0, a),
    r.gain.linearRampToValueAtTime(o, a + Math.min(0.02, i * 0.2)),
    r.gain.exponentialRampToValueAtTime(1e-4, a + i),
    c.connect(r).connect(n),
    c.start(a),
    c.stop(a + i + 0.02));
}
function D(e, n, t, a, i, s = 1200) {
  const o = Math.max(1, Math.floor(e.sampleRate * a)),
    l = e.createBuffer(1, o, e.sampleRate),
    c = l.getChannelData(0);
  for (let u = 0; u < o; u++) c[u] = (Math.random() * 2 - 1) * (1 - u / o);
  const r = e.createBufferSource();
  r.buffer = l;
  const h = e.createBiquadFilter();
  ((h.type = "highpass"), (h.frequency.value = s));
  const p = e.createGain();
  ((p.gain.value = i), r.connect(h).connect(p).connect(n), r.start(t));
}
function ae(e, n, t, a, i, s) {
  const o = F(t.tempo),
    l = t.style === "clap" || t.style === "happy";
  for (let c = Math.floor(a); c < i; c++) {
    const r = s + (c - a) * o,
      h = Math.floor(c / 4),
      p = c % 4,
      u = W[h % W.length];
    (p === 0 &&
      (u.forEach((d, f) =>
        S(e, n, d, r, o * 3.7, "triangle", 0.055 - f * 0.008),
      ),
      S(e, n, u[0] / 2, r, o * 1.8, "sine", 0.16),
      S(e, n, u[0] / 2, r + o * 2, o * 1.8, "sine", 0.13)),
      (p === 0 || p === 2) && S(e, n, 120, r, 0.22, "sine", 0.22, 45),
      l && (p === 1 || p === 3) && D(e, n, r, 0.12, 0.09, 1400),
      D(e, n, r + o * 0.5, 0.05, 0.03, 6e3),
      p === 3 && S(e, n, u[2] * 2, r + o * 0.5, o * 0.45, "triangle", 0.06));
  }
}
class pt {
  constructor(n, t) {
    m(this, "ctx", null);
    m(this, "master", null);
    m(this, "plan");
    m(this, "startBeat", 0);
    m(this, "startedAt", 0);
    m(this, "timer", null);
    m(this, "nextEvent", 0);
    m(this, "nextBandBeat", 0);
    m(this, "onState");
    m(this, "state", {
      playing: !1,
      paused: !1,
      beat: 0,
      wordIndex: 0,
      kind: null,
    });
    m(this, "volume", 0.9);
    m(this, "tick", () => {
      const n = this.ctx;
      if (!n || !this.master) return;
      const t = F(this.plan.tempo),
        a = n.currentTime,
        i = (a - this.startedAt) / t + this.startBeat,
        s = i + 0.9;
      if (this.nextBandBeat < s) {
        const o = Math.min(this.plan.totalBeats, Math.ceil(s));
        (ae(
          n,
          this.master,
          this.plan,
          Math.max(this.nextBandBeat, i - 0.2),
          o,
          a - (i - this.nextBandBeat) * t,
        ),
          (this.nextBandBeat = o));
      }
      for (
        ;
        this.nextEvent < this.plan.events.length &&
        this.plan.events[this.nextEvent].beat <= s;
      ) {
        const o = this.plan.events[this.nextEvent],
          l = a + (o.beat - i) * t,
          c = Math.max(0, (l - a) * 1e3);
        (setTimeout(() => {
          !this.state.playing ||
            this.state.paused ||
            (L(o.text, {
              lang: o.lang,
              rate:
                this.plan.style === "fast"
                  ? 1.15
                  : this.plan.style === "calm"
                    ? 0.85
                    : 0.98,
              prefer: "child",
            }),
            (this.state = {
              ...this.state,
              wordIndex: o.wordIndex,
              kind: o.kind,
            }),
            this.onState({ ...this.state }));
        }, c),
          this.nextEvent++);
      }
      if (
        ((this.state = { ...this.state, beat: i }),
        this.onState({ ...this.state }),
        i >= this.plan.totalBeats)
      ) {
        (this.stop(),
          this.onState({
            playing: !1,
            paused: !1,
            beat: this.plan.totalBeats,
            wordIndex: this.plan.words.length - 1,
            kind: null,
          }));
        return;
      }
    });
    ((this.plan = n), (this.onState = t));
  }
  ensureCtx() {
    return (
      this.ctx ||
        ((this.ctx = new (window.AudioContext || window.webkitAudioContext)()),
        (this.master = this.ctx.createGain()),
        (this.master.gain.value = this.volume),
        this.master.connect(this.ctx.destination)),
      this.ctx
    );
  }
  async play(n = 0) {
    const t = this.ensureCtx();
    (t.state === "suspended" && (await t.resume()),
      (this.startBeat = n),
      (this.startedAt = t.currentTime),
      (this.nextEvent = this.plan.events.findIndex((a) => a.beat >= n)),
      this.nextEvent < 0 && (this.nextEvent = this.plan.events.length),
      (this.nextBandBeat = n),
      (this.state = {
        playing: !0,
        paused: !1,
        beat: n,
        wordIndex: 0,
        kind: null,
      }),
      this.onState({ ...this.state }),
      (this.timer = window.setInterval(this.tick, 100)),
      this.tick());
  }
  pause() {
    this.state.playing &&
      ((this.state = { ...this.state, paused: !0 }),
      this.onState({ ...this.state }),
      this.ctx?.suspend(),
      ze());
  }
  async resume() {
    !this.state.playing ||
      !this.state.paused ||
      ((this.state = { ...this.state, paused: !1 }),
      this.onState({ ...this.state }),
      await this.ctx?.resume(),
      We());
  }
  stop() {
    (this.timer && window.clearInterval(this.timer),
      (this.timer = null),
      qe(),
      (this.state = {
        playing: !1,
        paused: !1,
        beat: 0,
        wordIndex: 0,
        kind: null,
      }),
      this.onState({ ...this.state }));
    try {
      this.ctx?.close();
    } catch {}
    ((this.ctx = null), (this.master = null));
  }
  setVolume(n) {
    ((this.volume = n), this.master && (this.master.gain.value = n));
  }
  seekToWord(n) {
    const t = this.plan.events.find((i) => i.wordIndex === n),
      a = this.state.playing;
    (this.stop(),
      a
        ? this.play(t ? t.beat : 0)
        : this.onState({
            playing: !1,
            paused: !1,
            beat: t?.beat ?? 0,
            wordIndex: n,
            kind: null,
          }));
  }
}
async function ht(e) {
  const t = F(e.tempo) * e.totalBeats + 0.6,
    a = new OfflineAudioContext(1, Math.ceil(22050 * t), 22050),
    i = a.createGain();
  ((i.gain.value = 0.9),
    i.connect(a.destination),
    ae(a, i, e, 0, e.totalBeats, 0));
  const s = await a.startRendering();
  return Ge(s);
}
function Ge(e) {
  const n = e.numberOfChannels,
    t = e.length * n * 2 + 44,
    a = new ArrayBuffer(t),
    i = new DataView(a),
    s = (c, r) => {
      for (let h = 0; h < r.length; h++) i.setUint8(c + h, r.charCodeAt(h));
    };
  (s(0, "RIFF"),
    i.setUint32(4, t - 8, !0),
    s(8, "WAVE"),
    s(12, "fmt "),
    i.setUint32(16, 16, !0),
    i.setUint16(20, 1, !0),
    i.setUint16(22, n, !0),
    i.setUint32(24, e.sampleRate, !0),
    i.setUint32(28, e.sampleRate * n * 2, !0),
    i.setUint16(32, n * 2, !0),
    i.setUint16(34, 16, !0),
    s(36, "data"),
    i.setUint32(40, t - 44, !0));
  const o = Array.from({ length: n }, (c, r) => e.getChannelData(r));
  let l = 44;
  for (let c = 0; c < e.length; c++)
    for (let r = 0; r < n; r++) {
      const h = Math.max(-1, Math.min(1, o[r][c]));
      (i.setInt16(l, h < 0 ? h * 32768 : h * 32767, !0), (l += 2));
    }
  return new Blob([a], { type: "audio/wav" });
}
const Je = "https://kalimaty-lulu.ginasamir383.workers.dev";
async function dt(e) {
  try {
    const n = new AbortController(),
      t = setTimeout(() => n.abort(), 12e3),
      a = await fetch(Je, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang: "ar", ...e }),
        signal: n.signal,
      });
    if ((clearTimeout(t), !a.ok)) return null;
    const i = await a.json(),
      s = typeof i?.text == "string" ? i.text.trim() : "";
    return i?.ok && s ? s : null;
  } catch {
    return null;
  }
}
async function ft(e = "ar", n) {
  const t = await re({ limit: 500 });
  for (let a = 0; a < t.length; a += 1) {
    const i = t[a];
    try {
      const s = await Pe(i.term, i.lang, e),
        __f =
          /^[يتأن]\u064F/.test(String(i.translation ?? "")) &&
          s.translation &&
          s.translation !== i.translation
            ? s.translation
            : null;
      if (!s.meaning_simple && !__f) {
        n?.(a + 1, t.length);
        continue;
      }
      await le(i.id, {
        meaning_simple: s.meaning_simple || null,
        example_sentence: s.example_sentence || null,
        example_translation: s.example_translation || null,
        image_url: s.image_url,
        image_credit: s.image_credit,
        alt_meanings: s.alternatives,
        audio_url: s.audio_url,
        translation: __f,
      });
    } catch {}
    (n?.(a + 1, t.length), await new Promise((s) => setTimeout(s, 400)));
  }
  return t.length;
}
export {
  Ve as S,
  tt as a,
  nt as b,
  Pe as c,
  Ye as d,
  Xe as e,
  Ue as f,
  Qe as g,
  ot as h,
  ct as i,
  L as j,
  je as k,
  st as l,
  lt as m,
  it as n,
  rt as o,
  at as p,
  ne as q,
  et as r,
  qe as s,
  ut as t,
  pt as u,
  ht as v,
  _e as w,
  dt as x,
  de as y,
  ft as z,
};
