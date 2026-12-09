import { r as t, j as e, c as os, R as ds } from "./vendor-gxHn_UGl.js";
import {
  g as ce,
  a as re,
  i as ms,
  s as me,
  b as Ne,
  c as hs,
  p as us,
  d as xs,
  e as ps,
  f as js,
  h as Ce,
  m as Oe,
  j as Ze,
  k as gs,
  S as Q,
  n as bs,
  o as oe,
  r as Ge,
  t as fs,
  v as je,
  l as te,
  w as ys,
  x as Ns,
  y as vs,
  z as ws,
  A as ks,
  B as He,
  C as Ss,
  D as pe,
  E as Cs,
  F as Ms,
  G as _s,
  H as Is,
  I as Es,
  J as Fs,
  K as Ls,
  L as he,
  M as $s,
  N as Ts,
  O as As,
  P as zs,
  Q as Bs,
  R as Ds,
} from "./db-BHL1dmcD.js";
import {
  g as Rs,
  d as Ps,
  a as Ws,
  r as Vs,
  e as Os,
  p as Zs,
  b as De,
  c as Re,
  l as Ue,
  h as ge,
  s as qe,
  f as Gs,
  i as be,
  j as G,
  k as Hs,
  m as Z,
  n as Ke,
  o as Us,
  S as le,
  q as qs,
  t as Ks,
  u as Pe,
  v as Js,
  w as ue,
  x as ve,
  y as Qs,
  z as Je,
} from "./services-C-kWTVIs.js";
(function () {
  const n = document.createElement("link").relList;
  if (n && n.supports && n.supports("modulepreload")) return;
  for (const c of document.querySelectorAll('link[rel="modulepreload"]')) l(c);
  new MutationObserver((c) => {
    for (const d of c)
      if (d.type === "childList")
        for (const i of d.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && l(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function o(c) {
    const d = {};
    return (
      c.integrity && (d.integrity = c.integrity),
      c.referrerPolicy && (d.referrerPolicy = c.referrerPolicy),
      c.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : c.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function l(c) {
    if (c.ep) return;
    c.ep = !0;
    const d = o(c);
    fetch(c.href, d);
  }
})();
const Qe = t.createContext(null),
  U = () => t.useContext(Qe),
  xe = "kalimaty.session.v1",
  We = "kalimaty.theme.v1";
function Ys({ children: s }) {
  const [n, o] = t.useState(!1),
    [l, c] = t.useState(null),
    [d, i] = t.useState(null),
    [j, w] = t.useState(null),
    [C, p] = t.useState(null),
    [u, x] = t.useState(null),
    [a, h] = t.useState(null),
    [b, g] = t.useState(localStorage.getItem(We) || "light"),
    f = (L) => {
      (document.documentElement.setAttribute("data-theme", L),
        localStorage.setItem(We, L),
        g(L));
    },
    y = t.useCallback(async () => {
      if (d)
        try {
          const [L, $] = await Promise.all([ce(), re()]);
          (x($), h(L));
        } catch (L) {
          console.warn("reload failed", L);
        }
    }, [d]),
    E = t.useCallback(async () => {
      try {
        (await ms(), f(b));
        const L = localStorage.getItem(xe);
        if (L) {
          const $ = JSON.parse(L);
          await me($.ownerId, $.childId ?? null);
          const D = await Ne();
          if (D.length) {
            const R = D.find((P) => P.id === $.childId) ?? D[0];
            (i({ ownerId: $.ownerId, email: $.email }),
              p(R),
              document.documentElement.style.setProperty(
                "--fs",
                String(R.font_scale ?? 1),
              ));
            const [S, A] = await Promise.all([ce(), re()]);
            (h(S), x(A));
          } else i({ ownerId: $.ownerId, email: $.email });
        }
      } catch (L) {
        (console.warn("boot problem", L), c(L?.message ?? String(L)));
      } finally {
        o(!0);
      }
    }, []);
  (t.useEffect(() => {
    E();
  }, []),
    t.useEffect(() => {
      (async () => {
        try {
          const L = await Rs();
          L && (await r(L));
        } catch (L) {
          w(L?.message ?? "الدخول بجوجل مكملش");
        }
      })();
    }, []));
  const M = (L, $) => {
      L
        ? localStorage.setItem(
            xe,
            JSON.stringify({
              ownerId: L.ownerId,
              email: L.email,
              childId: $?.id ?? null,
            }),
          )
        : localStorage.removeItem(xe);
    },
    v = async (L, $) => {
      const D = await js(L, $),
        S = (await Ne())[0] ?? null;
      S && (await me(D.ownerId, S.id));
      const A = { ownerId: D.ownerId, email: D.email };
      (i(A),
        p(S),
        S &&
          document.documentElement.style.setProperty(
            "--fs",
            String(S.font_scale ?? 1),
          ),
        M(A, S));
      const [P, J] = await Promise.all([ce(), re()]);
      (h(P), x(J));
    },
    N = async (L, $) => {
      const D = await ps(L, $),
        R = { ownerId: D.ownerId, email: D.email };
      (i(R), M(R, null));
    },
    r = async (L) => {
      const $ = await hs(L.email, L.uid),
        R = (await Ne())[0] ?? null;
      R && (await me($.ownerId, R.id));
      const S = { ownerId: $.ownerId, email: $.email };
      (i(S),
        p(R),
        R &&
          document.documentElement.style.setProperty(
            "--fs",
            String(R.font_scale ?? 1),
          ),
        M(S, R));
      const [A, P] = await Promise.all([ce(), re()]);
      (h(A), x(P));
    },
    B = {
      booted: n,
      bootError: l,
      session: d,
      child: C,
      stats: u,
      settings: a,
      theme: b,
      persistence: us,
      signIn: v,
      signUp: N,
      signInGoogle: async () => {
        w(null);
        const L = await Ws();
        L && (await r(L));
      },
      signInGoogleCredential: async (L) => {
        w(null);
        try {
          await r(Ps(L));
        } catch ($) {
          w($?.message ?? "الدخول بجوجل مكملش");
        }
      },
      googleError: j,
      signOut: async () => {
        (await xs(), localStorage.removeItem(xe), i(null), p(null), x(null));
      },
      setChild: async (L) => {
        (await me(d.ownerId, L.id),
          p(L),
          document.documentElement.style.setProperty(
            "--fs",
            String(L.font_scale ?? 1),
          ),
          M(d, L));
        const $ = await re();
        x($);
      },
      reload: y,
      setTheme: f,
    };
  return e.jsx(Qe.Provider, { value: B, children: s });
}
const Ve = {
  home: "M3 10.5 12 3l9 7.5M5.5 9.5V21h13V9.5",
  plus: "M12 5v14M5 12h14",
  music:
    "M9 18V6l10-2v12M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3Zm10-2a3 3 0 1 1-3-3 3 3 0 0 1 3 3Z",
  game: "M7 12h2m-1-1v2m8-1h.01M17 15h.01M6 8h12a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-1a4 4 0 0 1 4-4Z",
  review: "M3 12a9 9 0 1 0 3-6.7M3 4v5h5",
  target:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 3.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z",
  shield: "M12 3 5 6v6c0 4.2 3 7.5 7 9 4-1.5 7-4.8 7-9V6l-7-3Z",
  book: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Zm0 15A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z",
  speaker: "M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13",
  mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3",
  check: "m4 12 5 5L20 6",
  x: "M6 6l12 12M18 6 6 18",
  right: "M9 5l7 7-7 7",
  left: "M15 5l-7 7 7 7",
  play: "M7 4l13 8-13 8V4Z",
  pause: "M8 4v16M16 4v16",
  stop: "M6 6h12v12H6z",
  download: "M12 3v12m0 0 5-5m-5 5-5-5M4 21h16",
  trash: "M4 7h16M9 7V4h6v3m-8 0 1 14h8l1-14",
  edit: "M4 20h4L20 8l-4-4L4 16v4Z",
  star: "m12 3 2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L3.5 9.9 10.1 9 12 3Z",
  flame:
    "M12 3s5 4.5 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3s1-1 1-2c0-2-1-3-1-5.5Z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4.5V12l3.5 2",
  settings:
    "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8-3a8 8 0 0 0-.2-1.7l2-1.5-2-3.4-2.3 1a8 8 0 0 0-3-1.7L14 2h-4l-.5 2.6a8 8 0 0 0-3 1.7l-2.3-1-2 3.4 2 1.5A8 8 0 0 0 4 12c0 .6.1 1.2.2 1.7l-2 1.5 2 3.4 2.3-1a8 8 0 0 0 3 1.7L10 22h4l.5-2.6a8 8 0 0 0 3-1.7l2.3 1 2-3.4-2-1.5c.1-.5.2-1.1.2-1.7Z",
  sun: "M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0-4v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4",
  moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z",
  sparkles:
    "M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Zm6 10 .9 2.1L21 16l-2.1.9L18 19l-.9-2.1L15 16l2.1-.9L18 13Z",
  clap: "M8 13V6a2 2 0 1 1 4 0v5m0 0V4a2 2 0 1 1 4 0v9m0 0a4 4 0 0 1 4 4v1a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3l1.5-3",
  lock: "M6 11V8a6 6 0 1 1 12 0v3M5 11h14v10H5V11Z",
  logout: "M15 4h4v16h-4M11 8l-4 4 4 4M7 12h9",
  image:
    "M4 5h16v14H4V5Zm3 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm-3 10 5-5 4 4 3-3 4 4",
  chat: "M4 5h16v11H9l-5 4V5Z",
  grid: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z",
  chart: "M4 20V9m5 11V4m5 16v-7m5 7V7",
  eye: "M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Zm10 2.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  pen: "M3 21l4-1 13-13-3-3L4 17l-1 4Z",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  bolt: "m13 2-9 12h6l-1 8 9-12h-6l1-8Z",
  back: "M20 12H4m0 0 6-6m-6 6 6 6",
};
function _({ name: s, size: n = 22, className: o = "" }) {
  const l = Ve[s] ?? Ve.star;
  return e.jsx("svg", {
    viewBox: "0 0 24 24",
    width: n,
    height: n,
    className: o,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.9",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: e.jsx("path", { d: l }),
  });
}
function V({ size: s = 120, mood: n = "happy", className: o = "" }) {
  const l = n === "think" ? 46 : 44;
  return e.jsxs("svg", {
    viewBox: "0 0 120 130",
    width: s,
    height: s * 1.08,
    className: `lulu ${o}`,
    role: "img",
    "aria-label": "لولو المرشدة",
    children: [
      e.jsxs("defs", {
        children: [
          e.jsxs("linearGradient", {
            id: "luluBody",
            x1: "0",
            y1: "0",
            x2: "1",
            y2: "1",
            children: [
              e.jsx("stop", { offset: "0", stopColor: "#7FD8FF" }),
              e.jsx("stop", { offset: "0.55", stopColor: "#6C8BFF" }),
              e.jsx("stop", { offset: "1", stopColor: "#9B5CF6" }),
            ],
          }),
          e.jsxs("linearGradient", {
            id: "luluBelly",
            x1: "0",
            y1: "0",
            x2: "0",
            y2: "1",
            children: [
              e.jsx("stop", {
                offset: "0",
                stopColor: "#FFFFFF",
                stopOpacity: "0.95",
              }),
              e.jsx("stop", {
                offset: "1",
                stopColor: "#DDE7FF",
                stopOpacity: "0.9",
              }),
            ],
          }),
          e.jsxs("radialGradient", {
            id: "luluGlow",
            cx: "0.5",
            cy: "0.5",
            r: "0.5",
            children: [
              e.jsx("stop", {
                offset: "0",
                stopColor: "#FFD966",
                stopOpacity: "0.85",
              }),
              e.jsx("stop", {
                offset: "1",
                stopColor: "#FFD966",
                stopOpacity: "0",
              }),
            ],
          }),
        ],
      }),
      e.jsx("circle", { cx: "60", cy: "64", r: "54", fill: "url(#luluGlow)" }),
      e.jsx("path", {
        d: "M26 34c-3-11 4-18 13-16 6 1 9 6 9 12Z",
        fill: "url(#luluBody)",
      }),
      e.jsx("path", {
        d: "M94 34c3-11-4-18-13-16-6 1-9 6-9 12Z",
        fill: "url(#luluBody)",
      }),
      e.jsx("ellipse", {
        cx: "60",
        cy: "66",
        rx: "38",
        ry: "40",
        fill: "url(#luluBody)",
      }),
      e.jsx("ellipse", {
        cx: "60",
        cy: "76",
        rx: "25",
        ry: "27",
        fill: "url(#luluBelly)",
      }),
      e.jsxs("g", {
        className: "lulu-eyes",
        children: [
          e.jsx("ellipse", {
            cx: "46",
            cy: l,
            rx: "11",
            ry: "12",
            fill: "#fff",
          }),
          e.jsx("ellipse", {
            cx: "74",
            cy: l,
            rx: "11",
            ry: "12",
            fill: "#fff",
          }),
          e.jsx("circle", {
            cx: n === "think" ? 49 : 47,
            cy: l + 1,
            r: "5.2",
            fill: "#2A2350",
          }),
          e.jsx("circle", {
            cx: n === "think" ? 77 : 75,
            cy: l + 1,
            r: "5.2",
            fill: "#2A2350",
          }),
          e.jsx("circle", {
            cx: n === "think" ? 51 : 49,
            cy: l - 2,
            r: "1.9",
            fill: "#fff",
          }),
          e.jsx("circle", {
            cx: n === "think" ? 79 : 77,
            cy: l - 2,
            r: "1.9",
            fill: "#fff",
          }),
        ],
      }),
      n === "cheer"
        ? e.jsx("path", {
            d: "M52 60c3 6 13 6 16 0-2 8-14 8-16 0Z",
            fill: "#FFB03A",
          })
        : e.jsx("path", { d: "M56 60h8l-4 7Z", fill: "#FFB03A" }),
      e.jsx("path", {
        d: "M22 66c-6 6-4 16 4 19 3-7 3-14 1-19Z",
        fill: "#5B6BF0",
        opacity: "0.85",
        className: n === "cheer" ? "float" : "",
      }),
      e.jsx("path", {
        d: "M98 66c6 6 4 16-4 19-3-7-3-14-1-19Z",
        fill: "#5B6BF0",
        opacity: "0.85",
      }),
      e.jsx("path", {
        d: "M50 105v6m0 0h-6m6 0h6M70 105v6m0 0h-6m6 0h6",
        stroke: "#FFB03A",
        strokeWidth: "3",
        strokeLinecap: "round",
      }),
      e.jsx("circle", { cx: "97", cy: "30", r: "3", fill: "#FFD966" }),
      e.jsx("circle", { cx: "20", cy: "44", r: "2.2", fill: "#FFD966" }),
      e.jsx("circle", { cx: "86", cy: "18", r: "2", fill: "#FF8FB1" }),
    ],
  });
}
const Ye = t.createContext({ push: () => {} }),
  K = () => t.useContext(Ye);
function Xs({ children: s }) {
  const [n, o] = t.useState([]),
    l = t.useRef(1),
    c = t.useCallback((d, i) => {
      const j = l.current++;
      (o((w) => [...w, { id: j, text: d, tone: i }]),
        setTimeout(() => o((w) => w.filter((C) => C.id !== j)), 3600));
    }, []);
  return e.jsxs(Ye.Provider, {
    value: { push: c },
    children: [
      s,
      e.jsx("div", {
        className: "toasts",
        "aria-live": "polite",
        children: n.map((d) =>
          e.jsx(
            "div",
            {
              className: "toast",
              style:
                d.tone === "err"
                  ? { background: "#E4536B", color: "#fff" }
                  : void 0,
              children: d.text,
            },
            d.id,
          ),
        ),
      }),
    ],
  });
}
function de({ fire: s }) {
  const [n, o] = t.useState([]);
  return (
    t.useEffect(() => {
      if (!s) return;
      const l = ["#45B8F5", "#8B5CF6", "#FFC93C", "#FF7BAC", "#3ED9A4"];
      o(
        Array.from({ length: 26 }, (d, i) => ({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 0.35,
          color: l[i % l.length],
          rot: Math.random() * 360,
        })),
      );
      const c = setTimeout(() => o([]), 2e3);
      return () => clearTimeout(c);
    }, [s]),
    n.length
      ? e.jsx("div", {
          className: "confetti",
          "aria-hidden": "true",
          children: n.map((l) =>
            e.jsx(
              "i",
              {
                style: {
                  left: `${l.left}%`,
                  background: l.color,
                  animationDelay: `${l.delay}s`,
                  transform: `rotate(${l.rot}deg)`,
                },
              },
              l.id,
            ),
          ),
        })
      : null
  );
}
function Xe({ open: s, onClose: n, title: o, children: l }) {
  return (
    t.useEffect(() => {
      const c = (d) => {
        d.key === "Escape" && n();
      };
      return (
        s && window.addEventListener("keydown", c),
        () => window.removeEventListener("keydown", c)
      );
    }, [s, n]),
    s
      ? e.jsx("div", {
          className: "scrim",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": o,
          onClick: (c) => {
            c.target === c.currentTarget && n();
          },
          children: e.jsxs("div", {
            className: "sheet",
            children: [
              e.jsxs("div", {
                className: "row-between",
                style: { marginBottom: 12 },
                children: [
                  e.jsx("h3", { children: o }),
                  e.jsx("button", {
                    className: "icon-btn",
                    onClick: n,
                    "aria-label": "إغلاق",
                    children: e.jsx(_, { name: "x" }),
                  }),
                ],
              }),
              l,
            ],
          }),
        })
      : null
  );
}
function Y({ pct: s }) {
  return e.jsx("div", {
    className: "bar",
    role: "progressbar",
    "aria-valuenow": Math.round(s),
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    children: e.jsx("i", {
      style: { width: `${Math.max(0, Math.min(100, s))}%` },
    }),
  });
}
function q({ value: s, label: n, tone: o }) {
  return e.jsxs("div", {
    className: "stat",
    children: [
      e.jsx("b", { style: o ? { color: o } : void 0, children: s }),
      e.jsx("span", { children: n }),
    ],
  });
}
function et({ children: s, mood: n = "happy", size: o = 96 }) {
  return e.jsxs("div", {
    className: "lulu-row",
    children: [
      e.jsx(V, { size: o, mood: n, className: "float" }),
      e.jsx("div", { className: "lulu-bubble", children: s }),
    ],
  });
}
function es(s) {
  if (s < 60) return `${s} دقيقة`;
  const n = Math.floor(s / 60),
    o = s % 60;
  return o ? `${n} ساعة و${o} دقيقة` : `${n} ساعة`;
}
const we = [
    {
      key: "first_word",
      title: "أول كلمة",
      emoji: "🌱",
      hint: "أضف أول كلمة",
      need: (s) => s.words >= 1,
    },
    {
      key: "ten_words",
      title: "عشر كلمات",
      emoji: "🔟",
      hint: "أضف 10 كلمات",
      need: (s) => s.words >= 10,
    },
    {
      key: "twenty_words",
      title: "عشرين كلمة",
      emoji: "🎯",
      hint: "أضف 20 كلمة",
      need: (s) => s.words >= 20,
    },
    {
      key: "first_master",
      title: "أول إتقان",
      emoji: "⭐",
      hint: "أتقن كلمة واحدة",
      need: (s) => s.mastered >= 1,
    },
    {
      key: "five_master",
      title: "خمس متقنة",
      emoji: "🌟",
      hint: "أتقن 5 كلمات",
      need: (s) => s.mastered >= 5,
    },
    {
      key: "long_memory",
      title: "ذاكرة قوية",
      emoji: "🧠",
      hint: "كلمة ثبت حفظها بعد مراجعات",
      need: (s) => s.retained >= 1,
    },
    {
      key: "first_song",
      title: "مطرب صغير",
      emoji: "🎵",
      hint: "اصنع أول أغنية",
      need: (s) => s.songs >= 1,
    },
    {
      key: "three_songs",
      title: "أغاني وأغاني",
      emoji: "🎤",
      hint: "اصنع 3 أغاني",
      need: (s) => s.songs >= 3,
    },
    {
      key: "gamer",
      title: "لاعب نشيط",
      emoji: "🎮",
      hint: "العب 3 ألعاب",
      need: (s) => s.games >= 3,
    },
    {
      key: "three_days",
      title: "ثلاثة أيام",
      emoji: "🔥",
      hint: "واظب 3 أيام",
      need: (s) => s.streakDays >= 3,
    },
    {
      key: "seven_days",
      title: "أسبوع كامل",
      emoji: "🏆",
      hint: "واظب 7 أيام",
      need: (s) => s.streakDays >= 7,
    },
    {
      key: "fifty_correct",
      title: "خمسين إجابة",
      emoji: "💎",
      hint: "50 إجابة صحيحة",
      need: (s) => s.correct >= 50,
    },
  ],
  ie = [
    { name: "فراشة", emoji: "🦋", at: 0 },
    { name: "نجمة", emoji: "⭐", at: 60 },
    { name: "صاروخ", emoji: "🚀", at: 180 },
    { name: "قمر", emoji: "🌙", at: 400 },
    { name: "شمس", emoji: "☀️", at: 800 },
    { name: "تاج", emoji: "👑", at: 1500 },
  ];
function st(s) {
  let n = 0;
  ie.forEach((d, i) => {
    s >= d.at && (n = i);
  });
  const o = ie[n + 1],
    l = o ? o.at - ie[n].at : 1,
    c = o ? s - ie[n].at : 1;
  return {
    level: ie[n],
    index: n,
    next: o,
    pct: Math.min(100, Math.round((c / l) * 100)),
  };
}
function tt(s, n) {
  if (!n.length) return null;
  const o = ["review5", "song3", "game", "spell3"],
    l = [...s].reduce((i, j) => i + j.charCodeAt(0), 0),
    c = o[l % o.length],
    d = {
      review5: "راجع 5 كلمات النهاردة",
      song3: "اعمل أغنية بـ 3 كلمات",
      game: "العب لعبة واحدة",
      spell3: "اتهجّى 3 كلمات بالإيقاع",
    }[c];
  return { kind: c, label: d, target: c === "review5" ? 5 : 3 };
}
const at = [
  {
    key: "add",
    title: "أضف كلمات جديدة",
    sub: "اكتب كلمة أو قائمة كاملة",
    icon: "plus",
    bg: "linear-gradient(140deg,#45B8F5,#2A7FE0)",
  },
  {
    key: "songs",
    title: "اصنع أغنيتي",
    sub: "أغنية حقيقية بكلماتك",
    icon: "music",
    bg: "linear-gradient(140deg,#FF9BC2,#E4569B)",
  },
  {
    key: "games",
    title: "العب وتعلم",
    sub: "8 ألعاب للحفظ",
    icon: "game",
    bg: "linear-gradient(140deg,#9B7BFF,#6D3BE0)",
  },
  {
    key: "review",
    title: "راجع كلماتي",
    sub: "مراجعة على حسب ذاكرتك",
    icon: "review",
    bg: "linear-gradient(140deg,#5EE0B0,#1CA97B)",
  },
  {
    key: "review",
    title: "اختبر نفسك",
    sub: "اسأل نفسك من غير ما تبص",
    icon: "target",
    bg: "linear-gradient(140deg,#FFD766,#E39A00)",
  },
  {
    key: "words",
    title: "كلماتي",
    sub: "كل الكلمات ومستواها",
    icon: "book",
    bg: "linear-gradient(140deg,#7FD8FF,#4B7BFF)",
  },
];
function nt() {
  const { child: s, stats: n, settings: o, reload: l, session: c } = U(),
    [d, i] = t.useState([]),
    [j, w] = t.useState(0),
    [C, p] = t.useState([]),
    [u, x] = t.useState(0),
    a = K();
  t.useEffect(() => {
    (async () => {
      try {
        const [v, N, r] = await Promise.all([Ce(), Oe(), Ze(5)]);
        (i(v), w(N), p(r));
        const F = n;
        if (F) {
          const m = we
            .filter((I) => I.need(F))
            .map((I) => ({ key: I.key, title: I.title }))
            .filter((I) => !v.some((B) => B.badge_key === I.key));
          m.length &&
            (await gs(m),
            i(await Ce()),
            x(Date.now()),
            a.push(`شارة جديدة: ${m[0].title} 🎉`));
        }
      } catch (v) {
        console.warn("home stats unavailable:", v);
      }
    })();
  }, [n?.words, n?.mastered, n?.songs, n?.games]);
  const h = new Date().getHours(),
    b = h < 12 ? "صباح الخير" : h < 17 ? "نهارك سعيد" : "مساء الخير",
    g = st(n?.points ?? 0),
    f = o?.daily_limit_min ?? 20,
    y = f > 0 && j >= f;
  t.useMemo(() => tt(new Date().toDateString(), []), []);
  const E = new Set(d.map((v) => v.badge_key)),
    M = we.find((v) => !E.has(v.key));
  return y
    ? e.jsx("div", {
        className: "page-narrow stack",
        children: e.jsxs("div", {
          className: "card center stack",
          style: { alignItems: "center" },
          children: [
            e.jsx(V, { size: 120, mood: "think" }),
            e.jsx("h2", { children: "خلص وقت النهاردة 🌙" }),
            e.jsxs("p", {
              className: "muted",
              children: [
                "وليّ الأمر حدّد ",
                f,
                " دقيقة في اليوم، وأنت استخدمت ",
                j,
                " دقيقة. الكلمات محفوظة وهنكمل بكرة.",
              ],
            }),
            e.jsx("div", {
              className: "wrap-row",
              style: { justifyContent: "center" },
              children: e.jsxs("button", {
                className: "btn btn-primary",
                onClick: () => z("parent"),
                children: [e.jsx(_, { name: "shield" }), " دخول ولي الأمر"],
              }),
            }),
          ],
        }),
      })
    : e.jsxs("div", {
        className: "stack",
        style: { gap: 18 },
        children: [
          e.jsx(de, { fire: u }),
          e.jsx("section", {
            className: "hero",
            children: e.jsxs("div", {
              className: "hero-inner",
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsxs("span", {
                      className: "chip",
                      style: {
                        background: "rgba(255,255,255,.2)",
                        color: "#fff",
                      },
                      children: [
                        b,
                        " يا ",
                        s?.display_name,
                        " ",
                        s?.avatar && !/^[a-z]/.test(s.avatar) ? s.avatar : "",
                      ],
                    }),
                    e.jsx("h1", {
                      style: { marginTop: 10 },
                      children: "جاهز نلعب بالكلمات النهاردة؟",
                    }),
                    e.jsx("p", {
                      className: "lead",
                      children:
                        n && n.words > 0
                          ? `عندك ${n.words} كلمة، ${n.mastered + n.retained} منهم أتقنتهم${n.dueToday ? `، و${n.dueToday} مستنية مراجعة` : ""}.`
                          : "ابدأ بإضافة أول كلمات، وهنساعدك تحفظها بالصوت والإيقاع والأغاني.",
                    }),
                    e.jsxs("div", {
                      className: "wrap-row mt-4",
                      children: [
                        e.jsxs("button", {
                          className: "btn btn-lg",
                          style: {
                            background: "#fff",
                            color: "#4A2BAE",
                            borderColor: "transparent",
                          },
                          onClick: () =>
                            z(
                              n && n.dueToday
                                ? "review"
                                : n && n.words
                                  ? "words"
                                  : "add",
                            ),
                          children: [
                            e.jsx(_, { name: "play" }),
                            " ",
                            n && n.dueToday
                              ? "ابدأ المراجعة"
                              : "ابدأ رحلة الحفظ",
                          ],
                        }),
                        e.jsxs("button", {
                          className: "btn btn-lg",
                          style: {
                            background: "rgba(255,255,255,.18)",
                            color: "#fff",
                            borderColor: "rgba(255,255,255,.5)",
                          },
                          onClick: () => z("songs"),
                          children: [
                            e.jsx(_, { name: "music" }),
                            " اصنع أغنية",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsx("div", {
                  style: { flex: "0 0 auto" },
                  children: e.jsx(V, {
                    size: 150,
                    mood: "cheer",
                    className: "float",
                  }),
                }),
              ],
            }),
          }),
          n?.dueToday
            ? e.jsxs("div", {
                className: "card row-between",
                style: { borderColor: "var(--coral)" },
                children: [
                  e.jsxs("div", {
                    className: "row",
                    children: [
                      e.jsxs("span", {
                        className: "chip bad",
                        children: [
                          e.jsx(_, { name: "clock", size: 14 }),
                          " ",
                          n.dueToday,
                          " كلمة مستحقة",
                        ],
                      }),
                      e.jsx("span", {
                        className: "small muted",
                        children:
                          "مراجعة قصيرة دلوقتي تخلي الكلمات تثبت في الذاكرة.",
                      }),
                    ],
                  }),
                  e.jsx("button", {
                    className: "btn btn-rose btn-sm",
                    onClick: () => z("review"),
                    children: "راجع دلوقتي",
                  }),
                ],
              })
            : null,
          e.jsx("section", {
            className: "tiles",
            children: at.map((v, N) =>
              e.jsxs(
                "button",
                {
                  className: "tile",
                  onClick: () => z(v.key),
                  children: [
                    e.jsx("span", {
                      className: "ico",
                      style: { background: v.bg },
                      children: e.jsx(_, { name: v.icon }),
                    }),
                    e.jsx("b", { children: v.title }),
                    e.jsx("small", { children: v.sub }),
                  ],
                },
                N,
              ),
            ),
          }),
          e.jsxs("section", {
            className: "grid",
            style: {
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            },
            children: [
              e.jsxs("div", {
                className: "card stack",
                children: [
                  e.jsxs("div", {
                    className: "row-between",
                    children: [
                      e.jsx("h3", { children: "لوحة التقدم" }),
                      e.jsxs("span", {
                        className: "chip",
                        children: [g.level.emoji, " ", g.level.name],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "stats",
                    children: [
                      e.jsx(q, { value: n?.words ?? 0, label: "كلمة تعلمتها" }),
                      e.jsx(q, {
                        value: (n?.mastered ?? 0) + (n?.retained ?? 0),
                        label: "كلمة أتقنتها",
                        tone: "var(--ok)",
                      }),
                      e.jsx(q, {
                        value: n?.review ?? 0,
                        label: "تحتاج مراجعة",
                        tone: "var(--warn)",
                      }),
                      e.jsx(q, {
                        value: n?.streakDays ?? 0,
                        label: "أيام مواظبة",
                        tone: "var(--grape)",
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "stack",
                    style: { gap: 6 },
                    children: [
                      e.jsxs("div", {
                        className: "row-between small",
                        children: [
                          e.jsxs("span", {
                            children: [
                              "المستوى التالي: ",
                              g.next
                                ? `${g.next.emoji} ${g.next.name}`
                                : "أعلى مستوى",
                            ],
                          }),
                          e.jsxs("span", {
                            className: "muted",
                            children: [n?.points ?? 0, " نقطة"],
                          }),
                        ],
                      }),
                      e.jsx(Y, { pct: g.pct }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "row-between small muted",
                    children: [
                      e.jsxs("span", {
                        children: [
                          e.jsx(_, { name: "clock", size: 14 }),
                          " ",
                          es(j),
                          " النهاردة",
                        ],
                      }),
                      e.jsx("span", {
                        children: f ? `الحد ${f} دقيقة` : "بدون حد",
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "card stack",
                children: [
                  e.jsxs("div", {
                    className: "row-between",
                    children: [
                      e.jsx("h3", { children: "مكافآت وشارات" }),
                      e.jsxs("span", {
                        className: "chip ok",
                        children: [d.length, " شارة"],
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "wrap-row",
                    children: we.map((v) => {
                      const N = E.has(v.key);
                      return e.jsxs(
                        "span",
                        {
                          className: `chip ${N ? "ok" : ""}`,
                          title: v.hint,
                          style: { opacity: N ? 1 : 0.55 },
                          children: [
                            e.jsx("span", {
                              style: { fontSize: "1.05em" },
                              children: v.emoji,
                            }),
                            " ",
                            v.title,
                          ],
                        },
                        v.key,
                      );
                    }),
                  }),
                  M &&
                    e.jsxs("p", {
                      className: "hint",
                      children: [
                        "الشارة القادمة: ",
                        e.jsxs("b", { children: [M.emoji, " ", M.title] }),
                        " — ",
                        M.hint,
                      ],
                    }),
                ],
              }),
            ],
          }),
          e.jsxs("section", {
            className: "grid",
            style: {
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            },
            children: [
              e.jsxs("div", {
                className: "card stack",
                children: [
                  e.jsx("h3", { children: "تحدي اليوم" }),
                  e.jsx("p", {
                    className: "small muted",
                    children: C.length
                      ? `عندك ${C.length} كلمة جاهزة للمراجعة. ابدأ بواحدة بس، والباقي هينتظر.`
                      : "مافيش كلمات مستحقة دلوقتي — وقت مثالي تضيف كلمات جديدة أو تعمل أغنية.",
                  }),
                  e.jsxs("div", {
                    className: "wrap-row",
                    children: [
                      C.slice(0, 4).map((v) =>
                        e.jsx(
                          "button",
                          {
                            className: "btn btn-sm",
                            onClick: () => z("learn/" + v.id),
                            children: v.term,
                          },
                          v.id,
                        ),
                      ),
                      !C.length &&
                        e.jsxs("button", {
                          className: "btn btn-primary btn-sm",
                          onClick: () => z("add"),
                          children: [e.jsx(_, { name: "plus" }), " أضف كلمات"],
                        }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "card stack",
                children: [
                  e.jsx("h3", { children: "حالة الكلمات" }),
                  ["new", "learning", "review", "mastered", "retained"].map(
                    (v) =>
                      e.jsxs(
                        "div",
                        {
                          className: "row-between small",
                          children: [
                            e.jsx("span", { children: Q[v] }),
                            e.jsx("b", {
                              children:
                                v === "new"
                                  ? Math.max(
                                      0,
                                      (n?.words ?? 0) -
                                        (n?.learning ?? 0) -
                                        (n?.review ?? 0) -
                                        (n?.mastered ?? 0) -
                                        (n?.retained ?? 0),
                                    )
                                  : v === "learning"
                                    ? (n?.learning ?? 0)
                                    : v === "review"
                                      ? (n?.review ?? 0)
                                      : v === "mastered"
                                        ? (n?.mastered ?? 0)
                                        : (n?.retained ?? 0),
                            }),
                          ],
                        },
                        v,
                      ),
                  ),
                  e.jsxs("button", {
                    className: "btn btn-ghost btn-sm",
                    onClick: () => z("words"),
                    children: ["شوف كل الكلمات ", e.jsx(_, { name: "right" })],
                  }),
                ],
              }),
            ],
          }),
          e.jsxs(et, {
            mood: "happy",
            children: [
              e.jsx("b", { children: "نصيحة لولو:" }),
              " أحسن طريقة تحفظ كلمة إنك تسمعها، تقولها بصوتك، وتكتبها من غير ما تبص. جرّب ولو غلطت مش مشكلة — الغلط جزء من الحفظ.",
            ],
          }),
        ],
      });
}
function lt() {
  const {
      signIn: s,
      signUp: n,
      signInGoogleCredential: o,
      googleError: l,
      persistence: c,
    } = U(),
    [d, i] = t.useState("up"),
    [j, w] = t.useState(""),
    [C, p] = t.useState(""),
    [u, x] = t.useState(!1),
    [a, h] = t.useState(null),
    b = K(),
    g = t.useRef(null);
  t.useEffect(() => {
    let y = !1,
      E = 0,
      M = null;
    const v = (F) => {
        y || (M = setTimeout(N, F));
      },
      N = () => {
        if (y) return;
        const F = g.current;
        if (!F) return v(300);
        if (F.querySelector("iframe")) return;
        if (
          Vs(F, (m) => {
            o(m);
          })
        ) {
          setTimeout(() => {
            if (y) return;
            const m = g.current;
            m && (m.querySelector("iframe") || ((m.innerHTML = ""), v(400)));
          }, 1200);
          return;
        }
        ((E += 1), (E === 6 || E % 30 === 0) && Os(), v(E < 40 ? 350 : 2e3));
      };
    N();
    const r = () => {
      y || N();
    };
    return (
      window.addEventListener("pageshow", r),
      window.addEventListener("load", r),
      window.addEventListener("focus", r),
      document.addEventListener("visibilitychange", r),
      () => {
        ((y = !0),
          M && clearTimeout(M),
          window.removeEventListener("pageshow", r),
          window.removeEventListener("load", r),
          window.removeEventListener("focus", r),
          document.removeEventListener("visibilitychange", r));
      }
    );
  }, []);
  const f = async (y) => {
    (y.preventDefault(), h(null), x(!0));
    try {
      (d === "up" ? await n(j, C) : await s(j, C),
        b.push(d === "up" ? "تم إنشاء الحساب" : "أهلاً بيك تاني"));
    } catch (E) {
      h(E?.message ?? "حصل خطأ، جرّب تاني");
    } finally {
      x(!1);
    }
  };
  return e.jsx("div", {
    className: "shell",
    children: e.jsx("main", {
      className: "page wrap",
      children: e.jsxs("div", {
        style: {
          display: "grid",
          gap: 20,
          alignItems: "center",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          maxWidth: 1040,
          margin: "0 auto",
        },
        children: [
          e.jsx("div", {
            className: "hero",
            style: { minHeight: 380 },
            children: e.jsxs("div", {
              className: "hero-inner",
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsx("span", {
                      className: "chip",
                      style: {
                        background: "rgba(255,255,255,.22)",
                        color: "#fff",
                      },
                      children: "اتعلمها، غنيها، واحفظها!",
                    }),
                    e.jsx("h1", {
                      style: { marginTop: 12 },
                      children: "كَلِمَتي | Kalimaty AI",
                    }),
                    e.jsx("p", {
                      className: "lead",
                      children:
                        "منصة تفاعلية بتساعد طفلك يحفظ الكلمات العربية والإنجليزية: معنى، نطق، تهجئة بالإيقاع، أغنية، ألعاب، ومراجعة ذكية على المدى الطويل.",
                    }),
                    e.jsxs("div", {
                      className: "wrap-row mt-4",
                      children: [
                        e.jsx("span", {
                          className: "chip",
                          style: {
                            background: "rgba(255,255,255,.18)",
                            color: "#fff",
                          },
                          children: "🔊 نطق حقيقي",
                        }),
                        e.jsx("span", {
                          className: "chip",
                          style: {
                            background: "rgba(255,255,255,.18)",
                            color: "#fff",
                          },
                          children: "🎵 أغنية لكل قائمة",
                        }),
                        e.jsx("span", {
                          className: "chip",
                          style: {
                            background: "rgba(255,255,255,.18)",
                            color: "#fff",
                          },
                          children: "🧠 مراجعة متباعدة",
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsx("div", {
                  style: { flex: "0 0 auto" },
                  children: e.jsx(V, {
                    size: 150,
                    mood: "cheer",
                    className: "float",
                  }),
                }),
              ],
            }),
          }),
          e.jsxs("div", {
            className: "card",
            children: [
              e.jsxs("div", {
                className: "row",
                style: {
                  gap: 6,
                  background: "var(--cloud-2)",
                  padding: 5,
                  borderRadius: 999,
                },
                children: [
                  e.jsx("button", {
                    className: `btn ${d === "up" ? "btn-primary" : "btn-ghost"} btn-sm`,
                    style: { flex: 1 },
                    onClick: () => i("up"),
                    children: "حساب جديد",
                  }),
                  e.jsx("button", {
                    className: `btn ${d === "in" ? "btn-primary" : "btn-ghost"} btn-sm`,
                    style: { flex: 1 },
                    onClick: () => i("in"),
                    children: "تسجيل الدخول",
                  }),
                ],
              }),
              e.jsxs("form", {
                className: "stack mt-3",
                onSubmit: f,
                children: [
                  e.jsxs("div", {
                    className: "field",
                    children: [
                      e.jsx("label", {
                        htmlFor: "email",
                        children: "بريد ولي الأمر",
                      }),
                      e.jsx("input", {
                        id: "email",
                        className: "input",
                        type: "email",
                        inputMode: "email",
                        autoComplete: "email",
                        required: !0,
                        value: j,
                        onChange: (y) => w(y.target.value),
                        placeholder: "you@example.com",
                        dir: "ltr",
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "field",
                    children: [
                      e.jsx("label", {
                        htmlFor: "password",
                        children: "كلمة السر",
                      }),
                      e.jsx("input", {
                        id: "password",
                        className: "input",
                        type: "password",
                        autoComplete:
                          d === "up" ? "new-password" : "current-password",
                        required: !0,
                        minLength: 8,
                        value: C,
                        onChange: (y) => p(y.target.value),
                        placeholder: "8 حروف على الأقل",
                        dir: "ltr",
                      }),
                    ],
                  }),
                  a && e.jsx("p", { className: "err", children: a }),
                  e.jsxs("button", {
                    className: "btn btn-primary btn-lg btn-block",
                    disabled: u,
                    type: "submit",
                    children: [
                      u ? "لحظة…" : d === "up" ? "أنشئ الحساب" : "ادخل",
                      e.jsx(_, { name: "right" }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "row",
                    style: {
                      gap: 10,
                      alignItems: "center",
                      margin: "14px 0 10px",
                    },
                    children: [
                      e.jsx("div", {
                        style: {
                          flex: 1,
                          height: 1,
                          background: "var(--line)",
                        },
                      }),
                      e.jsx("span", {
                        className: "tiny muted",
                        children: "أو",
                      }),
                      e.jsx("div", {
                        style: {
                          flex: 1,
                          height: 1,
                          background: "var(--line)",
                        },
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    ref: g,
                    style: {
                      display: "flex",
                      justifyContent: "center",
                      width: "100%",
                      minHeight: 48,
                    },
                  }),
                  e.jsx("p", {
                    className: "tiny muted center",
                    style: { marginTop: 6 },
                    children: "حسابك عند جوجل بس، ومفيش كلمة سر تحفظها.",
                  }),
                  l && e.jsx("p", { className: "err center", children: l }),
                ],
              }),
              e.jsxs("p", {
                className: "hint mt-3",
                children: [
                  e.jsx(_, { name: "lock", size: 14 }),
                  " بيانات طفلك محفوظة في قاعدة بيانات على جهازك",
                  c === "memory"
                    ? " (وضع مؤقت: المتصفح مش بيسمح بالتخزين)"
                    : "، وبتفضل موجودة بعد ما تقفل الموقع",
                  ". الترجمة والصور والنطق بيتجابوا من خدمات عامة مجانية.",
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  });
}
const rt = [4, 5, 6, 7, 8, 9, 10, 11, 12],
  it = ["⭐", "🦋", "🐣", "🐬", "🦊", "🐼", "🦄", "🐢"];
function ct() {
  const { setChild: s, session: n } = U(),
    o = K(),
    [l, c] = t.useState(0),
    [d, i] = t.useState(""),
    [j, w] = t.useState("⭐"),
    [C, p] = t.useState(7),
    [u, x] = t.useState("beginner"),
    [a, h] = t.useState("ar"),
    [b, g] = t.useState("en"),
    [f, y] = t.useState(5),
    [E, M] = t.useState(!1),
    v = async () => {
      if (!d.trim()) {
        (o.push("اكتب اسم الطفل الأول", "err"), c(0));
        return;
      }
      M(!0);
      try {
        const N = await bs({
          display_name: d.trim(),
          age: C,
          native_lang: a,
          target_lang: b,
          level: u,
          daily_words: f,
          font_scale: C <= 6 ? 1.1 : 1,
          avatar: j,
        });
        (await s(N), o.push("أهلاً " + N.display_name + " 👋"), z("home"));
      } catch (N) {
        o.push(N?.message ?? "مش عارفين ننشئ الملف", "err");
      } finally {
        M(!1);
      }
    };
  return e.jsx("div", {
    className: "shell",
    children: e.jsx("main", {
      className: "page wrap",
      children: e.jsxs("div", {
        className: "page-narrow stack",
        children: [
          e.jsxs("div", {
            className: "row-between",
            children: [
              e.jsx("h2", { children: "ملف الطفل" }),
              e.jsxs("span", {
                className: "chip",
                children: ["خطوة ", l + 1, " من 3"],
              }),
            ],
          }),
          e.jsx("div", {
            className: "dots",
            children: [0, 1, 2].map((N) =>
              e.jsx("i", { className: N <= l ? "on" : "" }, N),
            ),
          }),
          e.jsxs("div", {
            className: "card stack",
            children: [
              l === 0 &&
                e.jsxs(e.Fragment, {
                  children: [
                    e.jsxs("div", {
                      className: "row",
                      children: [
                        e.jsx(V, { size: 90 }),
                        e.jsx("div", {
                          className: "lulu-bubble",
                          children:
                            "إيه اسمك؟ واختار الشكل اللي يعجبك عشان يبقى معاك في الرحلة.",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "field",
                      children: [
                        e.jsx("label", {
                          htmlFor: "kid",
                          children: "اسم الطفل أو اسم مستعار",
                        }),
                        e.jsx("input", {
                          id: "kid",
                          className: "input",
                          value: d,
                          onChange: (N) => i(N.target.value),
                          placeholder: "مثال: سارة",
                          maxLength: 24,
                          autoFocus: !0,
                        }),
                        e.jsx("span", {
                          className: "hint",
                          children:
                            "مش بنطلب اسمك الكامل ولا صور ولا مكان. الاسم المستعار كفاية.",
                        }),
                      ],
                    }),
                    e.jsx("div", {
                      className: "wrap-row",
                      children: it.map((N) =>
                        e.jsx(
                          "button",
                          {
                            className: `btn ${j === N ? "btn-primary" : ""}`,
                            style: { fontSize: 24, padding: ".3em .5em" },
                            onClick: () => w(N),
                            "aria-pressed": j === N,
                            children: N,
                          },
                          N,
                        ),
                      ),
                    }),
                  ],
                }),
              l === 1 &&
                e.jsxs(e.Fragment, {
                  children: [
                    e.jsxs("div", {
                      className: "row",
                      children: [
                        e.jsx(V, { size: 90, mood: "think" }),
                        e.jsx("div", {
                          className: "lulu-bubble",
                          children:
                            "عندك كام سنة؟ هنظبط سرعة الكلام وحجم الحروف ومستوى الألعاب على حسب عمرك.",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "field",
                      children: [
                        e.jsx("label", { children: "العمر" }),
                        e.jsx("div", {
                          className: "wrap-row",
                          children: rt.map((N) =>
                            e.jsxs(
                              "button",
                              {
                                className: `btn ${C === N ? "btn-primary" : "btn-sun"} btn-sm`,
                                onClick: () => p(N),
                                "aria-pressed": C === N,
                                children: [N, " سنين"],
                              },
                              N,
                            ),
                          ),
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "field",
                      children: [
                        e.jsx("label", { children: "المستوى الحالي" }),
                        e.jsx("div", {
                          className: "wrap-row",
                          children: [
                            ["beginner", "مبتدئ"],
                            ["intermediate", "متوسط"],
                            ["advanced", "متقدم"],
                          ].map(([N, r]) =>
                            e.jsx(
                              "button",
                              {
                                className: `btn ${u === N ? "btn-primary" : ""} btn-sm`,
                                onClick: () => x(N),
                                "aria-pressed": u === N,
                                children: r,
                              },
                              N,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              l === 2 &&
                e.jsxs(e.Fragment, {
                  children: [
                    e.jsxs("div", {
                      className: "row",
                      children: [
                        e.jsx(V, { size: 90 }),
                        e.jsx("div", {
                          className: "lulu-bubble",
                          children:
                            "آخر حاجة: إيه لغتك، وإيه اللغة اللي عايز تتعلمها؟ وكام كلمة في اليوم؟",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "field",
                      children: [
                        e.jsx("label", { children: "اللغة الأساسية" }),
                        e.jsxs("div", {
                          className: "wrap-row",
                          children: [
                            e.jsx("button", {
                              className: `btn ${a === "ar" ? "btn-primary" : ""} btn-sm`,
                              onClick: () => h("ar"),
                              children: "العربية",
                            }),
                            e.jsx("button", {
                              className: `btn ${a === "en" ? "btn-primary" : ""} btn-sm`,
                              onClick: () => h("en"),
                              children: "English",
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "field",
                      children: [
                        e.jsx("label", { children: "اللغة اللي هتتعلمها" }),
                        e.jsxs("div", {
                          className: "wrap-row",
                          children: [
                            e.jsx("button", {
                              className: `btn ${b === "en" ? "btn-primary" : ""} btn-sm`,
                              onClick: () => g("en"),
                              children: "English",
                            }),
                            e.jsx("button", {
                              className: `btn ${b === "ar" ? "btn-primary" : ""} btn-sm`,
                              onClick: () => g("ar"),
                              children: "العربية",
                            }),
                          ],
                        }),
                        a === b &&
                          e.jsx("span", {
                            className: "err",
                            children: "اختار لغتين مختلفتين",
                          }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "field",
                      children: [
                        e.jsxs("label", {
                          htmlFor: "dw",
                          children: ["عدد الكلمات في اليوم: ", f],
                        }),
                        e.jsx("input", {
                          id: "dw",
                          type: "range",
                          min: 1,
                          max: 15,
                          value: f,
                          onChange: (N) => y(Number(N.target.value)),
                        }),
                      ],
                    }),
                  ],
                }),
              e.jsxs("div", {
                className: "row-between mt-3",
                children: [
                  e.jsxs("button", {
                    className: "btn btn-ghost",
                    onClick: () => c((N) => Math.max(0, N - 1)),
                    disabled: l === 0,
                    children: [e.jsx(_, { name: "back" }), " رجوع"],
                  }),
                  l < 2
                    ? e.jsxs("button", {
                        className: "btn btn-primary",
                        onClick: () => {
                          if (l === 0 && !d.trim()) {
                            o.push("اكتب الاسم الأول", "err");
                            return;
                          }
                          c((N) => N + 1);
                        },
                        children: ["التالي ", e.jsx(_, { name: "right" })],
                      })
                    : e.jsxs("button", {
                        className: "btn btn-mint btn-lg",
                        onClick: v,
                        disabled: E || a === b,
                        children: [
                          E ? "بنحفظ…" : "يلا نبدأ",
                          " ",
                          e.jsx(_, { name: "sparkles" }),
                        ],
                      }),
                ],
              }),
            ],
          }),
          e.jsxs("p", {
            className: "hint center",
            children: [
              "الحساب: ",
              n?.email,
              " · يمكنك حذف كل البيانات في أي وقت من لوحة ولي الأمر.",
            ],
          }),
        ],
      }),
    }),
  });
}
function ot() {
  const { child: s, reload: n } = U(),
    o = K(),
    [l, c] = t.useState(""),
    [d, i] = t.useState("auto"),
    [j, w] = t.useState([]),
    [C, p] = t.useState([]),
    [u, x] = t.useState(""),
    [a, h] = t.useState(!1),
    [b, g] = t.useState("");
  t.useEffect(() => {
    oe().then((r) => p(r));
  }, []);
  const f = t.useMemo(() => Zs(l), [l]),
    y = t.useMemo(() => (l.trim() ? De(l) : "ar"), [l]),
    E = async () => {
      if (!f.length) {
        o.push("اكتب كلمة واحدة على الأقل", "err");
        return;
      }
      h(!0);
      const r = f.map((F) => ({
        term: F,
        lang: d === "auto" ? De(F) : d,
        status: "waiting",
        translation: "",
        chosen: !0,
        picked: !1,
      }));
      w(r);
      for (let F = 0; F < r.length; F++) {
        w((T) => T.map((m, I) => (I === F ? { ...m, status: "loading" } : m)));
        try {
          const T = await Re(r[F].term, r[F].lang, s?.native_lang ?? "ar");
          w((m) =>
            m.map((I, B) =>
              B === F
                ? { ...I, status: "done", info: T, translation: T.translation }
                : I,
            ),
          );
        } catch (T) {
          w((m) =>
            m.map((I, B) =>
              B === F
                ? { ...I, status: "error", error: T?.message ?? "فشل التحليل" }
                : I,
            ),
          );
        }
      }
      h(!1);
    },
    M = async (r) => {
      const F = j[r];
      w((T) =>
        T.map((m, I) =>
          I === r ? { ...m, status: "loading", error: void 0 } : m,
        ),
      );
      try {
        const T = await Re(F.term, F.lang, s?.native_lang ?? "ar");
        w((m) =>
          m.map((I, B) =>
            B === r
              ? { ...I, status: "done", info: T, translation: T.translation }
              : I,
          ),
        );
      } catch (T) {
        w((m) =>
          m.map((I, B) =>
            B === r
              ? { ...I, status: "error", error: T?.message ?? "فشل التحليل" }
              : I,
          ),
        );
      }
    },
    v = async () => {
      const r = j.filter(
        (F) => F.status === "done" && F.chosen && F.translation.trim(),
      );
      if (!r.length) {
        o.push("مافيش كلمات جاهزة للحفظ", "err");
        return;
      }
      h(!0);
      try {
        let F = u;
        if (b.trim()) {
          const m = await Ge(b.trim());
          ((F = m.id), p((I) => [...I, m]), g(""));
        }
        const T = r.map((m) => ({
          ...m.info,
          translation: m.translation.trim(),
        }));
        (await fs(s.id, T, F || null),
          await n(),
          o.push(`تم حفظ ${T.length} كلمة`),
          w([]),
          c(""),
          z("words"));
      } catch (F) {
        o.push(F?.message ?? "مش عارفين نحفظ", "err");
      } finally {
        h(!1);
      }
    },
    N = j.filter((r) => r.status === "done").length;
  return e.jsxs("div", {
    className: "stack",
    children: [
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsx("h2", { children: "أضف كلمات جديدة" }),
          e.jsxs("button", {
            className: "btn btn-ghost btn-sm",
            onClick: () => z("words"),
            children: [e.jsx(_, { name: "book" }), " كلماتي"],
          }),
        ],
      }),
      e.jsxs("div", {
        className: "card stack",
        children: [
          e.jsxs("div", {
            className: "row",
            children: [
              e.jsx(V, { size: 80 }),
              e.jsx("div", {
                className: "lulu-bubble",
                children:
                  "اكتب كلمة أو قائمة كلمات (عربي أو إنجليزي)، وأنا هجيب الترجمة والمعنى والصورة والنطق.",
              }),
            ],
          }),
          e.jsxs("div", {
            className: "field",
            children: [
              e.jsx("label", { htmlFor: "words", children: "الكلمات" }),
              e.jsx("textarea", {
                id: "words",
                className: "textarea",
                value: l,
                onChange: (r) => c(r.target.value),
                placeholder: `apple
book
beautiful
تفاحة
مدرسة`,
                dir: "auto",
              }),
              e.jsxs("span", {
                className: "hint",
                children: [
                  "كل كلمة في سطر، أو مفصولة بفاصلة. اللغة المكتشفة: ",
                  e.jsx("b", { children: y === "ar" ? "عربية" : "إنجليزية" }),
                  f.length ? ` · ${f.length} كلمة` : "",
                ],
              }),
            ],
          }),
          e.jsxs("div", {
            className: "field",
            children: [
              e.jsx("label", { children: "لغة الكلمات" }),
              e.jsx("div", {
                className: "wrap-row",
                children: [
                  ["auto", "اكتشاف تلقائي"],
                  ["en", "إنجليزي"],
                  ["ar", "عربي"],
                ].map(([r, F]) =>
                  e.jsx(
                    "button",
                    {
                      className: `btn btn-sm ${d === r ? "btn-primary" : ""}`,
                      onClick: () => i(r),
                      "aria-pressed": d === r,
                      children: F,
                    },
                    r,
                  ),
                ),
              }),
            ],
          }),
          e.jsxs("button", {
            className: "btn btn-primary btn-lg",
            onClick: E,
            disabled: a || !f.length,
            children: [
              a ? "بنجهز الكلمات…" : "حلّل الكلمات",
              " ",
              e.jsx(_, { name: "sparkles" }),
            ],
          }),
        ],
      }),
      j.length > 0 &&
        e.jsxs("div", {
          className: "stack",
          children: [
            j.map((r, F) =>
              e.jsx(
                "div",
                {
                  className: "card",
                  children: e.jsxs("div", {
                    className: "row-between",
                    style: { alignItems: "flex-start", gap: 12 },
                    children: [
                      e.jsxs("div", {
                        style: { flex: 1, minWidth: 0 },
                        children: [
                          e.jsxs("div", {
                            className: "row",
                            style: { gap: 8, flexWrap: "wrap" },
                            children: [
                              e.jsx("b", {
                                style: {
                                  fontFamily: "var(--font-display)",
                                  fontSize: "1.15rem",
                                },
                                dir: r.lang === "ar" ? "rtl" : "ltr",
                                children: r.term,
                              }),
                              e.jsx("span", {
                                className: "chip",
                                children: r.lang === "ar" ? "عربي" : "EN",
                              }),
                              r.info?.part_of_speech &&
                                e.jsx("span", {
                                  className: "chip",
                                  children: r.info.part_of_speech,
                                }),
                              r.status === "loading" &&
                                e.jsx("span", {
                                  className: "chip warn",
                                  children: "بنجهز…",
                                }),
                              r.status === "error" &&
                                e.jsx("span", {
                                  className: "chip bad",
                                  children: "خطأ",
                                }),
                            ],
                          }),
                          r.status === "error" &&
                            e.jsxs("div", {
                              className: "stack mt-2",
                              style: { gap: 6 },
                              children: [
                                e.jsx("p", {
                                  className: "err",
                                  children: r.error,
                                }),
                                e.jsx("button", {
                                  className: "btn btn-sm",
                                  onClick: () => M(F),
                                  children: "أعد المحاولة",
                                }),
                              ],
                            }),
                          r.status === "done" &&
                            r.info &&
                            e.jsxs("div", {
                              className: "stack mt-2",
                              style: { gap: 8 },
                              children: [
                                e.jsxs("div", {
                                  className: "field",
                                  children: [
                                    e.jsx("label", {
                                      htmlFor: `tr-${F}`,
                                      children: "الترجمة",
                                    }),
                                    e.jsx("input", {
                                      id: `tr-${F}`,
                                      className: "input",
                                      value: r.translation,
                                      dir: r.lang === "ar" ? "ltr" : "rtl",
                                      onChange: (T) =>
                                        w((m) =>
                                          m.map((I, B) =>
                                            B === F
                                              ? {
                                                  ...I,
                                                  translation: T.target.value,
                                                }
                                              : I,
                                          ),
                                        ),
                                    }),
                                  ],
                                }),
                                r.info.alternatives.length > 0 &&
                                  e.jsxs("details", {
                                    className: "card-flat",
                                    children: [
                                      e.jsx("summary", {
                                        className: "small",
                                        children: e.jsx("b", {
                                          children:
                                            "معاني تانية للكلمة (اختياري)",
                                        }),
                                      }),
                                      e.jsx("p", {
                                        className: "tiny muted",
                                        children:
                                          "المعنى اللي فوق هو اللي الطفل بيقابله أول مرة. دي معاني تانية صحيحة، بس مش محتاجة تتحفظ دلوقتي.",
                                      }),
                                      e.jsx("div", {
                                        className: "wrap-row",
                                        style: { marginTop: 8 },
                                        children: r.info.alternatives.map((T) =>
                                          e.jsx(
                                            "span",
                                            { className: "chip", children: T },
                                            T,
                                          ),
                                        ),
                                      }),
                                    ],
                                  }),
                                r.info.meaning_simple &&
                                  e.jsxs("p", {
                                    className: "small",
                                    children: [
                                      e.jsx("b", { children: "المعنى:" }),
                                      " ",
                                      r.info.meaning_simple,
                                    ],
                                  }),
                                r.info.example_sentence &&
                                  e.jsxs("p", {
                                    className: "small muted",
                                    children: [
                                      e.jsxs("b", {
                                        children: [
                                          "مثال",
                                          r.info.example_source === "template"
                                            ? " بسيط"
                                            : "",
                                          ":",
                                        ],
                                      }),
                                      " ",
                                      r.info.example_sentence,
                                      r.info.example_translation
                                        ? ` — ${r.info.example_translation}`
                                        : "",
                                    ],
                                  }),
                                r.info.image_credit &&
                                  e.jsxs("p", {
                                    className: "tiny muted",
                                    children: ["صورة: ", r.info.image_credit],
                                  }),
                              ],
                            }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "stack",
                        style: { alignItems: "center", gap: 6 },
                        children: [
                          r.info?.image_url &&
                            e.jsx("div", {
                              style: {
                                width: 84,
                                height: 84,
                                borderRadius: 16,
                                overflow: "hidden",
                                background: "var(--cloud-2)",
                                display: "grid",
                                placeItems: "center",
                              },
                              children: e.jsx("img", {
                                src: r.info.image_url,
                                alt: "",
                                style: {
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                },
                                loading: "lazy",
                              }),
                            }),
                          e.jsx("button", {
                            className: "btn btn-ghost btn-sm",
                            onClick: () =>
                              w((T) => T.filter((m, I) => I !== F)),
                            "aria-label": `حذف ${r.term}`,
                            children: e.jsx(_, { name: "trash", size: 16 }),
                          }),
                        ],
                      }),
                    ],
                  }),
                },
                F,
              ),
            ),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsxs("div", {
                  className: "field",
                  children: [
                    e.jsx("label", {
                      htmlFor: "list",
                      children: "أضف الكلمات لقائمة",
                    }),
                    e.jsxs("select", {
                      id: "list",
                      className: "select",
                      value: u,
                      onChange: (r) => x(r.target.value),
                      children: [
                        e.jsx("option", { value: "", children: "بدون قائمة" }),
                        C.map((r) =>
                          e.jsxs(
                            "option",
                            { value: r.id, children: [r.emoji, " ", r.name] },
                            r.id,
                          ),
                        ),
                      ],
                    }),
                  ],
                }),
                e.jsx("div", {
                  className: "row",
                  children: e.jsx("input", {
                    className: "input",
                    placeholder:
                      "أو أنشئ قائمة جديدة (مثال: كلمات الوحدة الأولى)",
                    value: b,
                    onChange: (r) => g(r.target.value),
                  }),
                }),
                e.jsxs("button", {
                  className: "btn btn-mint btn-lg",
                  onClick: v,
                  disabled: a || !N,
                  children: ["حفظ ", N, " كلمة ", e.jsx(_, { name: "check" })],
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function dt() {
  const { child: s, reload: n } = U(),
    o = K(),
    [l, c] = t.useState([]),
    [d, i] = t.useState([]),
    [j, w] = t.useState(""),
    [C, p] = t.useState("all"),
    [u, x] = t.useState(""),
    [a, h] = t.useState(null),
    [b, g] = t.useState(""),
    [f, y] = t.useState(""),
    [E, M] = t.useState(!0),
    v = async () => {
      M(!0);
      const [m, I] = await Promise.all([te(), oe()]);
      (c(m), i(I), M(!1));
    };
  t.useEffect(() => {
    v();
  }, []);
  const N = t.useMemo(
      () =>
        l.filter((m) => {
          if ((C !== "all" && m.stage !== C) || (u && m.list_id !== u))
            return !1;
          if (j.trim()) {
            const I = j.trim().toLowerCase();
            if (
              !m.term.toLowerCase().includes(I) &&
              !m.translation.toLowerCase().includes(I)
            )
              return !1;
          }
          return !0;
        }),
      [l, C, u, j],
    ),
    r = async (m) => {
      (await ys(m.id), await v(), await n(), o.push("تم الحذف"));
    },
    F = async () => {
      a &&
        (await Ns(a.id, { term: b.trim(), translation: f.trim() }),
        h(null),
        await v(),
        o.push("تم التعديل"));
    },
    T = [
      { k: "all", l: "الكل" },
      { k: "new", l: Q.new },
      { k: "learning", l: Q.learning },
      { k: "review", l: Q.review },
      { k: "mastered", l: Q.mastered },
      { k: "retained", l: Q.retained },
    ];
  return e.jsxs("div", {
    className: "stack",
    children: [
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsx("h2", { children: "كلماتي" }),
          e.jsxs("button", {
            className: "btn btn-primary btn-sm",
            onClick: () => z("add"),
            children: [e.jsx(_, { name: "plus" }), " أضف"],
          }),
        ],
      }),
      e.jsxs("div", {
        className: "card stack",
        style: { gap: 10 },
        children: [
          e.jsx("input", {
            className: "input",
            placeholder: "دوّر على كلمة…",
            value: j,
            onChange: (m) => w(m.target.value),
            "aria-label": "بحث في الكلمات",
          }),
          e.jsx("div", {
            className: "scroll-x",
            children: T.map((m) =>
              e.jsx(
                "button",
                {
                  className: `chip ${C === m.k ? "on" : ""}`,
                  onClick: () => p(m.k),
                  children: m.l,
                },
                m.k,
              ),
            ),
          }),
          d.length > 0 &&
            e.jsxs("select", {
              className: "select",
              value: u,
              onChange: (m) => x(m.target.value),
              "aria-label": "فلترة بالقائمة",
              children: [
                e.jsx("option", { value: "", children: "كل القوائم" }),
                d.map((m) =>
                  e.jsxs(
                    "option",
                    { value: m.id, children: [m.emoji, " ", m.name] },
                    m.id,
                  ),
                ),
              ],
            }),
        ],
      }),
      E
        ? e.jsx("div", {
            className: "grid",
            style: {
              gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))",
            },
            children: [0, 1, 2, 3].map((m) =>
              e.jsx(
                "div",
                { className: "skeleton", style: { height: 210 } },
                m,
              ),
            ),
          })
        : N.length === 0
          ? e.jsxs("div", {
              className: "card center stack",
              style: { alignItems: "center" },
              children: [
                e.jsx(V, { size: 110, mood: "think" }),
                e.jsx("h3", {
                  children: l.length
                    ? "مفيش كلمات بالفلتر ده"
                    : "لسه مفيش كلمات",
                }),
                e.jsx("p", {
                  className: "muted small",
                  children: l.length
                    ? "جرّب تغيّر الفلتر أو البحث."
                    : "ابدأ بإضافة 10 كلمات عايز تحفظها، وهنساعدك واحدة واحدة.",
                }),
                e.jsxs("button", {
                  className: "btn btn-primary",
                  onClick: () => z("add"),
                  children: [e.jsx(_, { name: "plus" }), " أضف كلمات"],
                }),
              ],
            })
          : e.jsx("div", {
              className: "grid",
              style: {
                gridTemplateColumns: "repeat(auto-fill,minmax(158px,1fr))",
              },
              children: N.map((m) =>
                e.jsxs(
                  "div",
                  {
                    className: "wordcard",
                    children: [
                      e.jsx("button", {
                        className: "thumb",
                        onClick: () => z("learn/" + m.id),
                        "aria-label": `تعلم ${m.term}`,
                        children: m.image_url
                          ? e.jsx("img", {
                              src: m.image_url,
                              alt: m.term,
                              loading: "lazy",
                            })
                          : e.jsx("span", {
                              className: "ph",
                              children: m.term.slice(0, 1),
                            }),
                      }),
                      e.jsxs("div", {
                        className: "body",
                        children: [
                          e.jsx("button", {
                            className: "term",
                            style: { textAlign: "start" },
                            onClick: () => z("learn/" + m.id),
                            dir: m.lang === "ar" ? "rtl" : "ltr",
                            children: m.term,
                          }),
                          e.jsx("span", {
                            className: "tr",
                            dir: m.lang === "ar" ? "ltr" : "rtl",
                            children: m.translation,
                          }),
                          e.jsxs("div", {
                            className: "meta",
                            children: [
                              e.jsx("span", {
                                className: `chip ${m.stage === "mastered" || m.stage === "retained" ? "ok" : m.stage === "review" ? "bad" : ""}`,
                                style: { fontSize: ".68rem" },
                                children: Q[m.stage ?? "new"],
                              }),
                              m.due_at &&
                                e.jsx("span", {
                                  className: "tiny muted",
                                  children: je(m.due_at),
                                }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "row",
                            style: { gap: 4, marginTop: 6 },
                            children: [
                              e.jsx("button", {
                                className: "btn btn-ghost btn-sm",
                                onClick: () => {
                                  (h(m), g(m.term), y(m.translation));
                                },
                                "aria-label": "تعديل",
                                children: e.jsx(_, { name: "edit", size: 15 }),
                              }),
                              e.jsx("button", {
                                className: "btn btn-ghost btn-sm",
                                onClick: () => r(m),
                                "aria-label": "حذف",
                                children: e.jsx(_, { name: "trash", size: 15 }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  },
                  m.id,
                ),
              ),
            }),
      e.jsx(Xe, {
        open: !!a,
        onClose: () => h(null),
        title: "تعديل الكلمة",
        children:
          a &&
          e.jsxs("div", {
            className: "stack",
            children: [
              e.jsxs("div", {
                className: "field",
                children: [
                  e.jsx("label", { htmlFor: "et", children: "الكلمة" }),
                  e.jsx("input", {
                    id: "et",
                    className: "input",
                    value: b,
                    onChange: (m) => g(m.target.value),
                    dir: "auto",
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "field",
                children: [
                  e.jsx("label", { htmlFor: "etr", children: "الترجمة" }),
                  e.jsx("input", {
                    id: "etr",
                    className: "input",
                    value: f,
                    onChange: (m) => y(m.target.value),
                    dir: "auto",
                  }),
                ],
              }),
              e.jsx("button", {
                className: "btn btn-primary btn-block",
                onClick: F,
                children: "حفظ التعديل",
              }),
            ],
          }),
      }),
    ],
  });
}
const ke = [
  "شاهد وافهم",
  "اسمع وكرر",
  "حرفًا حرفًا",
  "قطّع وركّب",
  "اكتبها بنفسك",
  "اختبر ذاكرتك",
];
function mt() {
  const s = t.useRef(null);
  return (n = !1) => {
    try {
      s.current ||
        (s.current = new (window.AudioContext || window.webkitAudioContext)());
      const o = s.current;
      o.state === "suspended" && o.resume();
      const l = o.createOscillator(),
        c = o.createGain();
      ((l.type = n ? "triangle" : "sine"),
        (l.frequency.value = n ? 880 : 620),
        c.gain.setValueAtTime(1e-4, o.currentTime),
        c.gain.exponentialRampToValueAtTime(0.22, o.currentTime + 0.008),
        c.gain.exponentialRampToValueAtTime(1e-4, o.currentTime + 0.14),
        l.connect(c).connect(o.destination),
        l.start(),
        l.stop(o.currentTime + 0.16));
    } catch {}
  };
}
function ht({ id: s }) {
  const { child: n, settings: o, reload: l } = U(),
    c = K(),
    d = mt(),
    [i, j] = t.useState(null),
    [w, C] = t.useState([]),
    [p, u] = t.useState(0),
    [x, a] = t.useState(!1),
    [h, b] = t.useState(!0),
    [g, f] = t.useState(0),
    [y, E] = t.useState(null),
    M = t.useRef(null),
    v = n?.age ?? 8;
  t.useEffect(
    () => (
      (async () => {
        if ((await Ue(), b(ge(n?.target_lang ?? "en") || ge("ar")), !s)) {
          a(!0);
          return;
        }
        const I = await vs(s);
        if (!I) {
          a(!0);
          return;
        }
        j(I);
        const B = await te({ limit: 200 });
        C(
          B.filter(
            ($) =>
              $.id !== I.id && $.translation && $.translation !== I.translation,
          ),
        );
        const L = await ws("learn");
        M.current = { id: L, start: Date.now(), seen: 0, correct: 0, wrong: 0 };
      })(),
      () => {
        qe();
        const I = M.current;
        I &&
          ks(I.id, {
            seconds: Math.round((Date.now() - I.start) / 1e3),
            wordsSeen: I.seen,
            correct: I.correct,
            wrong: I.wrong,
          });
      }
    ),
    [s],
  );
  const N = t.useMemo(() => {
      if (!i) return [];
      const I = Array.isArray(i.letters) ? i.letters : [];
      return I.length ? I : Gs(i.term, i.lang);
    }, [i]),
    r = (I = 1) =>
      i &&
      be(i.term, {
        lang: i.lang,
        rate: I * Z(v),
        prefer: "child",
        audioUrl: i.audio_url,
      }),
    F = () =>
      i &&
      G(i.translation, { lang: i.lang === "ar" ? "en" : "ar", rate: Z(v) }),
    T = async (I) => {
      if (i)
        try {
          const L = await He(
            i,
            I.ok,
            I.ms,
            v,
            I.recall > 0 ? "recall" : "choice",
          );
          (await Ss(i.id, i.child_id),
            M.current &&
              ((M.current.seen += 1),
              I.ok ? (M.current.correct += 1) : (M.current.wrong += 1)),
            E({
              correct: I.ok,
              nextDue: L.dueAt,
              qCorrect: I.correct,
              qTotal: I.total,
            }),
            f(Date.now()),
            await l());
        } catch (L) {
          c.push(L?.message ?? "مش عارفين نحفظ التقدم", "err");
        }
    };
  if (x)
    return e.jsxs("div", {
      className: "card center stack",
      style: { alignItems: "center" },
      children: [
        e.jsx("h3", { children: "الكلمة مش موجودة" }),
        e.jsx("button", {
          className: "btn btn-primary",
          onClick: () => z("words"),
          children: "ارجع لكلماتي",
        }),
      ],
    });
  if (!i)
    return e.jsx("div", { className: "skeleton", style: { height: 320 } });
  if (y)
    return e.jsxs("div", {
      className: "page-narrow stack",
      children: [
        e.jsx(de, { fire: g }),
        e.jsxs("div", {
          className: "card center stack",
          style: { alignItems: "center" },
          children: [
            e.jsx(V, {
              size: 130,
              mood: y.correct ? "cheer" : "oops",
              className: "float",
            }),
            e.jsx("h2", {
              children: y.correct ? "تمام! خلصنا الكلمة" : "قربت خالص",
            }),
            e.jsx("p", {
              className: "muted",
              children: y.correct
                ? `هنراجع «${i.term}» ${je(y.nextDue)} عشان تفضل في ذاكرتك.`
                : `«${i.term}» رجعت لقائمة المراجعة، وهنعيدها معاك ${je(y.nextDue)}. مفيش خصم نقاط — الغلط جزء من التعلم.`,
            }),
            e.jsxs("div", {
              className: "stats",
              style: { width: "100%" },
              children: [
                e.jsxs("div", {
                  className: "stat",
                  children: [
                    e.jsx("b", { children: i.term }),
                    e.jsx("span", { children: i.translation }),
                  ],
                }),
                e.jsxs("div", {
                  className: "stat",
                  children: [
                    e.jsxs("b", {
                      children: [y.qCorrect ?? 0, " من ", y.qTotal ?? 0],
                    }),
                    e.jsx("span", { children: "إجابات صح في الاختبار" }),
                  ],
                }),
                e.jsxs("div", {
                  className: "stat",
                  children: [
                    e.jsx("b", { children: je(y.nextDue) }),
                    e.jsx("span", { children: "المراجعة الجاية" }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "wrap-row",
              style: { justifyContent: "center" },
              children: [
                e.jsxs("button", {
                  className: "btn btn-primary",
                  onClick: () => z("words"),
                  children: ["كلمة تانية ", e.jsx(_, { name: "right" })],
                }),
                e.jsxs("button", {
                  className: "btn btn-ghost",
                  onClick: () => z("songs"),
                  children: [
                    e.jsx(_, { name: "music" }),
                    " اعمل أغنية بكلماتك",
                  ],
                }),
                e.jsx("button", {
                  className: "btn btn-ghost",
                  onClick: () => z("home"),
                  children: "الرئيسية",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  const m = ((p + 1) / ke.length) * 100;
  return e.jsxs("div", {
    className: "page-narrow stack",
    children: [
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsxs("button", {
            className: "btn btn-ghost btn-sm",
            onClick: () => z("words"),
            children: [e.jsx(_, { name: "back" }), " كلماتي"],
          }),
          e.jsxs("span", {
            className: "chip",
            children: [ke[p], " · ", p + 1, "/", ke.length],
          }),
        ],
      }),
      e.jsx(Y, { pct: m }),
      !h &&
        e.jsx("div", {
          className: "card",
          style: { borderColor: "var(--warn)" },
          children: e.jsxs("p", {
            className: "small",
            children: [
              e.jsx("b", { children: "ملاحظة:" }),
              " المتصفح ده مش فيه صوت ناطق للغة دي، فهنشتغل بالتصفيق والإيقاع والكتابة. النطق بيشتغل على سفاري وآيفون وكروم مع أصوات اللغة المثبتة.",
            ],
          }),
        }),
      p === 0 &&
        e.jsx(ut, { word: i, onSpeak: r, onSpeakTr: F, onNext: () => u(1) }),
      p === 1 &&
        e.jsx(xt, {
          word: i,
          age: v,
          onNext: () => u(2),
          allowRecording: !!o?.allow_recording,
        }),
      p === 2 &&
        e.jsx(pt, { word: i, letters: N, age: v, clap: d, onNext: () => u(3) }),
      p === 3 &&
        e.jsx(ft, { word: i, letters: N, age: v, clap: d, onNext: () => u(4) }),
      p === 4 && e.jsx(jt, { word: i, letters: N, onNext: () => u(5) }),
      p === 5 &&
        e.jsx(gt, { word: i, others: w, letters: N, age: v, onDone: T }),
    ],
  });
}
function ut({ word: s, onSpeak: n, onSpeakTr: o, onNext: l }) {
  return e.jsxs("div", {
    className: "card stack",
    children: [
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsxs("div", {
            children: [
              e.jsx("h1", {
                style: { fontSize: "2rem" },
                dir: s.lang === "ar" ? "rtl" : "ltr",
                children: s.term,
              }),
              e.jsx("p", {
                className: "muted",
                style: { fontSize: "1.2rem" },
                dir: s.lang === "ar" ? "ltr" : "rtl",
                children: s.translation,
              }),
              s.part_of_speech &&
                e.jsx("span", {
                  className: "chip mt-2",
                  children: s.part_of_speech,
                }),
            ],
          }),
          e.jsx("button", {
            className: "icon-btn",
            style: { width: 56, height: 56 },
            onClick: () => n(1),
            "aria-label": "اسمع الكلمة",
            children: e.jsx(_, { name: "speaker", size: 26 }),
          }),
        ],
      }),
      s.image_url &&
        e.jsx("div", {
          style: {
            borderRadius: 22,
            overflow: "hidden",
            background: "var(--cloud-2)",
            aspectRatio: "16/9",
            display: "grid",
            placeItems: "center",
          },
          children: e.jsx("img", {
            src: s.image_url,
            alt: s.term,
            style: { width: "100%", height: "100%", objectFit: "cover" },
          }),
        }),
      s.image_url &&
        s.image_credit &&
        e.jsxs("p", {
          className: "tiny muted",
          children: ["صورة: ", s.image_credit],
        }),
      s.meaning_simple &&
        e.jsxs("p", {
          children: [
            e.jsx("b", { children: "المعنى:" }),
            " ",
            s.meaning_simple,
          ],
        }),
      s.example_sentence &&
        e.jsxs("div", {
          className: "card-flat",
          style: { background: "var(--cloud)" },
          children: [
            e.jsx("p", {
              dir: s.lang === "ar" ? "rtl" : "ltr",
              children: e.jsx("b", { children: s.example_sentence }),
            }),
            s.example_translation &&
              e.jsx("p", {
                className: "small muted",
                children: s.example_translation,
              }),
            e.jsxs("button", {
              className: "btn btn-sm mt-2",
              onClick: o,
              children: [
                e.jsx(_, { name: "speaker", size: 15 }),
                " اسمع الجملة",
              ],
            }),
          ],
        }),
      e.jsxs("div", {
        className: "wrap-row",
        children: [
          e.jsxs("button", {
            className: "btn",
            onClick: () => n(1),
            children: [e.jsx(_, { name: "speaker" }), " اسمع عادي"],
          }),
          e.jsx("button", {
            className: "btn",
            onClick: () => n(0.6),
            children: "🐢 اسمع ببطء",
          }),
        ],
      }),
      e.jsxs("button", {
        className: "btn btn-primary btn-lg btn-block",
        onClick: l,
        children: ["فهمتها، كمّل ", e.jsx(_, { name: "right" })],
      }),
    ],
  });
}
function xt({ word: s, age: n, onNext: o, allowRecording: l }) {
  const [c, d] = t.useState(0),
    [i, j] = t.useState(!1),
    [w, C] = t.useState(null),
    [p, u] = t.useState(null),
    x = t.useRef(null),
    a = t.useRef([]),
    h = async () => {
      u(null);
      try {
        const g = await navigator.mediaDevices.getUserMedia({ audio: !0 }),
          f = new MediaRecorder(g);
        ((a.current = []),
          (f.ondataavailable = (y) => a.current.push(y.data)),
          (f.onstop = () => {
            const y = new Blob(a.current, {
              type: a.current[0]?.type || "audio/webm",
            });
            (C(URL.createObjectURL(y)),
              g.getTracks().forEach((E) => E.stop()),
              j(!1));
          }),
          (x.current = f),
          f.start(),
          j(!0));
      } catch {
        (u("المتصفح مش سامح بالميكروفون. تقدر تكمل من غير تسجيل."), j(!1));
      }
    },
    b = () => x.current?.stop();
  return e.jsxs("div", {
    className: "card stack center",
    style: { alignItems: "center" },
    children: [
      e.jsx("span", { className: "chip", children: "اسمع وكرر" }),
      e.jsx("h1", {
        dir: s.lang === "ar" ? "rtl" : "ltr",
        style: { fontSize: "2.4rem" },
        children: s.term,
      }),
      e.jsx("p", {
        className: "muted",
        dir: s.lang === "ar" ? "ltr" : "rtl",
        children: s.translation,
      }),
      e.jsxs("div", {
        className: "wrap-row",
        style: { justifyContent: "center" },
        children: [
          e.jsx("button", {
            className: "btn btn-lg",
            onClick: () =>
              G(s.term, { lang: s.lang, rate: 0.6 * Z(n), prefer: "child" }),
            children: "🐢 بطيء",
          }),
          e.jsxs("button", {
            className: "btn btn-primary btn-lg",
            onClick: () =>
              G(s.term, { lang: s.lang, rate: Z(n), prefer: "child" }),
            children: [e.jsx(_, { name: "speaker" }), " عادي"],
          }),
          e.jsx("button", {
            className: "btn btn-lg",
            onClick: () =>
              G(s.term, { lang: s.lang, rate: 1.15, prefer: "child" }),
            children: "⚡ سريع",
          }),
        ],
      }),
      e.jsxs("div", {
        className: "card-flat",
        style: { width: "100%" },
        children: [
          e.jsx("p", {
            className: "small muted",
            children:
              "اسمع الكلمة 3 مرات، وبعدين قولها بصوتك. اضغط على الزر كل مرة تقولها.",
          }),
          e.jsxs("div", {
            className: "row-between mt-2",
            children: [
              e.jsxs("span", { className: "chip ok", children: [c, " / 3"] }),
              e.jsxs("button", {
                className: "btn btn-mint",
                onClick: () => {
                  (d((g) => Math.min(3, g + 1)),
                    G(s.term, { lang: s.lang, rate: Z(n) }));
                },
                children: [e.jsx(_, { name: "mic" }), " قولتها"],
              }),
            ],
          }),
        ],
      }),
      l &&
        e.jsxs("div", {
          className: "card-flat stack",
          style: { width: "100%" },
          children: [
            e.jsx("b", {
              className: "small",
              children: "سجّل صوتك وقارن بنفسك",
            }),
            e.jsx("p", {
              className: "tiny muted",
              children:
                "ده تسجيل ليك تسمعه وتقارنه بالنطق الأصلي. إحنا مش بنقيّم النطق آليًا، وبنحتفظ بالتسجيل على جهازك بس.",
            }),
            e.jsxs("div", {
              className: "wrap-row",
              children: [
                i
                  ? e.jsxs("button", {
                      className: "btn btn-sm",
                      onClick: b,
                      children: [e.jsx(_, { name: "stop" }), " وقّف"],
                    })
                  : e.jsxs("button", {
                      className: "btn btn-sm btn-rose",
                      onClick: h,
                      children: [e.jsx(_, { name: "mic" }), " ابدأ التسجيل"],
                    }),
                w &&
                  e.jsx("audio", {
                    src: w,
                    controls: !0,
                    style: { height: 36 },
                  }),
              ],
            }),
            p && e.jsx("p", { className: "err", children: p }),
          ],
        }),
      e.jsxs("button", {
        className: "btn btn-primary btn-lg btn-block",
        onClick: o,
        disabled: c < 1,
        children: [
          c < 1 ? "اسمعها مرة على الأقل" : "كمّل",
          " ",
          e.jsx(_, { name: "right" }),
        ],
      }),
    ],
  });
}
function pt({ word: s, letters: n, age: o, clap: l, onNext: c }) {
  const [d, i] = t.useState("mid"),
    [j, w] = t.useState(-1),
    [C, p] = t.useState(-1),
    [u, x] = t.useState("name"),
    [a, h] = t.useState(!1),
    [b, g] = t.useState(!1),
    f = t.useRef(!1),
    y = d === "slow" ? 900 : d === "mid" ? 620 : 420,
    E = async () => {
      if (a) {
        ((f.current = !0), h(!1), qe());
        return;
      }
      ((f.current = !1), h(!0), g(!1));
      for (let M = 0; M < n.length && !f.current; M++) {
        (w(M), l(M === 0));
        const v =
          u === "sound" && s.lang === "en"
            ? n[M].sound.split(" as ")[0]
            : n[M].name;
        if (
          (G(v, {
            lang: s.lang,
            rate: d === "slow" ? 0.8 : d === "fast" ? 1.2 : 1,
            prefer: "child",
          }),
          await new Promise((N) => setTimeout(N, y)),
          f.current)
        )
          break;
        p(M);
      }
      (w(-1), h(!1), f.current || g(!0));
    };
  return e.jsxs("div", {
    className: "card stack",
    children: [
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsx("span", { className: "chip", children: "احفظها حرفًا حرفًا" }),
          e.jsxs("span", { className: "chip", children: [n.length, " حرف"] }),
        ],
      }),
      e.jsx("p", {
        className: "small muted",
        children:
          "كل حرف بيظهر لوحده مع تصفيقة وصوت الحرف. خليك ماشي مع الإيقاع وقول الحرف بصوتك.",
      }),
      e.jsx("div", {
        className: "letters",
        children: n.map((M, v) =>
          e.jsx(
            "div",
            {
              className: `lcard ${j === v ? "active" : C >= v ? "done" : "pending"}`,
              dir: s.lang === "ar" ? "rtl" : "ltr",
              children: M.char,
            },
            v,
          ),
        ),
      }),
      e.jsxs("div", {
        className: "wrap-row",
        style: { justifyContent: "center" },
        children: [
          e.jsx("button", {
            className: `btn btn-sm ${d === "slow" ? "btn-primary" : ""}`,
            onClick: () => i("slow"),
            children: "🐢 بطيء",
          }),
          e.jsx("button", {
            className: `btn btn-sm ${d === "mid" ? "btn-primary" : ""}`,
            onClick: () => i("mid"),
            children: "🚶 متوسط",
          }),
          e.jsx("button", {
            className: `btn btn-sm ${d === "fast" ? "btn-primary" : ""}`,
            onClick: () => i("fast"),
            children: "⚡ سريع",
          }),
        ],
      }),
      s.lang === "en" &&
        e.jsxs("div", {
          className: "wrap-row",
          style: { justifyContent: "center" },
          children: [
            e.jsx("span", { className: "tiny muted", children: "بنسجل:" }),
            e.jsx("button", {
              className: `chip ${u === "name" ? "on" : ""}`,
              onClick: () => x("name"),
              children: "اسم الحرف (ay)",
            }),
            e.jsx("button", {
              className: `chip ${u === "sound" ? "on" : ""}`,
              onClick: () => x("sound"),
              children: "صوت الحرف (a)",
            }),
          ],
        }),
      s.lang === "ar" &&
        e.jsx("p", {
          className: "tiny muted center",
          children:
            "الحروف محفوظة بحركاتها زي ما هي مكتوبة، عشان ما نعلّمش شكل غلط.",
        }),
      e.jsxs("div", {
        className: "wrap-row",
        style: { justifyContent: "center" },
        children: [
          e.jsxs("button", {
            className: "btn btn-primary btn-lg",
            onClick: E,
            children: [
              e.jsx(_, { name: a ? "stop" : "clap" }),
              " ",
              a ? "وقّف" : "شغّل الإيقاع",
            ],
          }),
          e.jsx("button", {
            className: "btn btn-lg",
            onClick: () => {
              (p(-1), w(-1), g(!1));
            },
            children: "من الأول",
          }),
        ],
      }),
      b &&
        e.jsx("p", {
          className: "okmsg center",
          children: "خلصت التهجئة بالإيقاع ✓ — جرّب سرعة أسرع بعدين.",
        }),
      e.jsxs("button", {
        className: "btn btn-primary btn-lg btn-block",
        onClick: c,
        disabled: !b,
        children: [
          b ? "يلا نقطّعها" : "شغّل الإيقاع الأول",
          " ",
          e.jsx(_, { name: "right" }),
        ],
      }),
    ],
  });
}
function jt({ word: s, letters: n, onNext: o }) {
  const [l, c] = t.useState(""),
    [d, i] = t.useState(!1),
    [j, w] = t.useState([]),
    [C, p] = t.useState(0),
    [u, x] = t.useState(!1),
    [q, kk] = t.useState([]),
    a = (f) =>
      s.lang === "ar"
        ? Ke(f).replace(/\s+/g, "")
        : f.trim().toLowerCase().replace(/\s+/g, " "),
    h = a(s.term),
    b = () => {
      const f = a(l),
        ht = Array.from(h),
        ft = Array.from(f),
        n1 = ht.length,
        n2 = ft.length,
        dp = Array.from({ length: n1 + 1 }, () => new Array(n2 + 1).fill(0));
      (i(!0), p((M) => M + 1));
      for (let M = n1 - 1; M >= 0; M--)
        for (let I = n2 - 1; I >= 0; I--)
          dp[M][I] =
            ht[M] === ft[I]
              ? dp[M + 1][I + 1] + 1
              : Math.max(dp[M + 1][I], dp[M][I + 1]);
      const y = [],
        qq = [];
      let M = 0,
        I = 0;
      for (; M < n1 && I < n2; )
        ht[M] === ft[I]
          ? (M++, I++)
          : dp[M + 1][I] >= dp[M][I + 1]
            ? (y.push(M), M++)
            : (qq.push(I), I++);
      for (; M < n1; ) (y.push(M), M++);
      for (; I < n2; ) (qq.push(I), I++);
      (w(y), kk(qq));
      const E = f === h;
      (x(E), E && setTimeout(o, 700));
    },
    g = () => {
      const f = j.length ? j.map((y) => n[y]).filter(Boolean) : n;
      Us(
        f.map((y) => ({ text: y.name, lang: s.lang })),
        260,
        { lang: s.lang, rate: 0.9, prefer: "child" },
      );
    };
  return e.jsxs("div", {
    className: "card stack",
    children: [
      e.jsx("span", { className: "chip", children: "اكتب الكلمة بنفسك" }),
      e.jsxs("div", {
        className: "row",
        style: { gap: 12, alignItems: "flex-start" },
        children: [
          s.image_url &&
            e.jsx("div", {
              style: {
                width: 120,
                height: 120,
                borderRadius: 18,
                overflow: "hidden",
                background: "var(--cloud-2)",
                display: "grid",
                placeItems: "center",
                flex: "none",
              },
              children: e.jsx("img", {
                src: s.image_url,
                alt: "",
                style: { width: "100%", height: "100%", objectFit: "cover" },
              }),
            }),
          e.jsxs("div", {
            children: [
              e.jsx("p", {
                className: "muted",
                dir: s.lang === "ar" ? "ltr" : "rtl",
                style: { fontSize: "1.2rem" },
                children: s.translation,
              }),
              s.meaning_simple &&
                e.jsx("p", {
                  className: "small muted",
                  children: s.meaning_simple,
                }),
              e.jsxs("p", {
                className: "tiny muted",
                children: [
                  "اكتب الكلمة بلغتها (",
                  s.lang === "ar" ? "عربي" : "English",
                  ").",
                ],
              }),
            ],
          }),
        ],
      }),
      e.jsxs("div", {
        className: "field",
        children: [
          e.jsx("label", { htmlFor: "answer", children: "الكلمة" }),
          e.jsx("input", {
            id: "answer",
            className: "input",
            value: l,
            onChange: (f) => {
              (c(f.target.value), i(!1), x(!1));
            },
            dir: s.lang === "ar" ? "rtl" : "ltr",
            autoComplete: "off",
            autoCorrect: "off",
            spellCheck: !1,
            style: { fontSize: "1.3rem", letterSpacing: ".04em" },
          }),
        ],
      }),
      d &&
        e.jsxs("div", {
          className: "stack",
          style: { gap: 8 },
          children: [
            e.jsx("div", {
              className: "letters",
              style: { justifyContent: "flex-start" },
              children: Array.from(h).map((f, y) =>
                e.jsx(
                  "div",
                  {
                    className: `lcard ${j.includes(y) ? "bad" : "done"}`,
                    style: { width: 44, height: 54, fontSize: "1.2rem" },
                    children: f,
                  },
                  y,
                ),
              ),
            }),
            u
              ? e.jsx("p", {
                  className: "okmsg",
                  children: "صح! كتبتها كلها صح ✓",
                })
              : e.jsxs("p", {
                  className: "err",
                  children: [
                    "فيه ",
                    j.length + q.length,
                    " حرف محتاج تركيز. بص على الحروف الحمرا.",
                  ],
                }),
            q.length > 0 &&
              e.jsxs("p", {
                className: "small muted",
                children: [
                  "الحروف دي زيادة: ",
                  q.map((f) => Array.from(h)[f]).join(" "),
                ],
              }),
            !u &&
              e.jsxs("button", {
                className: "btn btn-sm",
                onClick: g,
                children: [
                  e.jsx(_, { name: "speaker", size: 15 }),
                  " درّبني على الحروف الغلط",
                ],
              }),
          ],
        }),
      e.jsxs("div", {
        className: "wrap-row",
        children: [
          e.jsx("button", {
            className: "btn btn-primary btn-lg",
            onClick: b,
            disabled: !l.trim(),
            children: "افحص الإجابة",
          }),
          C > 0 &&
            !u &&
            e.jsx("button", {
              className: "btn btn-ghost",
              onClick: () => {
                (i(!0), x(!0), setTimeout(o, 500));
              },
              children: "ورّيني الإجابة وكمل",
            }),
        ],
      }),
      u &&
        e.jsx("p", { className: "okmsg", children: "بنكمّل لاختبار الذاكرة…" }),
    ],
  });
}
function gt({ word: s, others: n, letters: o, age: l, onDone: c }) {
  const d = t.useRef(Date.now()),
    rc = t.useRef(0),
    [i, j] = t.useState(0),
    [w, C] = t.useState(0),
    [p, u] = t.useState(""),
    [x, a] = t.useState(null),
    [h, b] = t.useState([]),
    g = t.useMemo(() => {
      const E = (r, F) => [...r].sort(() => Math.random() - 0.5).slice(0, F),
        M = E(n.map((r) => r.translation).filter(Boolean), 3),
        v = E(n.map((r) => r.term).filter(Boolean), 3),
        q = [
          {
            kind: "meaning",
            prompt: `إيه معنى «${s.term}»؟`,
            options: E([s.translation, ...M], Math.min(4, 1 + M.length)),
            answer: s.translation,
          },
          {
            kind: "picture",
            prompt: "إيه الكلمة اللي في الصورة؟",
            answer: s.term,
            recall: !0,
          },
          {
            kind: "sound",
            prompt: "اسمع الكلمة واكتبها",
            answer: s.term,
            recall: !0,
          },
          {
            kind: "choose",
            prompt: `اختار الكلمة اللي معناها «${s.translation}»`,
            options: E([s.term, ...v], Math.min(4, 1 + v.length)),
            answer: s.term,
          },
          {
            kind: "write",
            prompt: "اكتب الكلمة من ذاكرتك (من غير ما تبص)",
            answer: s.term,
            recall: !0,
          },
        ];
      return q.filter((r) => r.kind !== "picture" || s.image_url);
    }, [s.id, n.length]),
    f = g[i],
    y = (E) => {
      const M = (r) =>
          s.lang === "ar" ? Ke(r).replace(/\s+/g, "") : r.trim().toLowerCase(),
        v = M(E) === M(f.answer);
      (a(v ? "ok" : "no"),
        v && C((r) => r + 1),
        v && f.recall && (rc.current += 1));
      const N = w + (v ? 1 : 0);
      setTimeout(
        () => {
          (a(null),
            u(""),
            i + 1 < g.length
              ? j(i + 1)
              : c({
                  ok: N >= g.length - 1,
                  ms: Date.now() - d.current,
                  correct: N,
                  total: g.length,
                  recall: rc.current,
                }));
        },
        v ? 700 : 1600,
      );
    };
  return (
    t.useEffect(() => {
      (f?.kind === "write" &&
        b([...Array.from(s.term)].sort(() => Math.random() - 0.5)),
        f?.kind === "sound" && G(s.term, { lang: s.lang, rate: Z(l) }));
    }, [i]),
    e.jsxs("div", {
      className: "card stack",
      children: [
        e.jsxs("div", {
          className: "row-between",
          children: [
            e.jsxs("span", {
              className: "chip",
              children: ["اختبر ذاكرتك · سؤال ", i + 1, " من ", g.length],
            }),
            e.jsxs("span", { className: "chip ok", children: [w, " صح"] }),
          ],
        }),
        e.jsx(Y, { pct: (i / g.length) * 100 }),
        e.jsx("h3", { children: f.prompt }),
        f.kind === "write" || f.kind === "picture" || f.kind === "sound"
          ? e.jsxs("div", {
              className: "stack",
              children: [
                f.kind === "picture" && s.image_url
                  ? e.jsx("div", {
                      style: {
                        width: "100%",
                        maxWidth: 230,
                        margin: "0 auto",
                        borderRadius: 18,
                        overflow: "hidden",
                        background: "var(--cloud-2)",
                        display: "grid",
                        placeItems: "center",
                      },
                      children: e.jsx("img", {
                        src: s.image_url,
                        alt: "",
                        style: {
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        },
                      }),
                    })
                  : null,
                f.kind === "sound"
                  ? e.jsx("button", {
                      className: "btn btn-primary",
                      style: { alignSelf: "flex-start" },
                      onClick: () => G(s.term, { lang: s.lang, rate: Z(l) }),
                      children: [
                        e.jsx(_, { name: "speaker", size: 16 }),
                        " اسمع الكلمة",
                      ],
                    })
                  : null,
                f.kind === "write"
                  ? e.jsx("button", {
                      className: "btn btn-sm",
                      onClick: () => G(s.term, { lang: s.lang, rate: Z(l) }),
                      children: [
                        e.jsx(_, { name: "speaker", size: 15 }),
                        " اسمعها تاني",
                      ],
                    })
                  : null,
                e.jsx("input", {
                  className: "input",
                  value: p,
                  onChange: (E) => u(E.target.value),
                  dir: s.lang === "ar" ? "rtl" : "ltr",
                  placeholder: "اكتب الكلمة",
                  autoComplete: "off",
                  spellCheck: !1,
                  style: { fontSize: "1.2rem" },
                }),
                f.kind === "write"
                  ? e.jsxs("div", {
                      className: "letters",
                      style: { justifyContent: "flex-start" },
                      children: [
                        h.map((E, M) =>
                          e.jsx(
                            "button",
                            {
                              className: "lcard",
                              style: {
                                width: 42,
                                height: 52,
                                fontSize: "1.1rem",
                              },
                              onClick: () => u((v) => v + E),
                              "aria-label": `حرف ${E}`,
                              children: E,
                            },
                            M,
                          ),
                        ),
                        e.jsx("button", {
                          className: "btn btn-ghost btn-sm",
                          onClick: () => u(""),
                          children: "مسح",
                        }),
                      ],
                    })
                  : null,
                e.jsx("button", {
                  className: "btn btn-primary",
                  onClick: () => y(p),
                  disabled: !p.trim(),
                  children: "تأكيد",
                }),
              ],
            })
          : e.jsx("div", {
              className: "grid",
              style: {
                gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
              },
              children: f.options.map((E) =>
                e.jsx(
                  "button",
                  {
                    className: "btn btn-lg",
                    onClick: () => y(E),
                    dir: s.lang === "ar" ? "ltr" : "rtl",
                    style: { padding: "1em", whiteSpace: "normal" },
                    children: E,
                  },
                  E,
                ),
              ),
            }),
        x === "ok" &&
          e.jsx("p", { className: "okmsg", children: "إجابة صحيحة ✓" }),
        x === "no" &&
          e.jsxs("p", {
            className: "err",
            children: ["الإجابة الصح: ", f.answer, " — عادي، بنتعلم من الغلط."],
          }),
      ],
    })
  );
}
const bt = (s) => {
  const n = [...s];
  for (let o = n.length - 1; o > 0; o -= 1) {
    const l = Math.floor(Math.random() * (o + 1));
    [n[o], n[l]] = [n[l], n[o]];
  }
  return n;
};
function ft({ word: s, letters: n, age: o, clap: l, onNext: c }) {
  const d = t.useMemo(() => Hs(s.term, s.lang), [s.term, s.lang]),
    i = s.lang === "ar" && !/[\u064B-\u0652\u0670]/.test(s.term),
    [j, w] = t.useState(0),
    [C, p] = t.useState(i),
    [u, x] = t.useState([]),
    [a, h] = t.useState(null),
    [b, g] = t.useState(!1),
    f = t.useMemo(() => bt(n.map((N, r) => r)), [n]),
    y = (N) => {
      (h(N), setTimeout(() => h(null), 420));
    },
    E = (N) => {
      if (C) return;
      if (N !== j) {
        y("c" + N);
        return;
      }
      (l(N === 0), G(d[N], { lang: s.lang, rate: Z(o), prefer: "child" }));
      const r = j + 1;
      (w(r),
        r >= d.length &&
          (p(!0),
          setTimeout(() => {
            be(s.term, {
              lang: s.lang,
              rate: Z(o),
              prefer: "child",
              audioUrl: s.audio_url,
            });
          }, 500)));
    },
    M = (N) => {
      if (b) return;
      if (N !== u.length) {
        y("l" + N);
        return;
      }
      (l(!1), G(n[N].name, { lang: s.lang, rate: Z(o), prefer: "child" }));
      const r = [...u, N];
      (x(r),
        r.length === n.length &&
          (g(!0),
          setTimeout(() => {
            be(s.term, {
              lang: s.lang,
              rate: Z(o),
              prefer: "child",
              audioUrl: s.audio_url,
            });
          }, 400)));
    },
    v = () => {
      (w(0), p(!1), x([]), g(!1));
    };
  return e.jsxs("div", {
    className: "card stack",
    children: [
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsx("span", { className: "chip", children: "قطّع وركّب" }),
          e.jsx("span", {
            className: "chip",
            children: i
              ? `${n.length} حرف · من غير تقطيع`
              : `${d.length} مقطع · ${n.length} حرف`,
          }),
        ],
      }),
      i
        ? e.jsxs("div", {
            className: "card-flat",
            style: { background: "var(--cloud)" },
            children: [
              e.jsx("b", { className: "small", children: "1) التقطيع" }),
              e.jsx("p", {
                className: "tiny muted",
                children:
                  "الكلمة مكتوبة من غير حركات، والتقطيع الصح محتاج الحركات. عشان كده مش هنقطّعها هنا ومش هنخترع مقاطع، وهنروح على تركيبها من حروفها.",
              }),
            ],
          })
        : e.jsxs("div", {
            className: "card-flat",
            style: { background: "var(--cloud)" },
            children: [
              e.jsx("b", {
                className: "small",
                children: "1) اضغط كل مقطع بالترتيب",
              }),
              e.jsx("p", {
                className: "tiny muted",
                children:
                  "المقطع = حرف مع حركته. دوس عليه، اسمعه، وقوله ورايا. آخر ما تخلص هتسمع الكلمة كاملة.",
              }),
              e.jsx("div", {
                className: "wrap-row",
                style: { marginTop: 8 },
                children: d.map((N, r) =>
                  e.jsx(
                    "button",
                    {
                      className: `btn btn-lg ${r < j ? "btn-mint" : r === j ? "btn-primary" : ""}`,
                      style:
                        a === "c" + r
                          ? { transform: "translateX(4px)" }
                          : void 0,
                      dir: s.lang === "ar" ? "rtl" : "ltr",
                      onClick: () => E(r),
                      children: N,
                    },
                    r,
                  ),
                ),
              }),
              d.length === 1 &&
                e.jsx("p", {
                  className: "tiny muted mt-2",
                  children:
                    "الكلمة دي مقطع واحد، فاسمعلها كلمة كاملة وبعدين ركّبها من حروفها.",
                }),
            ],
          }),
      e.jsxs("div", {
        className: "card-flat",
        style: { opacity: C ? 1 : 0.45 },
        children: [
          e.jsx("b", {
            className: "small",
            children: "2) ركّب الكلمة من حروفها",
          }),
          e.jsx("p", {
            className: "tiny muted",
            children:
              "دوس على الحروف بالترتيب الصح. كل حرف بتدوس عليه بتسمع اسمه.",
          }),
          e.jsx("div", {
            className: "letters",
            style: {
              minHeight: 62,
              justifyContent: "flex-start",
              marginTop: 8,
            },
            dir: s.lang === "ar" ? "rtl" : "ltr",
            children: n.map((N, r) =>
              e.jsx(
                "div",
                {
                  className: `lcard ${u.includes(r) ? "done" : "pending"}`,
                  style: { width: 46, height: 56, fontSize: "1.25rem" },
                  children: u.includes(r) ? N.char : "",
                },
                r,
              ),
            ),
          }),
          e.jsx("div", {
            className: "wrap-row",
            style: { marginTop: 10 },
            dir: s.lang === "ar" ? "rtl" : "ltr",
            children: f.map((N) =>
              e.jsx(
                "button",
                {
                  className: "btn",
                  disabled: u.includes(N) || !C || b,
                  style: {
                    opacity: u.includes(N) ? 0.25 : 1,
                    minWidth: 46,
                    fontSize: "1.2rem",
                    ...(a === "l" + N ? { borderColor: "var(--warn)" } : {}),
                  },
                  onClick: () => M(N),
                  children: n[N].char,
                },
                N,
              ),
            ),
          }),
          !C &&
            e.jsx("p", {
              className: "tiny muted mt-2",
              children: "خلّص المقاطع الأول عشان تفتح التركيب.",
            }),
          b &&
            e.jsx("p", {
              className: "okmsg mt-2",
              children: "ركّبتها لوحدك ✓ — دلوقتي اكتبها بإيدك.",
            }),
        ],
      }),
      e.jsx("p", {
        className: "tiny muted",
        children:
          "الطريقة دي مبنية على إن الطفل بيقرا أسرع لما يبدأ بالمقطع (حرف + حركة) قبل الحرف الواحد، وبعدها يربط كل حرف بصوته وهو بيركّب الكلمة بنفسه.",
      }),
      e.jsx("div", {
        className: "wrap-row",
        style: { justifyContent: "center" },
        children: e.jsx("button", {
          className: "btn btn-sm",
          onClick: v,
          children: "من الأول",
        }),
      }),
      e.jsxs("button", {
        className: "btn btn-primary btn-lg btn-block",
        onClick: c,
        disabled: !b,
        children: [
          b ? "يلا نكتبها بإيدك" : "قطّع وركّب الكلمة الأول",
          " ",
          e.jsx(_, { name: "right" }),
        ],
      }),
    ],
  });
}
const yt = [
  { key: "child", label: "صوت طفولي" },
  { key: "female", label: "صوت أنثوي واضح" },
  { key: "male", label: "صوت ذكوري واضح" },
];
function Nt() {
  const { child: s, reload: n } = U(),
    o = K(),
    [l, c] = t.useState([]),
    [d, i] = t.useState([]),
    [j, w] = t.useState("happy"),
    [C, p] = t.useState(108),
    [u, x] = t.useState("child"),
    [a, h] = t.useState(null),
    [b, g] = t.useState({
      playing: !1,
      paused: !1,
      beat: 0,
      wordIndex: 0,
      kind: null,
    }),
    [f, y] = t.useState([]),
    [E, M] = t.useState(!0),
    [v, N] = t.useState(0),
    r = t.useRef(null),
    [F, T] = t.useState(0.9);
  (t.useEffect(
    () => (
      (async () => {
        const [S, A] = await Promise.all([te({ limit: 300 }), pe()]);
        (c(S), y(A), await Ue(), M(ge("ar") || ge("en")));
      })(),
      () => {
        r.current?.stop();
      }
    ),
    [],
  ),
    t.useEffect(() => {
      p(le[j].tempo);
    }, [j]));
  const m = (S) =>
      i((A) => (A.includes(S) ? A.filter((P) => P !== S) : [...A, S])),
    I = t.useMemo(() => l.filter((S) => d.includes(S.id)), [l, d]),
    B = async () => {
      if (!I.length) {
        o.push("اختار كلمة واحدة على الأقل", "err");
        return;
      }
      r.current?.stop();
      const S = Ks(
        I.map((P) => ({
          id: P.id,
          term: P.term,
          translation: P.translation,
          lang: P.lang,
        })),
        j,
        C,
      );
      h(S);
      const A = new Pe(S, g);
      (A.setVolume(F), (r.current = A), await A.play(0), N(Date.now()));
    },
    L = async () => {
      if (a)
        try {
          const S = (60 / a.tempo) * a.totalBeats;
          (await Ms({
            title: a.title,
            wordIds: a.words.map((A) => A.id),
            style: a.style,
            voice: u,
            tempo: a.tempo,
            lyrics: a,
            durationS: Math.round(S),
          }),
            y(await pe()),
            await n(),
            o.push("الأغنية اتحفظت في المكتبة"));
        } catch (S) {
          o.push(S?.message ?? "مش عارفين نحفظ الأغنية", "err");
        }
    },
    $ = async () => {
      if (a)
        try {
          const S = await Js(a),
            A = URL.createObjectURL(S),
            P = document.createElement("a");
          ((P.href = A),
            (P.download = `${a.title.replace(/\s+/g, "-")}.wav`),
            document.body.appendChild(P),
            P.click(),
            P.remove(),
            setTimeout(() => URL.revokeObjectURL(A), 4e3),
            o.push("نزّلنا الموسيقى (WAV)"));
        } catch {
          o.push("المتصفح مش سامح بالتنزيل", "err");
        }
    },
    D = async (S) => {
      try {
        const A = S.lyrics;
        if (!A?.events) throw new Error("الصيغة مش مفهومة");
        (r.current?.stop(), h(A));
        const P = new Pe(A, g);
        ((r.current = P), await P.play(0));
      } catch {
        o.push("مش عارفين نعيد الأغنية دي", "err");
      }
    },
    R = a?.words[b.wordIndex];
  return e.jsxs("div", {
    className: "stack",
    children: [
      e.jsx(de, { fire: v }),
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsx("h2", { children: "مصنع الأغاني" }),
          e.jsxs("span", {
            className: "chip",
            children: [d.length, " كلمة مختارة"],
          }),
        ],
      }),
      !E &&
        e.jsx("div", {
          className: "card",
          style: { borderColor: "var(--warn)" },
          children: e.jsxs("p", {
            className: "small",
            children: [
              e.jsx("b", { children: "ملاحظة صريحة:" }),
              " المتصفح ده مش فيه صوت ناطق مثبت، فالأغنية هتشتغل بالموسيقى والإيقاع من غير كلمات منطوقة. النطق بيشتغل على سفاري/آيفون وكروم مع أصوات اللغة.",
            ],
          }),
        }),
      e.jsxs("div", {
        className: "card stack",
        children: [
          e.jsxs("div", {
            className: "row-between",
            children: [
              e.jsx("b", { children: "1. اختار الكلمات" }),
              e.jsxs("div", {
                className: "wrap-row",
                children: [
                  e.jsx("button", {
                    className: "btn btn-ghost btn-sm",
                    onClick: () => i(l.slice(0, 8).map((S) => S.id)),
                    children: "أول 8",
                  }),
                  e.jsx("button", {
                    className: "btn btn-ghost btn-sm",
                    onClick: () => i([]),
                    children: "مسح",
                  }),
                ],
              }),
            ],
          }),
          l.length === 0
            ? e.jsx("p", {
                className: "muted small",
                children: "لسه مفيش كلمات. أضف كلمات الأول.",
              })
            : e.jsx("div", {
                className: "wrap-row",
                children: l.map((S) =>
                  e.jsxs(
                    "button",
                    {
                      className: `chip ${d.includes(S.id) ? "on" : ""}`,
                      onClick: () => m(S.id),
                      dir: S.lang === "ar" ? "rtl" : "ltr",
                      children: [
                        S.term,
                        " ",
                        e.jsxs("span", {
                          style: { opacity: 0.7 },
                          children: ["· ", S.translation],
                        }),
                      ],
                    },
                    S.id,
                  ),
                ),
              }),
        ],
      }),
      e.jsxs("div", {
        className: "card stack",
        children: [
          e.jsx("b", { children: "2. نوع الأغنية" }),
          e.jsx("div", {
            className: "wrap-row",
            children: Object.keys(le).map((S) =>
              e.jsxs(
                "button",
                {
                  className: `btn btn-sm ${j === S ? "btn-primary" : ""}`,
                  onClick: () => w(S),
                  "aria-pressed": j === S,
                  children: [le[S].emoji, " ", le[S].label],
                },
                S,
              ),
            ),
          }),
          e.jsxs("div", {
            className: "field",
            children: [
              e.jsxs("label", {
                htmlFor: "tempo",
                children: ["السرعة: ", C, " نبضة/دقيقة"],
              }),
              e.jsx("input", {
                id: "tempo",
                type: "range",
                min: 60,
                max: 150,
                value: C,
                onChange: (S) => p(Number(S.target.value)),
              }),
            ],
          }),
          e.jsxs("div", {
            className: "field",
            children: [
              e.jsx("label", { children: "الصوت" }),
              e.jsx("div", {
                className: "wrap-row",
                children: yt.map((S) =>
                  e.jsxs(
                    "button",
                    {
                      className: `btn btn-sm ${u === S.key ? "btn-primary" : ""}`,
                      onClick: () => x(S.key),
                      "aria-pressed": u === S.key,
                      children: [
                        S.label,
                        qs(s?.target_lang, S.key) ? "" : " (مش متاح)",
                      ],
                    },
                    S.key,
                  ),
                ),
              }),
              e.jsx("span", {
                className: "hint",
                children:
                  "الأصوات المتاحة بتاعة جهازك؛ لو الصوت مش مثبت هنستخدم أقرب صوت متاح.",
              }),
            ],
          }),
          e.jsxs("button", {
            className: "btn btn-rose btn-lg",
            onClick: B,
            disabled: !d.length,
            children: [
              e.jsx(_, { name: "music" }),
              " ",
              a ? "أعد توليد الأغنية" : "اصنع الأغنية",
            ],
          }),
        ],
      }),
      a &&
        e.jsxs("div", {
          className: "card stack",
          children: [
            e.jsxs("div", {
              className: "row-between",
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsx("h3", { children: a.title }),
                    e.jsxs("p", {
                      className: "small muted",
                      children: [
                        le[a.style].label,
                        " · ",
                        a.tempo,
                        " BPM · ",
                        a.words.length,
                        " كلمة",
                      ],
                    }),
                  ],
                }),
                e.jsx("button", {
                  className: "icon-btn",
                  onClick: () => {
                    (r.current?.stop(), h(null));
                  },
                  "aria-label": "إغلاق",
                  children: e.jsx(_, { name: "x" }),
                }),
              ],
            }),
            e.jsxs("div", {
              className: "card-flat",
              style: { background: "var(--cloud)" },
              children: [
                e.jsxs("div", {
                  className: "row-between",
                  children: [
                    e.jsx("span", {
                      className: "chip",
                      children: b.playing
                        ? b.paused
                          ? "متوقف مؤقتًا"
                          : "بتشتغل"
                        : "جاهزة",
                    }),
                    e.jsx("span", {
                      className: "chip ok",
                      children: R ? `${R.term} — ${R.translation}` : "",
                    }),
                  ],
                }),
                e.jsx(Y, { pct: (b.beat / a.totalBeats) * 100 }),
                e.jsxs("div", {
                  className: "wrap-row mt-2",
                  children: [
                    !b.playing || b.paused
                      ? e.jsxs("button", {
                          className: "btn btn-primary",
                          onClick: () =>
                            b.paused ? r.current?.resume() : r.current?.play(0),
                          children: [
                            e.jsx(_, { name: "play" }),
                            " ",
                            b.paused ? "كمّل" : "شغّل",
                          ],
                        })
                      : e.jsxs("button", {
                          className: "btn",
                          onClick: () => r.current?.pause(),
                          children: [
                            e.jsx(_, { name: "pause" }),
                            " إيقاف مؤقت",
                          ],
                        }),
                    e.jsxs("button", {
                      className: "btn",
                      onClick: () => r.current?.stop(),
                      children: [e.jsx(_, { name: "stop" }), " من الأول"],
                    }),
                    e.jsxs("label", {
                      className: "row small",
                      style: { gap: 6 },
                      children: [
                        e.jsx(_, { name: "speaker", size: 16 }),
                        e.jsx("input", {
                          type: "range",
                          min: 0,
                          max: 1,
                          step: 0.05,
                          value: F,
                          onChange: (S) => {
                            const A = Number(S.target.value);
                            (T(A), r.current?.setVolume(A));
                          },
                          "aria-label": "مستوى الصوت",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            e.jsx("div", {
              className: "stack",
              style: { gap: 6 },
              children: a.lyrics.map((S) =>
                e.jsxs(
                  "button",
                  {
                    className: "row-between",
                    style: {
                      padding: "8px 12px",
                      borderRadius: 14,
                      textAlign: "start",
                      background:
                        b.wordIndex === S.wordIndex
                          ? "color-mix(in srgb, var(--grape) 14%, transparent)"
                          : "transparent",
                      border:
                        b.wordIndex === S.wordIndex
                          ? "2px solid var(--grape)"
                          : "2px solid transparent",
                    },
                    onClick: () => r.current?.seekToWord(S.wordIndex),
                    children: [
                      e.jsx("b", {
                        dir: a.words[S.wordIndex].lang === "ar" ? "rtl" : "ltr",
                        children: S.main,
                      }),
                      e.jsx("span", {
                        className: "muted small",
                        dir: a.words[S.wordIndex].lang === "ar" ? "ltr" : "rtl",
                        children: S.sub,
                      }),
                    ],
                  },
                  S.wordIndex,
                ),
              ),
            }),
            e.jsxs("div", {
              className: "wrap-row",
              children: [
                e.jsxs("button", {
                  className: "btn btn-mint",
                  onClick: L,
                  children: [e.jsx(_, { name: "check" }), " احفظ في مكتبتي"],
                }),
                e.jsxs("button", {
                  className: "btn btn-ghost",
                  onClick: $,
                  children: [
                    e.jsx(_, { name: "download" }),
                    " نزّل الموسيقى (WAV)",
                  ],
                }),
              ],
            }),
            e.jsx("p", {
              className: "tiny muted",
              children:
                "الموسيقى متولّدة برمجيًا من كلماتك (كوردات وإيقاع)، والكلمات بتتقال بصوت الجهاز على النغمة. دي مش أغنية من خدمة موسيقى بالذكاء الاصطناعي، ومفيش أي لحن منقول من أغنية معروفة.",
            }),
          ],
        }),
      e.jsxs("div", {
        className: "card stack",
        children: [
          e.jsxs("b", { children: ["مكتبة الأغاني (", f.length, ")"] }),
          f.length === 0
            ? e.jsx("p", {
                className: "muted small",
                children: "لسه مفيش أغاني محفوظة.",
              })
            : e.jsx("div", {
                className: "stack",
                style: { gap: 8 },
                children: f.map((S) =>
                  e.jsxs(
                    "div",
                    {
                      className: "row-between card-flat",
                      style: { padding: 12 },
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("b", { children: S.title }),
                            e.jsxs("p", {
                              className: "tiny muted",
                              children: [
                                le[S.style]?.label ?? S.style,
                                " · ",
                                S.duration_s,
                                " ثانية",
                              ],
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "row",
                          style: { gap: 6 },
                          children: [
                            e.jsxs("button", {
                              className: "btn btn-sm",
                              onClick: () => D(S),
                              children: [
                                e.jsx(_, { name: "play", size: 15 }),
                                " شغّل",
                              ],
                            }),
                            e.jsx("button", {
                              className: "btn btn-ghost btn-sm",
                              onClick: async () => {
                                (await Cs(S.id),
                                  y(await pe()),
                                  o.push("اتحذفت"));
                              },
                              "aria-label": "حذف الأغنية",
                              children: e.jsx(_, { name: "trash", size: 15 }),
                            }),
                          ],
                        }),
                      ],
                    },
                    S.id,
                  ),
                ),
              }),
        ],
      }),
    ],
  });
}
const ae = (s) => [...s].sort(() => Math.random() - 0.5),
  H = (s, n) => ae(s).slice(0, n),
  vt = [
    {
      key: "hunt",
      title: "صائد الكلمات",
      desc: "اسمع الكلمة واختار اللي سمعته",
      emoji: "🎯",
      need: "words",
    },
    {
      key: "match",
      title: "توصيل الكلمات",
      desc: "وصّل الكلمة بترجمتها",
      emoji: "🔗",
      need: "words",
    },
    {
      key: "scramble",
      title: "ترتيب الحروف",
      desc: "رتّب الحروف واعمل الكلمة",
      emoji: "🔤",
      need: "words",
    },
    {
      key: "listenpic",
      title: "اسمع واختار الصورة",
      desc: "اسمع الكلمة واختار صورتها",
      emoji: "🖼️",
      need: "images",
    },
    {
      key: "hidden",
      title: "الكلمة المختفية",
      desc: "شوفها لحظة واكتبها",
      emoji: "👀",
      need: "words",
    },
    {
      key: "complete",
      title: "أكمل الكلمة",
      desc: "كمّل الحروف الناقصة",
      emoji: "✏️",
      need: "words",
    },
    {
      key: "speed",
      title: "تحدي السرعة",
      desc: "اختار صح بسرعة (أو من غير مؤقت)",
      emoji: "⚡",
      need: "words",
    },
    {
      key: "spot",
      title: "اكتشف الخطأ",
      desc: "اختار الكتابة الصح",
      emoji: "🔍",
      need: "words",
    },
  ];
function X({ title: s, score: n, total: o, onQuit: l, children: c }) {
  return e.jsxs("div", {
    className: "page-narrow stack",
    children: [
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsxs("button", {
            className: "btn btn-ghost btn-sm",
            onClick: l,
            children: [e.jsx(_, { name: "back" }), " الألعاب"],
          }),
          e.jsx("span", { className: "chip", children: s }),
          e.jsxs("span", { className: "chip ok", children: [n, " / ", o] }),
        ],
      }),
      c,
    ],
  });
}
function wt({ pool: s, age: n, onFinish: o, onQuit: l }) {
  const c = t.useMemo(() => H(s, Math.min(8, s.length)), [s]),
    [d, i] = t.useState(0),
    [j, w] = t.useState(0),
    [C, p] = t.useState(null),
    u = c[d],
    x = t.useMemo(
      () =>
        u
          ? ae([
              u.term,
              ...H(
                s.filter((h) => h.id !== u.id).map((h) => h.term),
                Math.min(n <= 6 ? 2 : 3, s.length - 1),
              ),
            ])
          : [],
      [u?.id],
    );
  if (
    (t.useEffect(() => {
      u && G(u.term, { lang: u.lang, rate: Z(n) });
    }, [u?.id]),
    !u)
  )
    return null;
  const a = (h) => {
    p(h);
    const b = h === u.term;
    (b && w((g) => g + 1),
      setTimeout(
        () => {
          (p(null), d + 1 < c.length ? i(d + 1) : o(j + (b ? 1 : 0), c.length));
        },
        b ? 600 : 1200,
      ));
  };
  return e.jsx(X, {
    title: "صائد الكلمات",
    score: j,
    total: c.length,
    onQuit: l,
    children: e.jsxs("div", {
      className: "card stack center",
      style: { alignItems: "center" },
      children: [
        e.jsx("button", {
          className: "icon-btn",
          style: { width: 64, height: 64 },
          onClick: () => G(u.term, { lang: u.lang, rate: Z(n) }),
          "aria-label": "اسمع الكلمة تاني",
          children: e.jsx(_, { name: "speaker", size: 28 }),
        }),
        e.jsxs("p", {
          className: "muted small",
          children: ["اسمع واختار الكلمة الصح (", d + 1, "/", c.length, ")"],
        }),
        e.jsx("div", {
          className: "grid",
          style: {
            width: "100%",
            gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
          },
          children: x.map((h) =>
            e.jsx(
              "button",
              {
                className: "btn btn-lg",
                onClick: () => a(h),
                dir: u.lang === "ar" ? "rtl" : "ltr",
                style: {
                  whiteSpace: "normal",
                  background:
                    C === h
                      ? h === u.term
                        ? "var(--mint)"
                        : "#FFE4E9"
                      : void 0,
                },
                children: h,
              },
              h,
            ),
          ),
        }),
      ],
    }),
  });
}
function kt({ pool: s, onFinish: n, onQuit: o }) {
  const l = t.useMemo(() => H(s, Math.min(4, Math.floor(s.length))), [s]),
    c = t.useMemo(
      () =>
        ae(
          l.flatMap((u) => [
            { id: u.id + "-t", word: u, text: u.term, side: "term" },
            { id: u.id + "-r", word: u, text: u.translation, side: "tr" },
          ]),
        ),
      [l],
    ),
    [d, i] = t.useState([]),
    [j, w] = t.useState([]),
    [C, p] = t.useState(0);
  return (
    t.useEffect(() => {
      if (d.length === 2) {
        const [u, x] = d.map((a) => c.find((h) => h.id === a));
        u.word.id === x.word.id && u.side !== x.side
          ? (p((a) => a + 1), w((a) => [...a, u.id, x.id]), i([]))
          : setTimeout(() => i([]), 800);
      }
    }, [d]),
    t.useEffect(() => {
      j.length === c.length &&
        c.length &&
        setTimeout(() => n(C, l.length), 700);
    }, [j.length]),
    e.jsx(X, {
      title: "توصيل الكلمات",
      score: C,
      total: l.length,
      onQuit: o,
      children: e.jsx("div", {
        className: "card",
        children: e.jsx("div", {
          className: "grid",
          style: { gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))" },
          children: c.map((u) => {
            const x = d.includes(u.id) || j.includes(u.id);
            return e.jsx(
              "button",
              {
                className: "btn",
                style: {
                  minHeight: 78,
                  whiteSpace: "normal",
                  background: j.includes(u.id)
                    ? "var(--mint)"
                    : x
                      ? "var(--cloud-2)"
                      : void 0,
                },
                dir: u.side === "term" && u.word.lang === "ar" ? "rtl" : "ltr",
                onClick: () => {
                  !x && d.length < 2 && i((a) => [...a, u.id]);
                },
                children: x ? u.text : "؟",
              },
              u.id,
            );
          }),
        }),
      }),
    })
  );
}
function St({ pool: s, onFinish: n, onQuit: o }) {
  const l = t.useMemo(() => H(s, Math.min(6, s.length)), [s]),
    [c, d] = t.useState(0),
    [i, j] = t.useState(""),
    [w, C] = t.useState(0),
    [p, u] = t.useState(null),
    x = l[c],
    a = t.useMemo(() => (x ? ae(Array.from(x.term)) : []), [x?.id]);
  if (!x) return null;
  const h = () => {
    const b = (f) => f.replace(/\s+/g, "").toLowerCase(),
      g = b(i) === b(x.term);
    (g && C((f) => f + 1),
      u(g ? "صح ✓" : `الصح: ${x.term}`),
      setTimeout(
        () => {
          (u(null),
            j(""),
            c + 1 < l.length ? d(c + 1) : n(w + (g ? 1 : 0), l.length));
        },
        g ? 600 : 1500,
      ));
  };
  return e.jsx(X, {
    title: "ترتيب الحروف",
    score: w,
    total: l.length,
    onQuit: o,
    children: e.jsxs("div", {
      className: "card stack",
      children: [
        e.jsxs("p", {
          className: "muted small center",
          children: [
            "رتّب الحروف عشان تكوّن: ",
            e.jsx("b", {
              dir: x.lang === "ar" ? "ltr" : "rtl",
              children: x.translation,
            }),
          ],
        }),
        e.jsx("div", {
          className: "letters",
          children: a.map((b, g) =>
            e.jsx(
              "button",
              {
                className: "lcard",
                onClick: () => j((f) => f + b),
                "aria-label": `حرف ${b}`,
                children: b,
              },
              g,
            ),
          ),
        }),
        e.jsxs("div", {
          className: "row-between card-flat",
          style: { padding: 12 },
          children: [
            e.jsx("b", {
              dir: x.lang === "ar" ? "rtl" : "ltr",
              style: { fontSize: "1.2rem", minHeight: 28 },
              children: i || "—",
            }),
            e.jsxs("div", {
              className: "row",
              children: [
                e.jsx("button", {
                  className: "btn btn-sm",
                  onClick: () => j(""),
                  children: "مسح",
                }),
                e.jsx("button", {
                  className: "btn btn-primary btn-sm",
                  onClick: h,
                  disabled: !i,
                  children: "تأكيد",
                }),
              ],
            }),
          ],
        }),
        p &&
          e.jsx("p", {
            className: p.startsWith("صح") ? "okmsg center" : "err center",
            children: p,
          }),
      ],
    }),
  });
}
function Ct({ pool: s, age: n, onFinish: o, onQuit: l }) {
  const c = t.useMemo(() => s.filter((h) => h.image_url), [s]),
    d = t.useMemo(() => H(c, Math.min(6, c.length)), [c]),
    [i, j] = t.useState(0),
    [w, C] = t.useState(0),
    [p, u] = t.useState(null),
    x = d[i],
    a = t.useMemo(
      () =>
        x
          ? ae([
              x,
              ...H(
                c.filter((h) => h.id !== x.id),
                Math.min(3, c.length - 1),
              ),
            ])
          : [],
      [x?.id],
    );
  return (
    t.useEffect(() => {
      x && G(x.term, { lang: x.lang, rate: Z(n) });
    }, [x?.id]),
    x
      ? e.jsx(X, {
          title: "اسمع واختار الصورة",
          score: w,
          total: d.length,
          onQuit: l,
          children: e.jsxs("div", {
            className: "card stack",
            children: [
              e.jsxs("button", {
                className: "btn btn-primary",
                onClick: () => G(x.term, { lang: x.lang, rate: Z(n) }),
                children: [e.jsx(_, { name: "speaker" }), " اسمع الكلمة"],
              }),
              e.jsx("div", {
                className: "grid",
                style: { gridTemplateColumns: "repeat(2,1fr)" },
                children: a.map((h) =>
                  e.jsx(
                    "button",
                    {
                      style: {
                        border:
                          p === h.id
                            ? "4px solid var(--grape)"
                            : "4px solid transparent",
                        borderRadius: 18,
                        overflow: "hidden",
                        padding: 0,
                        background: "var(--cloud-2)",
                      },
                      onClick: () => {
                        u(h.id);
                        const b = h.id === x.id;
                        (b && C((g) => g + 1),
                          setTimeout(
                            () => {
                              (u(null),
                                i + 1 < d.length
                                  ? j(i + 1)
                                  : o(w + (b ? 1 : 0), d.length));
                            },
                            b ? 600 : 1300,
                          ));
                      },
                      children: e.jsx("img", {
                        src: h.image_url,
                        alt: h.term,
                        style: {
                          width: "100%",
                          aspectRatio: "1",
                          objectFit: "cover",
                        },
                        loading: "lazy",
                      }),
                    },
                    h.id,
                  ),
                ),
              }),
            ],
          }),
        })
      : null
  );
}
function Mt({ pool: s, onFinish: n, onQuit: o }) {
  const l = t.useMemo(() => H(s, Math.min(6, s.length)), [s]),
    [c, d] = t.useState(0),
    [i, j] = t.useState(0),
    [w, C] = t.useState(!0),
    [p, u] = t.useState(""),
    [x, a] = t.useState(null),
    h = l[c];
  if (
    (t.useEffect(() => {
      if (!h) return;
      C(!0);
      const g = setTimeout(() => C(!1), 2200);
      return () => clearTimeout(g);
    }, [c, h?.id]),
    !h)
  )
    return null;
  const b = () => {
    const g = (y) => y.replace(/\s+/g, "").toLowerCase(),
      f = g(p) === g(h.term);
    (f && j((y) => y + 1),
      a(f ? "صح ✓" : `الصح: ${h.term}`),
      setTimeout(
        () => {
          (a(null),
            u(""),
            c + 1 < l.length ? d(c + 1) : n(i + (f ? 1 : 0), l.length));
        },
        f ? 600 : 1500,
      ));
  };
  return e.jsx(X, {
    title: "الكلمة المختفية",
    score: i,
    total: l.length,
    onQuit: o,
    children: e.jsxs("div", {
      className: "card stack center",
      style: { alignItems: "center" },
      children: [
        e.jsx("p", {
          className: "muted small",
          children: w ? "بص كويس… الكلمة هتختفي" : "اكتب اللي شفته",
        }),
        e.jsx("div", {
          style: { minHeight: 70, display: "grid", placeItems: "center" },
          children: w
            ? e.jsx("h1", {
                dir: h.lang === "ar" ? "rtl" : "ltr",
                style: { fontSize: "2.4rem" },
                children: h.term,
              })
            : e.jsx("span", { className: "chip", children: h.translation }),
        }),
        !w &&
          e.jsxs(e.Fragment, {
            children: [
              e.jsx("input", {
                className: "input",
                value: p,
                onChange: (g) => u(g.target.value),
                dir: h.lang === "ar" ? "rtl" : "ltr",
                autoComplete: "off",
                spellCheck: !1,
              }),
              e.jsx("button", {
                className: "btn btn-primary",
                onClick: b,
                disabled: !p,
                children: "تأكيد",
              }),
            ],
          }),
        x &&
          e.jsx("p", {
            className: x.startsWith("صح") ? "okmsg" : "err",
            children: x,
          }),
      ],
    }),
  });
}
function _t({ pool: s, onFinish: n, onQuit: o }) {
  const l = t.useMemo(() => H(s, Math.min(6, s.length)), [s]),
    [c, d] = t.useState(0),
    [i, j] = t.useState(0),
    [w, C] = t.useState(""),
    [p, u] = t.useState(null),
    x = l[c],
    a = t.useMemo(() => {
      if (!x) return [];
      const f = Array.from(x.term),
        y = f.map((E, M) => M).filter((E) => f[E] !== " ");
      return H(y, Math.max(1, Math.floor(y.length / 3)));
    }, [x?.id]);
  if (!x) return null;
  const h = Array.from(x.term),
    b = a.map((f) => h[f]).join(""),
    g = () => {
      const f = (E) => E.replace(/\s+/g, "").toLowerCase(),
        y = f(w) === f(b);
      (y && j((E) => E + 1),
        u(y ? "صح ✓" : `الصح: ${b}`),
        setTimeout(
          () => {
            (u(null),
              C(""),
              c + 1 < l.length ? d(c + 1) : n(i + (y ? 1 : 0), l.length));
          },
          y ? 600 : 1500,
        ));
    };
  return e.jsx(X, {
    title: "أكمل الكلمة",
    score: i,
    total: l.length,
    onQuit: o,
    children: e.jsxs("div", {
      className: "card stack center",
      style: { alignItems: "center" },
      children: [
        e.jsxs("p", {
          className: "muted small",
          children: [
            "المعنى: ",
            e.jsx("b", {
              dir: x.lang === "ar" ? "ltr" : "rtl",
              children: x.translation,
            }),
          ],
        }),
        e.jsx("div", {
          className: "letters",
          children: h.map((f, y) =>
            e.jsx(
              "div",
              {
                className: `lcard ${a.includes(y) ? "pending" : ""}`,
                children: a.includes(y) ? "_" : f,
              },
              y,
            ),
          ),
        }),
        e.jsx("input", {
          className: "input",
          value: w,
          onChange: (f) => C(f.target.value),
          dir: x.lang === "ar" ? "rtl" : "ltr",
          placeholder: "الحروف الناقصة",
          autoComplete: "off",
        }),
        e.jsx("button", {
          className: "btn btn-primary",
          onClick: g,
          disabled: !w,
          children: "تأكيد",
        }),
        p &&
          e.jsx("p", {
            className: p.startsWith("صح") ? "okmsg" : "err",
            children: p,
          }),
      ],
    }),
  });
}
function It({ pool: s, age: n, onFinish: o, onQuit: l }) {
  const [c, d] = t.useState(n >= 8),
    [i, j] = t.useState(45),
    [w, C] = t.useState(0),
    [p, u] = t.useState(0),
    [x, a] = t.useState(0),
    h = t.useMemo(() => H(s, Math.min(20, s.length)), [s]),
    b = h[w],
    g = t.useMemo(
      () =>
        b
          ? ae([
              b.translation,
              ...H(
                s.filter((y) => y.id !== b.id).map((y) => y.translation),
                3,
              ),
            ])
          : [],
      [b?.id],
    );
  if (
    (t.useEffect(() => {
      if (!c) return;
      const y = setInterval(() => j((E) => E - 1), 1e3);
      return () => clearInterval(y);
    }, [c]),
    t.useEffect(() => {
      c && i <= 0 && o(p, x);
    }, [i]),
    !b)
  )
    return null;
  const f = (y) => {
    const E = y === b.translation;
    (E && u((M) => M + 1),
      a((M) => M + 1),
      w + 1 < h.length ? C(w + 1) : o(p + (E ? 1 : 0), x + 1));
  };
  return e.jsx(X, {
    title: "تحدي السرعة",
    score: p,
    total: x,
    onQuit: l,
    children: e.jsxs("div", {
      className: "card stack",
      children: [
        e.jsxs("div", {
          className: "row-between",
          children: [
            e.jsx("span", {
              className: "chip",
              children: c ? `⏱️ ${i} ثانية` : "بدون مؤقت",
            }),
            e.jsxs("label", {
              className: "row small",
              style: { gap: 6 },
              children: [
                e.jsx("input", {
                  type: "checkbox",
                  checked: c,
                  onChange: (y) => d(y.target.checked),
                }),
                " مؤقت",
              ],
            }),
          ],
        }),
        e.jsx("h2", {
          className: "center",
          dir: b.lang === "ar" ? "rtl" : "ltr",
          children: b.term,
        }),
        e.jsx("div", {
          className: "grid",
          style: { gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))" },
          children: g.map((y) =>
            e.jsx(
              "button",
              {
                className: "btn btn-lg",
                onClick: () => f(y),
                dir: b.lang === "ar" ? "ltr" : "rtl",
                style: { whiteSpace: "normal" },
                children: y,
              },
              y,
            ),
          ),
        }),
      ],
    }),
  });
}
function Et({ pool: s, onFinish: n, onQuit: o }) {
  const l = t.useMemo(() => H(s, Math.min(6, s.length)), [s]),
    [c, d] = t.useState(0),
    [i, j] = t.useState(0),
    [w, C] = t.useState(null),
    p = l[c],
    u = t.useMemo(() => {
      if (!p) return [];
      const x = Array.from(p.term),
        a = new Set();
      let h = 0;
      for (; a.size < 2 && h++ < 30;) {
        const b = Math.floor(Math.random() * x.length),
          g = [...x],
          f =
            Math.random() > 0.5
              ? x[(b + 1) % x.length]
              : String.fromCharCode(97 + Math.floor(Math.random() * 26));
        g[b] = f;
        const y = g.join("");
        y !== p.term && a.add(y);
      }
      return ae([p.term, ...a]);
    }, [p?.id]);
  return p
    ? e.jsx(X, {
        title: "اكتشف الخطأ",
        score: i,
        total: l.length,
        onQuit: o,
        children: e.jsxs("div", {
          className: "card stack center",
          style: { alignItems: "center" },
          children: [
            e.jsxs("p", {
              className: "muted small",
              children: [
                "اختار الكتابة الصح لـ ",
                e.jsx("b", {
                  dir: p.lang === "ar" ? "ltr" : "rtl",
                  children: p.translation,
                }),
              ],
            }),
            e.jsx("div", {
              className: "grid",
              style: {
                width: "100%",
                gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
              },
              children: u.map((x) =>
                e.jsx(
                  "button",
                  {
                    className: "btn btn-lg",
                    dir: p.lang === "ar" ? "rtl" : "ltr",
                    style: {
                      background:
                        w === x
                          ? x === p.term
                            ? "var(--mint)"
                            : "#FFE4E9"
                          : void 0,
                    },
                    onClick: () => {
                      C(x);
                      const a = x === p.term;
                      (a && j((h) => h + 1),
                        setTimeout(
                          () => {
                            (C(null),
                              c + 1 < l.length
                                ? d(c + 1)
                                : n(i + (a ? 1 : 0), l.length));
                          },
                          a ? 600 : 1300,
                        ));
                    },
                    children: x,
                  },
                  x,
                ),
              ),
            }),
          ],
        }),
      })
    : null;
}
function Ft() {
  const { child: s, reload: n } = U();
  K();
  const [o, l] = t.useState([]),
    [c, d] = t.useState(null),
    [i, j] = t.useState(null),
    [w, C] = t.useState(0),
    p = s?.age ?? 8;
  t.useEffect(() => {
    te({ limit: 300 }).then(l);
  }, []);
  const u = async (a, h, b) => {
    (j({ score: a, total: h, key: b }),
      d(null),
      C(Date.now()),
      await _s(b, o.map((g) => g.id).slice(0, 20), a, h, 0),
      await n());
  };
  if (i) {
    const a = i.total ? Math.round((i.score / i.total) * 100) : 0;
    return e.jsxs("div", {
      className: "page-narrow stack",
      children: [
        e.jsx(de, { fire: w }),
        e.jsxs("div", {
          className: "card center stack",
          style: { alignItems: "center" },
          children: [
            e.jsx(V, {
              size: 120,
              mood: a >= 60 ? "cheer" : "oops",
              className: "float",
            }),
            e.jsx("h2", {
              children:
                a >= 80 ? "ممتاز!" : a >= 50 ? "كويس جدًا" : "محاولة حلوة",
            }),
            e.jsxs("p", {
              className: "muted",
              children: ["جبت ", i.score, " من ", i.total],
            }),
            e.jsx(Y, { pct: a }),
            e.jsxs("div", {
              className: "wrap-row",
              style: { justifyContent: "center" },
              children: [
                e.jsx("button", {
                  className: "btn btn-primary",
                  onClick: () => {
                    (j(null), d(i.key));
                  },
                  children: "العب تاني",
                }),
                e.jsx("button", {
                  className: "btn btn-ghost",
                  onClick: () => j(null),
                  children: "كل الألعاب",
                }),
                e.jsx("button", {
                  className: "btn btn-ghost",
                  onClick: () => z("home"),
                  children: "الرئيسية",
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  if (c) {
    const a = {
      pool: o,
      age: p,
      onFinish: (h, b) => u(h, b, c),
      onQuit: () => d(null),
    };
    if (c === "hunt") return e.jsx(wt, { ...a });
    if (c === "match") return e.jsx(kt, { ...a });
    if (c === "scramble") return e.jsx(St, { ...a });
    if (c === "listenpic") return e.jsx(Ct, { ...a });
    if (c === "hidden") return e.jsx(Mt, { ...a });
    if (c === "complete") return e.jsx(_t, { ...a });
    if (c === "speed") return e.jsx(It, { ...a });
    if (c === "spot") return e.jsx(Et, { ...a });
  }
  const x = o.filter((a) => a.image_url).length;
  return e.jsxs("div", {
    className: "stack",
    children: [
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsx("h2", { children: "العب وتعلم" }),
          e.jsxs("span", {
            className: "chip",
            children: [o.length, " كلمة في اللعب"],
          }),
        ],
      }),
      o.length < 2
        ? e.jsxs("div", {
            className: "card center stack",
            style: { alignItems: "center" },
            children: [
              e.jsx(V, { size: 110, mood: "think" }),
              e.jsx("h3", { children: "محتاجين كلمات الأول" }),
              e.jsx("p", {
                className: "muted small",
                children: "أضف 4 كلمات على الأقل عشان الألعاب تشتغل.",
              }),
              e.jsxs("button", {
                className: "btn btn-primary",
                onClick: () => z("add"),
                children: [e.jsx(_, { name: "plus" }), " أضف كلمات"],
              }),
            ],
          })
        : e.jsx("div", {
            className: "tiles",
            children: vt.map((a) => {
              const h = a.need === "images" && x < 4;
              return e.jsxs(
                "button",
                {
                  className: "tile",
                  disabled: h,
                  onClick: () => {
                    h || d(a.key);
                  },
                  style: h ? { opacity: 0.55 } : void 0,
                  children: [
                    e.jsx("span", {
                      className: "ico",
                      style: {
                        background: "linear-gradient(140deg,#9B7BFF,#6D3BE0)",
                        fontSize: 22,
                      },
                      children: a.emoji,
                    }),
                    e.jsx("b", { children: a.title }),
                    e.jsx("small", {
                      children: h
                        ? "محتاجة 4 كلمات بصور (أضف كلمات فيها صور)"
                        : a.desc,
                    }),
                  ],
                },
                a.key,
              );
            }),
          }),
      e.jsx("p", {
        className: "hint center",
        children:
          "كل لعبة بتسجّل نتيجتها في لوحة ولي الأمر، وصعوبتها بتتغير حسب عمر الطفل ومستواه.",
      }),
    ],
  });
}
const Se = (s) => [...s].sort(() => Math.random() - 0.5);
function Kt(n, w) {
  const c = ["write", "picture", "sound", "choice"];
  let k = c[n % c.length];
  return (
    (k === "picture" && !w.image_url && (k = n % 2 ? "write" : "sound")),
    k === "sound" &&
      !(typeof window < "u" && window.speechSynthesis) &&
      (k = "write"),
    k
  );
}
function Lt() {
  const { child: s, reload: n } = U(),
    o = K(),
    [l, c] = t.useState([]),
    [d, i] = t.useState([]),
    [j, w] = t.useState(0),
    [C, p] = t.useState(""),
    [u, x] = t.useState(null),
    [a, h] = t.useState({ correct: 0, wrong: 0 }),
    [b, g] = t.useState(!1),
    [f, y] = t.useState("due"),
    [E, M] = t.useState(!0),
    [v, N] = t.useState(0),
    r = t.useRef(Date.now()),
    F = s?.age ?? 8;
  t.useEffect(() => {
    (async () => {
      const [$, D] = await Promise.all([Ze(15), te({ limit: 300 })]);
      (c($), i(D), M(!1));
    })();
  }, []);
  const T = () => {
      const $ = d.length ? Se(d).slice(0, 10) : [];
      if (!$.length) {
        o.push("أضف كلمات الأول", "err");
        return;
      }
      (y("free"),
        c($),
        w(0),
        h({ correct: 0, wrong: 0 }),
        g(!1),
        (r.current = Date.now()));
    },
    m = l[j],
    I = m ? Kt(j, m) : "write",
    B = t.useMemo(() => {
      if (!m) return [];
      const $ = d
        .filter((D) => D.id !== m.id && D.translation !== m.translation)
        .map((D) => D.translation);
      return Se([m.translation, ...Se($).slice(0, 3)]);
    }, [m?.id, d.length]),
    L = async ($) => {
      if (!m) return;
      const D = (S) => S.replace(/\s+/g, "").toLowerCase(),
        R = D($) === D(I === "choice" ? m.translation : m.term);
      (x(R ? "ok" : "no"),
        h((S) => ({
          correct: S.correct + (R ? 1 : 0),
          wrong: S.wrong + (R ? 0 : 1),
        })));
      try {
        await He(
          m,
          R,
          Date.now() - r.current,
          F,
          I === "choice" ? "choice" : "recall",
        );
      } catch (S) {
        o.push(S?.message ?? "خطأ في الحفظ", "err");
      }
      setTimeout(
        async () => {
          (x(null),
            p(""),
            (r.current = Date.now()),
            j + 1 < l.length ? w(j + 1) : (g(!0), N(Date.now()), await n()));
        },
        R ? 700 : 1500,
      );
    };
  t.useEffect(() => {
    I === "sound" &&
      m &&
      be(m.term, { lang: m.lang, rate: Z(F), audioUrl: m.audio_url });
  }, [m?.id, I]);
  if (E) return e.jsx("div", { className: "skeleton", style: { height: 300 } });
  if (b) {
    const $ = l.length ? Math.round((a.correct / l.length) * 100) : 0;
    return e.jsxs("div", {
      className: "page-narrow stack",
      children: [
        e.jsx(de, { fire: v }),
        e.jsxs("div", {
          className: "card center stack",
          style: { alignItems: "center" },
          children: [
            e.jsx(V, {
              size: 130,
              mood: $ >= 60 ? "cheer" : "happy",
              className: "float",
            }),
            e.jsx("h2", { children: "خلصت المراجعة" }),
            e.jsxs("p", {
              className: "muted",
              children: [a.correct, " صح · ", a.wrong, " محتاجة تركيز"],
            }),
            e.jsx(Y, { pct: $ }),
            e.jsxs("div", {
              className: "wrap-row",
              style: { justifyContent: "center" },
              children: [
                e.jsxs("button", {
                  className: "btn btn-primary",
                  onClick: () => z("words"),
                  children: ["كلماتي ", e.jsx(_, { name: "right" })],
                }),
                e.jsx("button", {
                  className: "btn btn-ghost",
                  onClick: T,
                  children: "مراجعة إضافية",
                }),
                e.jsx("button", {
                  className: "btn btn-ghost",
                  onClick: () => z("home"),
                  children: "الرئيسية",
                }),
              ],
            }),
            e.jsx("p", {
              className: "tiny muted",
              children:
                "الكلمات اللي غلطت فيها هترجعلك قريب (بعد 10 دقايق) من غير خصم نقاط.",
            }),
          ],
        }),
      ],
    });
  }
  if (!l.length) {
    const $ = d
      .map((D) => D.due_at)
      .filter(Boolean)
      .sort()[0];
    return e.jsx("div", {
      className: "page-narrow stack",
      children: e.jsxs("div", {
        className: "card center stack",
        style: { alignItems: "center" },
        children: [
          e.jsx(V, { size: 120, mood: "cheer" }),
          e.jsx("h2", { children: "مافيش مراجعة مستحقة دلوقتي" }),
          e.jsxs("p", {
            className: "muted",
            children: [
              $ ? `أقرب مراجعة ${je($)}.` : "لسه مفيش كلمات في جدول المراجعة.",
              " ",
              "تقدر تتدرب بحرية في أي وقت، أو تضيف كلمات جديدة.",
            ],
          }),
          e.jsxs("div", {
            className: "wrap-row",
            style: { justifyContent: "center" },
            children: [
              e.jsx("button", {
                className: "btn btn-primary",
                onClick: T,
                disabled: !d.length,
                children: "تدرب بحرية",
              }),
              e.jsxs("button", {
                className: "btn btn-ghost",
                onClick: () => z("add"),
                children: [e.jsx(_, { name: "plus" }), " أضف كلمات"],
              }),
            ],
          }),
        ],
      }),
    });
  }
  return e.jsxs("div", {
    className: "page-narrow stack",
    children: [
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsxs("button", {
            className: "btn btn-ghost btn-sm",
            onClick: () => z("home"),
            children: [e.jsx(_, { name: "back" }), " الرئيسية"],
          }),
          e.jsxs("span", {
            className: "chip",
            children: [
              f === "due" ? "مراجعة مستحقة" : "تدريب حر",
              " · ",
              j + 1,
              "/",
              l.length,
            ],
          }),
        ],
      }),
      e.jsx(Y, { pct: (j / l.length) * 100 }),
      e.jsxs("div", {
        className: "card stack",
        children: [
          e.jsxs("div", {
            className: "row-between",
            children: [
              e.jsxs("span", {
                className: "chip ok",
                children: [a.correct, " صح"],
              }),
              e.jsxs("span", {
                className: "chip bad",
                children: [a.wrong, " غلط"],
              }),
            ],
          }),
          I !== "choice"
            ? e.jsxs(e.Fragment, {
                children: [
                  e.jsxs("h3", {
                    children:
                      I === "picture"
                        ? "إيه الكلمة اللي في الصورة؟"
                        : I === "sound"
                          ? "اسمع الكلمة واكتبها"
                          : [
                              "اكتب الكلمة اللي معناها «",
                              e.jsx("span", {
                                dir: m.lang === "ar" ? "ltr" : "rtl",
                                children: m.translation,
                              }),
                              "»",
                            ],
                  }),
                  I === "picture" && m.image_url
                    ? e.jsx("div", {
                        style: {
                          width: "100%",
                          maxWidth: 240,
                          margin: "0 auto",
                          borderRadius: 18,
                          overflow: "hidden",
                          background: "var(--cloud-2)",
                          display: "grid",
                          placeItems: "center",
                        },
                        children: e.jsx("img", {
                          src: m.image_url,
                          alt: "",
                          style: {
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          },
                        }),
                      })
                    : null,
                  I === "sound"
                    ? e.jsx("button", {
                        className: "btn btn-primary",
                        style: { alignSelf: "flex-start" },
                        onClick: () =>
                          be(m.term, {
                            lang: m.lang,
                            rate: Z(F),
                            audioUrl: m.audio_url,
                          }),
                        children: [
                          e.jsx(_, { name: "speaker", size: 16 }),
                          " اسمع الكلمة",
                        ],
                      })
                    : null,
                  e.jsx("input", {
                    className: "input",
                    value: C,
                    onChange: ($) => p($.target.value),
                    dir: m.lang === "ar" ? "rtl" : "ltr",
                    autoComplete: "off",
                    spellCheck: !1,
                    placeholder: "اكتب من ذاكرتك",
                  }),
                  e.jsx("button", {
                    className: "btn btn-primary",
                    onClick: () => L(C),
                    disabled: !C.trim(),
                    children: "تأكيد",
                  }),
                ],
              })
            : e.jsxs(e.Fragment, {
                children: [
                  e.jsxs("h3", {
                    children: [
                      "إيه معنى «",
                      e.jsx("span", {
                        dir: m.lang === "ar" ? "rtl" : "ltr",
                        children: m.term,
                      }),
                      "»؟",
                    ],
                  }),
                  e.jsxs("button", {
                    className: "btn btn-sm",
                    style: { alignSelf: "flex-start" },
                    onClick: () =>
                      be(m.term, {
                        lang: m.lang,
                        rate: Z(F),
                        audioUrl: m.audio_url,
                      }),
                    children: [
                      e.jsx(_, { name: "speaker", size: 15 }),
                      " اسمعها",
                    ],
                  }),
                  e.jsx("div", {
                    className: "grid",
                    style: {
                      gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
                    },
                    children: B.map(($) =>
                      e.jsx(
                        "button",
                        {
                          className: "btn btn-lg",
                          dir: m.lang === "ar" ? "ltr" : "rtl",
                          onClick: () => L($),
                          style: {
                            whiteSpace: "normal",
                            background:
                              u && $ === m.translation ? "var(--mint)" : void 0,
                          },
                          children: $,
                        },
                        $,
                      ),
                    ),
                  }),
                ],
              }),
          u === "ok" && e.jsx("p", { className: "okmsg", children: "صح ✓" }),
          u === "no" &&
            e.jsxs("p", {
              className: "err",
              children: [
                "الإجابة الصح: ",
                I === "choice" ? m.translation : m.term,
              ],
            }),
        ],
      }),
      e.jsx("p", {
        className: "tiny muted center",
        children:
          "المراجعة دي بتعتمد على الاسترجاع من الذاكرة، مش على إعادة القراءة.",
      }),
    ],
  });
}
const $t = [
  "إيه معنى كلمة؟",
  "انطق كلمة",
  "الفرق بين كلمتين",
  "اقترح لعبة",
  "شجعني",
];
function Tt() {
  const { child: s } = U(),
    [n, o] = t.useState([
      {
        from: "lulu",
        text: `أهلاً ${s?.display_name ?? ""}! أنا لولو. اسألني عن معنى كلمة، أو إزاي تنطقها، أو الفرق بين كلمتين. كل إجاباتي من قاموس حقيقي ومن كلماتك.`,
      },
    ]),
    [l, c] = t.useState(""),
    [d, i] = t.useState(!1),
    [j, w] = t.useState([]),
    C = t.useRef(null);
  (t.useEffect(() => {
    te({ limit: 100 }).then(w);
  }, []),
    t.useEffect(() => {
      C.current?.scrollIntoView({ behavior: "smooth" });
    }, [n.length]));
  const p = (a) => o((h) => [...h, a]),
    u = (a) =>
      a
        .replace(
          /إيه|ايه|يعني|معنى|كلمة|الفرق|بين|و|إزاي|ازاي|انطق|نطق|قولي|عايز|عاوز|أعرف|اعرف|من|في|احكيلي|احكي|حكاية|قصة|لي|عن|\?|؟|\./g,
          " ",
        )
        .split(/\s+/)
        .map((b) => b.trim())
        .filter((b) => b.length > 1)
        .slice(0, 3),
    x = async (a) => {
      (p({ from: "me", text: a }), i(!0));
      try {
        const h = a.toLowerCase();
        if (/اقترح|لعبة|العب/.test(a)) {
          p({
            from: "lulu",
            text: "أحسن لعبة دلوقتي هي «صائد الكلمات» — بتسمع الكلمة وتختارها. جربها وابعتلي نتيجتك!",
          });
          return;
        }
        if (/شجع|تعب|مش قادر|صعب/.test(a)) {
          p({
            from: "lulu",
            text: "الغلط مش مشكلة، ده جزء من التعلم. كل مرة بتحاول فيها ذاكرتك بتقوى. جرب كلمة واحدة بس دلوقتي، وبعدها ارتاح.",
          });
          return;
        }
        if (/الفرق|بين/.test(a)) {
          const T = u(a).filter((D) => !/بين/.test(D));
          if (T.length < 2) {
            p({
              from: "lulu",
              text: "اكتب الكلمتين مع بعض، مثال: الفرق بين apple و book",
            });
            return;
          }
          const [m, I] = T,
            [B, L] = await Promise.all([ue(m, "en"), ue(I, "en")]);
          if (!B && !L) {
            p({
              from: "lulu",
              text: "مش لاقي الكلمتين في القاموس. تقدر تضيفهم من صفحة «أضف كلمات» وأنا أشرحهم بعد كده.",
            });
            return;
          }
          const $ = [
            B
              ? `${m}: ${B.definition} (${B.partOfSpeech ?? ""})`
              : `مش لاقي «${m}» في القاموس.`,
            L
              ? `${I}: ${L.definition} (${L.partOfSpeech ?? ""})`
              : `مش لاقي «${I}» في القاموس.`,
          ];
          p({
            from: "lulu",
            text: $.join(`

`),
            link: B?.sourceUrl ?? L?.sourceUrl,
          });
          return;
        }
        const g = u(a)[0];
        if (!g) {
          p({
            from: "lulu",
            text: "اكتب الكلمة اللي عايز تعرفها، مثال: معنى apple",
          });
          return;
        }
        if (/قصة|احكي|حكاية|احكيل/.test(a)) {
          const T = await ve({ mode: "story", word: g, age: s?.age });
          if (T) {
            p({ from: "lulu", text: T });
            return;
          }
          const m = await ue((/[\u0600-\u06FF]/.test(g), g), "en");
          p({
            from: "lulu",
            text: m
              ? `مش قادر أحكي دلوقتي، بس «${g}»: ${m.definition}`
              : `مش قادر أحكي قصة عن «${g}» دلوقتي. جرّب تسألني عن معناها.`,
            link: m?.sourceUrl,
          });
          return;
        }
        if (/انطق|نطق|قولي/.test(a)) {
          const m =
            j.find((I) => I.term.toLowerCase() === g.toLowerCase())?.lang ??
            (/[\u0600-\u06FF]/.test(g) ? "ar" : "en");
          (await G(g, { lang: m, rate: 0.9, prefer: "child" }),
            p({
              from: "lulu",
              text: `سيبك من الكتابة واسمعني: «${g}». كررها بصوتك مرتين.`,
            }));
          return;
        }
        const f = /[\u0600-\u06FF]/.test(g),
          y = f ? "ar" : "en",
          E = f ? "en" : "ar",
          M = j.find((T) => T.term.toLowerCase() === g.toLowerCase());
        let v = M?.translation;
        if (!v)
          try {
            v = (await Qs(g, y, E)).translation;
          } catch {
            v = void 0;
          }
        const r = await ue(f ? (v ?? g) : g, "en");
        if (!r && !v) {
          const T = await ve({ mode: "explain", word: g, age: s?.age });
          if (T) {
            p({ from: "lulu", text: T });
            return;
          }
          p({
            from: "lulu",
            text: `مش لاقي «${g}» في القاموس، ومش عايز أألّف معنى من عندي. تقدر تضيفها من صفحة «أضف كلمات» وأنا أشرحها لك.`,
          });
          return;
        }
        const F = [
          `«${g}»${v ? ` = ${v}` : ""}`,
          r?.definition ? `المعنى: ${r.definition}` : "",
          r?.example ? `مثال: ${r.example}` : "",
          M?.meaning_simple ? `ببساطة: ${M.meaning_simple}` : "",
        ].filter(Boolean);
        p({
          from: "lulu",
          text: F.join(`
`),
          link: r?.sourceUrl,
        });
      } catch {
        const b = u(a)[0],
          g = b ? await ve({ mode: "explain", word: b, age: s?.age }) : null;
        p({
          from: "lulu",
          text:
            g ??
            "حصلت مشكلة في الاتصال بالقاموس دلوقتي. جرّب تاني بعد شوية، أو اسألني عن كلمة موجودة في كلماتك.",
        });
      } finally {
        i(!1);
      }
    };
  return e.jsxs("div", {
    className: "page-narrow stack",
    children: [
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsx("h2", { children: "لولو" }),
          e.jsx("span", { className: "chip", children: "مساعد الكلمات" }),
        ],
      }),
      e.jsxs("div", {
        className: "card stack",
        style: { minHeight: 320 },
        children: [
          n.map((a, h) =>
            e.jsxs(
              "div",
              {
                className: a.from === "lulu" ? "lulu-row" : "row",
                style: {
                  justifyContent: a.from === "me" ? "flex-end" : "flex-start",
                },
                children: [
                  a.from === "lulu" && e.jsx(V, { size: 56 }),
                  e.jsxs("div", {
                    className: "lulu-bubble",
                    style:
                      a.from === "me"
                        ? {
                            background:
                              "linear-gradient(140deg,var(--sky),var(--grape))",
                            color: "#fff",
                            borderColor: "transparent",
                          }
                        : void 0,
                    children: [
                      e.jsx("div", {
                        style: { whiteSpace: "pre-wrap" },
                        children: a.text,
                      }),
                      a.link &&
                        e.jsx("a", {
                          href: a.link,
                          target: "_blank",
                          rel: "noreferrer",
                          className: "tiny",
                          children: "المصدر: Wiktionary",
                        }),
                    ],
                  }),
                ],
              },
              h,
            ),
          ),
          d &&
            e.jsxs("div", {
              className: "lulu-row",
              children: [
                e.jsx(V, { size: 56 }),
                e.jsx("div", { className: "lulu-bubble", children: "بفكر…" }),
              ],
            }),
          e.jsx("div", { ref: C }),
        ],
      }),
      e.jsx("div", {
        className: "scroll-x",
        children: $t.map((a) =>
          e.jsx(
            "button",
            {
              className: "chip",
              onClick: () => {
                c(a);
              },
              children: a,
            },
            a,
          ),
        ),
      }),
      e.jsxs("form", {
        className: "row",
        onSubmit: (a) => {
          (a.preventDefault(), l.trim() && !d && (x(l.trim()), c("")));
        },
        children: [
          e.jsx("input", {
            className: "input",
            value: l,
            onChange: (a) => c(a.target.value),
            placeholder: "اسأل لولو… مثال: معنى apple",
          }),
          e.jsx("button", {
            className: "btn btn-primary",
            type: "submit",
            disabled: d || !l.trim(),
            children: e.jsx(_, { name: "right" }),
          }),
        ],
      }),
      e.jsx("p", {
        className: "tiny muted",
        children:
          "لولو بيجاوب من قاموس Wiktionary ومن كلمات طفلك. لو الكلمة مش في القاموس بيسأل مساعد ذكي بيساعده، ولو المساعد مش متاح بيرجع للقاموس وبقولك بصراحة إنه مش لاقيها.",
      }),
      e.jsx("button", {
        className: "btn btn-ghost btn-sm",
        onClick: () => z("home"),
        children: "رجوع للرئيسية",
      }),
    ],
  });
}
function At() {
  const {
      child: s,
      session: n,
      signOut: o,
      reload: l,
      setTheme: c,
      theme: d,
      settings: i,
    } = U(),
    j = K(),
    [w, C] = t.useState(!1),
    [p, u] = t.useState(null),
    [x, a] = t.useState(""),
    [h, b] = t.useState(""),
    [g, f] = t.useState(null),
    [y, E] = t.useState("overview"),
    [M, v] = t.useState(0),
    [N, r] = t.useState(null),
    [F, T] = t.useState([]),
    [m, I] = t.useState([]),
    [B, L] = t.useState([]),
    [$, D] = t.useState([]),
    [R, S] = t.useState([]),
    [A, P] = t.useState(0),
    [J, Me] = t.useState(i ?? {}),
    [ss, fe] = t.useState([]),
    [ye, _e] = t.useState(""),
    [Ie, Ee] = t.useState(i?.daily_limit_min ?? 20),
    [Fe, Le] = t.useState(!1),
    [ts, $e] = t.useState("");
  (t.useEffect(() => {
    Is().then(u);
  }, []),
    t.useEffect(() => {
      w &&
        (async () => {
          const [k, O, W, ee, ne, se, is, Be, cs] = await Promise.all([
            re(),
            Es(),
            Fs(),
            Ls(),
            pe(),
            Oe(),
            oe(),
            ce(),
            Ce(),
          ]);
          (r(k),
            T(O),
            I(W),
            L(ee),
            D(ne),
            P(se),
            fe(is),
            Me(Be),
            S(cs),
            Ee(Be?.daily_limit_min ?? 20));
        })();
    }, [w]));
  const as = async () => {
      if ((f(null), p === !1)) {
        if (!/^\d{4}$/.test(x)) {
          f("4 أرقام بس");
          return;
        }
        if (x !== h) {
          f("الرقمين مش زي بعض");
          return;
        }
        (await zs(x), C(!0), j.push("تم تعيين الرقم السري"));
      } else (await Bs(x)) ? C(!0) : f("الرقم السري غلط");
    },
    Te = (k, O, W = "application/json") => {
      const ee = new Blob([O], { type: W }),
        ne = URL.createObjectURL(ee),
        se = document.createElement("a");
      ((se.href = ne),
        (se.download = k),
        document.body.appendChild(se),
        se.click(),
        se.remove(),
        setTimeout(() => URL.revokeObjectURL(ne), 4e3));
    },
    ns = async () => {
      try {
        const k = await Ds(n.ownerId);
        (Te(
          `kalimaty-report-${new Date().toISOString().slice(0, 10)}.json`,
          JSON.stringify(k, null, 2),
        ),
          j.push("تم تصدير التقرير"));
      } catch {
        j.push("مش عارفين نصدّر", "err");
      }
    },
    Ae = () => {
      const k =
          "term,translation,lang,stage,correct,wrong,reps,lapses,ease,interval_days,next_due",
        O = F.map((W) =>
          [
            W.term,
            W.translation,
            W.lang,
            W.stage,
            W.correct,
            W.wrong,
            W.reps,
            W.lapses,
            W.ease,
            W.interval_days,
            W.next_due ?? "",
          ]
            .map((ee) => `"${String(ee).replace(/"/g, '""')}"`)
            .join(","),
        );
      Te(
        "kalimaty-words.csv",
        [k, ...O].join(`
`),
        "text/csv;charset=utf-8",
      );
    };
  if (p === null)
    return e.jsx("div", { className: "skeleton", style: { height: 240 } });
  if (!w)
    return e.jsx("div", {
      className: "page-narrow stack",
      children: e.jsxs("div", {
        className: "card stack center",
        style: { alignItems: "center" },
        children: [
          e.jsx(V, { size: 100, mood: "think" }),
          e.jsx("h2", { children: "لوحة ولي الأمر" }),
          e.jsx("p", {
            className: "muted small",
            children:
              p === !1
                ? "اختار رقم سري من 4 أرقام لحماية اللوحة."
                : "ادخل الرقم السري عشان تشوف تقارير طفلك.",
          }),
          e.jsx("input", {
            className: "input",
            style: {
              textAlign: "center",
              letterSpacing: ".6em",
              fontSize: "1.4rem",
              maxWidth: 220,
            },
            type: "password",
            inputMode: "numeric",
            maxLength: 4,
            value: x,
            onChange: (k) => a(k.target.value.replace(/\D/g, "")),
            "aria-label": "الرقم السري",
          }),
          p === !1 &&
            e.jsx("input", {
              className: "input",
              style: {
                textAlign: "center",
                letterSpacing: ".6em",
                fontSize: "1.4rem",
                maxWidth: 220,
              },
              type: "password",
              inputMode: "numeric",
              maxLength: 4,
              value: h,
              onChange: (k) => b(k.target.value.replace(/\D/g, "")),
              "aria-label": "تأكيد الرقم السري",
              placeholder: "تأكيد",
            }),
          g && e.jsx("p", { className: "err", children: g }),
          e.jsxs("button", {
            className: "btn btn-primary",
            onClick: as,
            disabled: x.length !== 4,
            children: [
              e.jsx(_, { name: "lock" }),
              " ",
              p === !1 ? "تعيين الرقم" : "دخول",
            ],
          }),
          e.jsx("button", {
            className: "btn btn-ghost btn-sm",
            onClick: () => z("home"),
            children: "رجوع",
          }),
        ],
      }),
    });
  const ls = [
      { k: "overview", l: "نظرة عامة" },
      { k: "words", l: "الكلمات" },
      { k: "activity", l: "النشاط" },
      { k: "settings", l: "الإعدادات" },
    ],
    ze = (() => {
      const k = [];
      for (let O = 6; O >= 0; O--) {
        const W = new Date(Date.now() - O * 864e5).toISOString().slice(0, 10),
          ee = m.find((ne) => ne.day === W);
        k.push({ day: W, minutes: Math.round((ee?.seconds ?? 0) / 60) });
      }
      return k;
    })(),
    rs = Math.max(1, ...ze.map((k) => k.minutes));
  return e.jsxs("div", {
    className: "stack",
    children: [
      e.jsxs("div", {
        className: "row-between",
        children: [
          e.jsx("h2", { children: "لوحة ولي الأمر" }),
          e.jsxs("button", {
            className: "btn btn-ghost btn-sm",
            onClick: () => z("home"),
            children: [e.jsx(_, { name: "home" }), " الرئيسية"],
          }),
        ],
      }),
      e.jsx("div", {
        className: "scroll-x",
        children: ls.map((k) =>
          e.jsx(
            "button",
            {
              className: `chip ${y === k.k ? "on" : ""}`,
              onClick: () => E(k.k),
              children: k.l,
            },
            k.k,
          ),
        ),
      }),
      y === "overview" &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsxs("div", {
              className: "stats",
              children: [
                e.jsx(q, { value: N?.words ?? 0, label: "كلمات مسجلة" }),
                e.jsx(q, {
                  value: (N?.mastered ?? 0) + (N?.retained ?? 0),
                  label: "متقنة",
                  tone: "var(--ok)",
                }),
                e.jsx(q, {
                  value: N?.review ?? 0,
                  label: "تحتاج مراجعة",
                  tone: "var(--warn)",
                }),
                e.jsx(q, {
                  value: N?.dueToday ?? 0,
                  label: "مستحقة الآن",
                  tone: "var(--coral)",
                }),
                e.jsx(q, {
                  value: N?.streakDays ?? 0,
                  label: "أيام متتابعة",
                  tone: "var(--grape)",
                }),
                e.jsx(q, { value: es(A), label: "وقت النهاردة" }),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsxs("div", {
                  className: "row-between",
                  children: [
                    e.jsx("b", { children: "وقت الاستخدام النهاردة" }),
                    e.jsxs("span", {
                      className: "chip",
                      children: [J?.daily_limit_min ?? 20, " دقيقة حد أقصى"],
                    }),
                  ],
                }),
                e.jsx(Y, {
                  pct: Math.min(
                    100,
                    (A / Math.max(1, J?.daily_limit_min ?? 20)) * 100,
                  ),
                }),
                e.jsx("p", {
                  className: "small muted",
                  children:
                    A >= (J?.daily_limit_min ?? 20)
                      ? "وصل للحد اليومي — الموقع بيقفل الشاشة بلطف لحد بكرة."
                      : `فاضل ${Math.max(0, (J?.daily_limit_min ?? 20) - A)} دقيقة.`,
                }),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsxs("div", {
                  className: "row-between",
                  children: [
                    e.jsx("b", { children: "آخر 7 أيام" }),
                    e.jsx("span", {
                      className: "small muted",
                      children: "دقايق التعلم",
                    }),
                  ],
                }),
                e.jsx("div", {
                  className: "row",
                  style: { alignItems: "flex-end", gap: 8, height: 120 },
                  children: ze.map((k) =>
                    e.jsxs(
                      "div",
                      {
                        style: {
                          flex: 1,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 6,
                        },
                        children: [
                          e.jsx("div", {
                            style: {
                              width: "100%",
                              height: `${(k.minutes / rs) * 90}px`,
                              minHeight: 4,
                              borderRadius: 8,
                              background:
                                "linear-gradient(180deg,var(--sky),var(--grape))",
                            },
                            title: `${k.minutes} دقيقة`,
                          }),
                          e.jsx("span", {
                            className: "tiny muted",
                            children: k.day.slice(5),
                          }),
                        ],
                      },
                      k.day,
                    ),
                  ),
                }),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsx("b", { children: "الكلمات اللي بيتعب فيها" }),
                F.filter((k) => k.wrong > 0)
                  .slice(0, 6)
                  .map((k) =>
                    e.jsxs(
                      "div",
                      {
                        className: "row-between small",
                        children: [
                          e.jsxs("span", {
                            children: [
                              k.term,
                              " ",
                              e.jsxs("span", {
                                className: "muted",
                                children: ["(", k.translation, ")"],
                              }),
                            ],
                          }),
                          e.jsxs("span", {
                            className: "chip bad",
                            children: [k.wrong, " غلط"],
                          }),
                        ],
                      },
                      k.term,
                    ),
                  ),
                !F.some((k) => k.wrong > 0) &&
                  e.jsx("p", {
                    className: "muted small",
                    children: "مفيش أخطاء مسجلة لحد الآن.",
                  }),
              ],
            }),
          ],
        }),
      y === "words" &&
        e.jsxs("div", {
          className: "card stack",
          children: [
            e.jsxs("div", {
              className: "row-between",
              children: [
                e.jsxs("b", { children: ["كل الكلمات (", F.length, ")"] }),
                e.jsxs("button", {
                  className: "btn btn-ghost btn-sm",
                  onClick: Ae,
                  children: [e.jsx(_, { name: "download", size: 15 }), " CSV"],
                }),
              ],
            }),
            e.jsx("div", {
              style: { overflowX: "auto" },
              children: e.jsxs("table", {
                style: {
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: ".86rem",
                },
                children: [
                  e.jsx("thead", {
                    children: e.jsxs("tr", {
                      style: { textAlign: "start", color: "var(--muted)" },
                      children: [
                        e.jsx("th", {
                          style: { padding: 6, textAlign: "start" },
                          children: "الكلمة",
                        }),
                        e.jsx("th", {
                          style: { padding: 6, textAlign: "start" },
                          children: "الترجمة",
                        }),
                        e.jsx("th", {
                          style: { padding: 6, textAlign: "start" },
                          children: "الحالة",
                        }),
                        e.jsx("th", { style: { padding: 6 }, children: "صح" }),
                        e.jsx("th", { style: { padding: 6 }, children: "غلط" }),
                        e.jsx("th", {
                          style: { padding: 6, textAlign: "start" },
                          children: "المراجعة الجاية",
                        }),
                      ],
                    }),
                  }),
                  e.jsx("tbody", {
                    children: F.map((k) =>
                      e.jsxs(
                        "tr",
                        {
                          style: { borderTop: "1px solid var(--line)" },
                          children: [
                            e.jsx("td", {
                              style: { padding: 6 },
                              children: k.term,
                            }),
                            e.jsx("td", {
                              style: { padding: 6 },
                              children: k.translation,
                            }),
                            e.jsx("td", {
                              style: { padding: 6 },
                              children: Q[k.stage] ?? k.stage,
                            }),
                            e.jsx("td", {
                              style: { padding: 6, textAlign: "center" },
                              children: k.correct,
                            }),
                            e.jsx("td", {
                              style: { padding: 6, textAlign: "center" },
                              children: k.wrong,
                            }),
                            e.jsx("td", {
                              style: { padding: 6 },
                              children: k.next_due
                                ? new Date(k.next_due).toLocaleDateString(
                                    "ar-EG",
                                  )
                                : "—",
                            }),
                          ],
                        },
                        k.term + k.lang,
                      ),
                    ),
                  }),
                ],
              }),
            }),
          ],
        }),
      y === "activity" &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsx("b", { children: "جلسات التعلم (آخر 30 يوم)" }),
                m.length === 0 &&
                  e.jsx("p", {
                    className: "muted small",
                    children: "مفيش جلسات مسجلة.",
                  }),
                m
                  .slice(0, 10)
                  .map((k) =>
                    e.jsxs(
                      "div",
                      {
                        className: "row-between small",
                        children: [
                          e.jsx("span", { children: k.day }),
                          e.jsxs("span", {
                            className: "muted",
                            children: [
                              Math.round(k.seconds / 60),
                              " دقيقة · ",
                              k.words_seen,
                              " كلمة · ",
                              k.correct,
                              " صح",
                            ],
                          }),
                        ],
                      },
                      k.day,
                    ),
                  ),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsxs("b", { children: ["الأغاني (", $.length, ")"] }),
                $.map((k) =>
                  e.jsxs(
                    "div",
                    {
                      className: "row-between small",
                      children: [
                        e.jsx("span", { children: k.title }),
                        e.jsxs("span", {
                          className: "muted",
                          children: [k.duration_s, "s"],
                        }),
                      ],
                    },
                    k.id,
                  ),
                ),
                !$.length &&
                  e.jsx("p", {
                    className: "muted small",
                    children: "مفيش أغاني لسه.",
                  }),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsxs("b", { children: ["الألعاب (", B.length, ")"] }),
                B.slice(0, 10).map((k, O) =>
                  e.jsxs(
                    "div",
                    {
                      className: "row-between small",
                      children: [
                        e.jsx("span", { children: k.game_key }),
                        e.jsxs("span", {
                          className: "muted",
                          children: [k.score, "/", k.total],
                        }),
                      ],
                    },
                    O,
                  ),
                ),
                !B.length &&
                  e.jsx("p", {
                    className: "muted small",
                    children: "مفيش ألعاب لسه.",
                  }),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsxs("b", { children: ["الشارات (", R.length, ")"] }),
                R.slice(0, 20).map((k) =>
                  e.jsxs(
                    "div",
                    {
                      className: "row-between small",
                      children: [
                        e.jsx("span", { children: k.title }),
                        e.jsx("span", {
                          className: "muted",
                          children: new Date(k.earned_at).toLocaleDateString(
                            "ar-EG",
                          ),
                        }),
                      ],
                    },
                    k.badge_key,
                  ),
                ),
                !R.length &&
                  e.jsx("p", {
                    className: "muted small",
                    children:
                      "لسه مفيش شارات. أول كلمة أو أول أغنية بتفتح شارة.",
                  }),
              ],
            }),
          ],
        }),
      y === "settings" &&
        e.jsxs(e.Fragment, {
          children: [
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsx("b", { children: "الحد اليومي" }),
                e.jsxs("div", {
                  className: "row",
                  children: [
                    e.jsx("input", {
                      className: "input",
                      type: "number",
                      min: 0,
                      max: 120,
                      value: Ie,
                      onChange: (k) => Ee(Number(k.target.value)),
                      style: { maxWidth: 120 },
                      "aria-label": "الحد اليومي بالدقايق",
                    }),
                    e.jsx("span", {
                      className: "small muted",
                      children: "دقيقة في اليوم (0 = بدون حد)",
                    }),
                  ],
                }),
                e.jsx("button", {
                  className: "btn btn-primary btn-sm",
                  onClick: async () => {
                    (await he({ daily_limit_min: Ie }),
                      j.push("تم الحفظ"),
                      await l());
                  },
                  children: "حفظ الحد",
                }),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsx("b", { children: "تسجيل صوت الطفل" }),
                e.jsxs("label", {
                  className: "row small",
                  style: { gap: 8 },
                  children: [
                    e.jsx("input", {
                      type: "checkbox",
                      checked: !!J?.allow_recording,
                      onChange: async (k) => {
                        (await he({ allow_recording: k.target.checked }),
                          Me({ ...J, allow_recording: k.target.checked }),
                          j.push(
                            k.target.checked
                              ? "التسجيل مسموح"
                              : "التسجيل متوقف",
                          ));
                      },
                    }),
                    "السماح بتسجيل صوت الطفل للمقارنة الذاتية (التسجيل بيتمسح مع إغلاق الصفحة)",
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsx("b", { children: "معاني وصور الكلمات" }),
                e.jsx("p", {
                  className: "tiny muted",
                  children:
                    "بيمشي على كل كلمة محفوظة ويجيب لها المعنى المختصر والصورة اللي اتأكدنا إنها للكلمة. استخدمه لو حاسس إن فيه كلمة معناها أو صورتها غلط.",
                }),
                e.jsx("div", {
                  className: "row",
                  style: { gap: 8 },
                  children: e.jsx("button", {
                    className: "btn btn-primary btn-sm",
                    disabled: Fe,
                    onClick: async () => {
                      Le(!0);
                      try {
                        const k = await Je(s?.native_lang ?? "ar", (O, W) =>
                          $e(`${O}/${W}`),
                        );
                        (j.push(`اتصلح ${k} كلمة`), await l());
                      } catch (k) {
                        j.push(k?.message ?? "مش عارفين نصلح", "err");
                      } finally {
                        (Le(!1), $e(""));
                      }
                    },
                    children: Fe ? `بيصلح… ${ts}` : "صلّح المعاني والصور",
                  }),
                }),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsx("b", { children: "ملف الطفل" }),
                e.jsxs("div", {
                  className: "row-between small",
                  children: [
                    e.jsx("span", { children: "الاسم" }),
                    e.jsx("span", { children: s?.display_name }),
                  ],
                }),
                e.jsxs("div", {
                  className: "row-between small",
                  children: [
                    e.jsx("span", { children: "العمر" }),
                    e.jsxs("span", { children: [s?.age, " سنة"] }),
                  ],
                }),
                e.jsxs("div", {
                  className: "row-between small",
                  children: [
                    e.jsx("span", { children: "كلمات يوميًا" }),
                    e.jsx("span", { children: s?.daily_words }),
                  ],
                }),
                e.jsxs("div", {
                  className: "row-between small",
                  children: [
                    e.jsx("span", { children: "حجم الخط" }),
                    e.jsx("input", {
                      type: "range",
                      min: 0.9,
                      max: 1.3,
                      step: 0.05,
                      value: s?.font_scale ?? 1,
                      onChange: async (k) => {
                        const O = Number(k.target.value);
                        (document.documentElement.style.setProperty(
                          "--fs",
                          String(O),
                        ),
                          await $s(s.id, { font_scale: O }));
                      },
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsx("b", { children: "القوائم" }),
                ss.map((k) =>
                  e.jsxs(
                    "div",
                    {
                      className: "row-between small",
                      children: [
                        e.jsxs("span", { children: [k.emoji, " ", k.name] }),
                        e.jsx("button", {
                          className: "btn btn-ghost btn-sm",
                          onClick: async () => {
                            (await Ts(k.id), fe(await oe()), j.push("اتحذفت"));
                          },
                          "aria-label": `حذف ${k.name}`,
                          children: e.jsx(_, { name: "trash", size: 14 }),
                        }),
                      ],
                    },
                    k.id,
                  ),
                ),
                e.jsxs("div", {
                  className: "row",
                  children: [
                    e.jsx("input", {
                      className: "input",
                      placeholder: "قائمة جديدة",
                      value: ye,
                      onChange: (k) => _e(k.target.value),
                    }),
                    e.jsx("button", {
                      className: "btn btn-sm",
                      onClick: async () => {
                        ye.trim() &&
                          (await Ge(ye.trim()), _e(""), fe(await oe()));
                      },
                      children: "إضافة",
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsx("b", { children: "المظهر" }),
                e.jsxs("div", {
                  className: "wrap-row",
                  children: [
                    e.jsxs("button", {
                      className: `btn btn-sm ${d === "light" ? "btn-primary" : ""}`,
                      onClick: () => {
                        (c("light"), he({ theme: "light" }));
                      },
                      children: [e.jsx(_, { name: "sun", size: 15 }), " فاتح"],
                    }),
                    e.jsxs("button", {
                      className: `btn btn-sm ${d === "dark" ? "btn-primary" : ""}`,
                      onClick: () => {
                        (c("dark"), he({ theme: "dark" }));
                      },
                      children: [e.jsx(_, { name: "moon", size: 15 }), " غامق"],
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "card stack",
              children: [
                e.jsx("b", { children: "بياناتك" }),
                e.jsxs("div", {
                  className: "wrap-row",
                  children: [
                    e.jsxs("button", {
                      className: "btn btn-sm",
                      onClick: ns,
                      children: [
                        e.jsx(_, { name: "download", size: 15 }),
                        " تصدير تقرير كامل (JSON)",
                      ],
                    }),
                    e.jsxs("button", {
                      className: "btn btn-sm",
                      onClick: Ae,
                      children: [
                        e.jsx(_, { name: "download", size: 15 }),
                        " تصدير الكلمات (CSV)",
                      ],
                    }),
                  ],
                }),
                e.jsx("p", {
                  className: "tiny muted",
                  children:
                    "التصدير بيشمل كل كلمات الطفل وتقدمه وجلساته وأغانيه. البيانات كلها على جهازك.",
                }),
                e.jsx("div", { className: "divider" }),
                e.jsxs("button", {
                  className: "btn btn-ghost btn-sm",
                  onClick: () => {
                    (o(), z("home"));
                  },
                  children: [
                    e.jsx(_, { name: "logout", size: 15 }),
                    " تسجيل الخروج",
                  ],
                }),
                e.jsxs("button", {
                  className: "btn btn-sm",
                  style: {
                    background: "#FFE4E9",
                    color: "#9C2036",
                    borderColor: "transparent",
                  },
                  onClick: () => v(1),
                  children: [
                    e.jsx(_, { name: "trash", size: 15 }),
                    " حذف الحساب وكل البيانات",
                  ],
                }),
                e.jsx(Xe, {
                  open: M > 0,
                  onClose: () => v(0),
                  title: "حذف الحساب",
                  children:
                    M === 1
                      ? e.jsxs("div", {
                          className: "stack",
                          children: [
                            e.jsx("p", {
                              className: "small",
                              children:
                                "هيتحذف حساب الطفل وكل بياناته: الكلمات، التقدم، الأغاني، الشارات. الحذف نهائي ومش ممكن نرجّعه.",
                            }),
                            e.jsxs("div", {
                              className: "row",
                              style: { gap: 8 },
                              children: [
                                e.jsx("button", {
                                  className: "btn btn-primary",
                                  onClick: () => v(2),
                                  children: "متابعة",
                                }),
                                e.jsx("button", {
                                  className: "btn btn-ghost",
                                  onClick: () => v(0),
                                  children: "إلغاء",
                                }),
                              ],
                            }),
                          ],
                        })
                      : e.jsxs("div", {
                          className: "stack",
                          children: [
                            e.jsxs("p", {
                              className: "small",
                              children: [
                                e.jsx("b", { children: "تأكيد أخير:" }),
                                " لو ضغطت «احذف نهائيًا» مش هينفع نرجّع أي حاجة.",
                              ],
                            }),
                            e.jsxs("div", {
                              className: "row",
                              style: { gap: 8 },
                              children: [
                                e.jsxs("button", {
                                  className: "btn btn-rose",
                                  onClick: async () => {
                                    try {
                                      (await As(n.ownerId),
                                        v(0),
                                        await o(),
                                        j.push("تم حذف الحساب والبيانات"));
                                    } catch {
                                      j.push("مش عارفين نحذف", "err");
                                    }
                                  },
                                  children: [
                                    e.jsx(_, { name: "trash", size: 15 }),
                                    " احذف نهائيًا",
                                  ],
                                }),
                                e.jsx("button", {
                                  className: "btn btn-ghost",
                                  onClick: () => v(0),
                                  children: "رجوع",
                                }),
                              ],
                            }),
                          ],
                        }),
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function zt() {
  const [s, n] = t.useState(() => window.location.hash.replace(/^#\/?/, ""));
  t.useEffect(() => {
    const l = () => n(window.location.hash.replace(/^#\/?/, ""));
    return (
      window.addEventListener("hashchange", l),
      () => window.removeEventListener("hashchange", l)
    );
  }, []);
  const o = s.split("/").filter(Boolean);
  return { path: o[0] ?? "home", param: o[1] ?? null, go: z };
}
function z(s) {
  ((window.location.hash = "#/" + s.replace(/^\/+/, "")),
    window.scrollTo({ top: 0, behavior: "smooth" }));
}
const Bt = [
  { key: "home", label: "الرئيسية", icon: "home" },
  { key: "words", label: "كلماتي", icon: "book" },
  { key: "add", label: "أضف كلمات", icon: "plus" },
  { key: "review", label: "راجع", icon: "review" },
  { key: "games", label: "العب", icon: "game" },
];
function Dt() {
  const {
      booted: s,
      bootError: n,
      session: o,
      child: l,
      theme: c,
      setTheme: d,
      stats: i,
      reload: j,
    } = U(),
    { path: w, param: C } = zt(),
    [p, u] = t.useState(null);
  if (
    (t.useEffect(() => {
      if (!o || !l) return;
      const a = "kalimaty.contentfix.v3";
      if (localStorage.getItem(a)) return;
      let h = !1;
      return (
        (async () => {
          const b = await te({ limit: 500 }).catch(() => []);
          if (!h) {
            if (!b.length) {
              localStorage.setItem(a, "1");
              return;
            }
            (u({ done: 0, total: b.length }),
              await Je(l.native_lang ?? "ar", (g, f) => {
                h || u({ done: g, total: f });
              }).catch(() => {}),
              !h && (localStorage.setItem(a, "1"), u(null), await j()));
          }
        })(),
        () => {
          h = !0;
        }
      );
    }, [o?.ownerId, l?.id]),
    !s)
  )
    return e.jsx("div", {
      className: "shell",
      children: e.jsx("div", {
        className: "page wrap",
        style: { display: "grid", placeItems: "center", minHeight: "80vh" },
        children: e.jsxs("div", {
          className: "stack center",
          style: { alignItems: "center" },
          children: [
            e.jsx(V, { size: 140, className: "float" }),
            e.jsx("h2", { children: "بنجهّز كَلِمَتي…" }),
            e.jsx("p", {
              className: "muted small",
              children: "بنجهّز قاعدة البيانات على جهازك",
            }),
          ],
        }),
      }),
    });
  if (!o) return e.jsx(lt, {});
  if (!l) return e.jsx(ct, {});
  const x = (() => {
    switch (w) {
      case "add":
        return e.jsx(ot, {});
      case "words":
        return e.jsx(dt, {});
      case "learn":
        return e.jsx(ht, { id: C });
      case "songs":
        return e.jsx(Nt, {});
      case "games":
        return e.jsx(Ft, {});
      case "review":
        return e.jsx(Lt, {});
      case "tutor":
        return e.jsx(Tt, {});
      case "parent":
        return e.jsx(At, {});
      default:
        return e.jsx(nt, {});
    }
  })();
  return e.jsxs("div", {
    className: "shell",
    children: [
      e.jsx("header", {
        className: "topbar",
        children: e.jsxs("div", {
          className: "wrap topbar-in",
          children: [
            e.jsxs("a", {
              className: "brand",
              href: "#/home",
              "aria-label": "كَلِمَتي، الصفحة الرئيسية",
              children: [
                e.jsx("span", {
                  className: "brand-mark",
                  children: e.jsxs("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "#fff",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [
                      e.jsx("path", {
                        d: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z",
                      }),
                      e.jsx("path", { d: "M9 8h7M9 12h5" }),
                    ],
                  }),
                }),
                e.jsxs("span", {
                  className: "brand-txt",
                  children: [
                    e.jsx("b", { children: "كَلِمَتي" }),
                    e.jsx("span", { children: "KALIMATY AI" }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "top-actions",
              children: [
                e.jsx("button", {
                  className: "icon-btn",
                  onClick: () => z("tutor"),
                  title: "لولو",
                  "aria-label": "لولو المساعد",
                  children: e.jsx(_, { name: "chat" }),
                }),
                e.jsx("button", {
                  className: "icon-btn",
                  onClick: () => d(c === "dark" ? "light" : "dark"),
                  title: "الوضع الليلي",
                  "aria-label": "تبديل الوضع الليلي",
                  children: e.jsx(_, { name: c === "dark" ? "sun" : "moon" }),
                }),
                e.jsx("button", {
                  className: "icon-btn",
                  onClick: () => z("parent"),
                  title: "لوحة ولي الأمر",
                  "aria-label": "لوحة ولي الأمر",
                  children: e.jsx(_, { name: "shield" }),
                }),
              ],
            }),
          ],
        }),
      }),
      e.jsx("main", {
        className: "page",
        children: e.jsx("div", { className: "wrap", children: x }),
      }),
      p &&
        e.jsx("div", {
          className: "wrap",
          style: {
            position: "fixed",
            insetInline: 0,
            bottom: 74,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 40,
          },
          children: e.jsxs("span", {
            className: "chip",
            style: {
              background: "var(--card)",
              boxShadow: "0 6px 20px rgba(0,0,0,.14)",
            },
            children: ["بنراجع معاني وصور الكلمات… ", p.done, "/", p.total],
          }),
        }),
      e.jsx("nav", {
        className: "nav",
        "aria-label": "التنقل الرئيسي",
        children: Bt.map((a) =>
          e.jsxs(
            "a",
            {
              href: `#/${a.key}`,
              className:
                w === a.key || (w === "learn" && a.key === "words")
                  ? "active"
                  : "",
              children: [
                e.jsx(_, { name: a.icon }),
                e.jsx("span", { children: a.label }),
                a.key === "review" && i?.dueToday
                  ? e.jsx("span", {
                      className: "chip bad",
                      style: { padding: "0 6px", fontSize: ".62rem" },
                      children: i.dueToday,
                    })
                  : null,
              ],
            },
            a.key,
          ),
        ),
      }),
    ],
  });
}
os(document.getElementById("root")).render(
  e.jsx(ds.StrictMode, {
    children: e.jsx(Ys, { children: e.jsx(Xs, { children: e.jsx(Dt, {}) }) }),
  }),
);
