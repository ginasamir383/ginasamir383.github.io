let w = null;
const S = ["pglite-client-1.txt", "pglite-client-2.txt", "pglite-client-3.txt"];
function D() {
  return (
    w ||
    ((w = (async () => {
      const e = "./assets/",
        n = await Promise.all(
          S.map(async (l) => {
            const o = await fetch(e + l);
            if (!o.ok) throw new Error(`Could not load ${l} (${o.status})`);
            return (await o.text()).replace(/\r?\n$/, "");
          }),
        ),
        a = URL.createObjectURL(
          new Blob([n.join("")], { type: "text/javascript" }),
        ),
        s = await import(a);
      URL.revokeObjectURL(a);
      const t = s.PGlite ?? s.U ?? s.default;
      if (typeof t != "function")
        throw new Error("PGlite module did not export a class");
      return t;
    })()),
    w)
  );
}
const q = `-- =====================================================================
-- كَلِمَتي | Kalimaty AI — PostgreSQL schema (runs on Supabase as-is)
-- Postgres 15+/16. Applied once at first launch by src/db/index.ts.
-- =====================================================================
-- gen_random_uuid() is built into PostgreSQL 13+ (no extension needed; also works on Supabase).

-- ---------- session helpers -------------------------------------------
create or replace function app_owner() returns uuid language sql stable as $$
  select nullif(current_setting('app.owner_id', true), '')::uuid
$$;
create or replace function app_child() returns uuid language sql stable as $$
  select nullif(current_setting('app.child_id', true), '')::uuid
$$;

-- ---------- accounts ---------------------------------------------------
create table if not exists users (
  id            uuid primary key default gen_random_uuid(),
  email         text not null unique,
  password_hash text not null,
  salt          text not null,
  consent_at    timestamptz,
  created_at    timestamptz not null default now()
);

-- Google sign-in: an account can exist without a password, keyed by the Google subject id
alter table users add column if not exists google_sub text;
alter table users alter column password_hash drop not null;
alter table users alter column salt drop not null;
create unique index if not exists users_google_sub_key on users(google_sub) where google_sub is not null;

create table if not exists child_profiles (
  id             uuid primary key default gen_random_uuid(),
  owner_id       uuid not null references users(id) on delete cascade,
  display_name   text not null,
  age            int  not null default 7 check (age between 3 and 14),
  native_lang    text not null default 'ar',
  target_lang    text not null default 'en',
  level          text not null default 'beginner' check (level in ('beginner','intermediate','advanced')),
  daily_words    int  not null default 5 check (daily_words between 1 and 20),
  font_scale     numeric not null default 1,
  avatar         text not null default 'star',
  created_at     timestamptz not null default now()
);

-- the parent (owner) of the active child, used by parent-side policies
create or replace function app_owns_child(c uuid) returns boolean language sql stable as $$
  select exists (select 1 from child_profiles p where p.id = c and p.owner_id = app_owner())
$$;

create table if not exists parent_settings (
  owner_id        uuid primary key references users(id) on delete cascade,
  pin_hash        text,
  pin_salt        text,
  daily_limit_min int not null default 20,
  allow_recording boolean not null default false,
  theme           text not null default 'light',
  updated_at      timestamptz not null default now()
);

-- ---------- vocabulary -------------------------------------------------
create table if not exists word_lists (
  id         uuid primary key default gen_random_uuid(),
  child_id   uuid not null references child_profiles(id) on delete cascade,
  name       text not null,
  emoji      text not null default '📚',
  is_custom  boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists words (
  id                uuid primary key default gen_random_uuid(),
  child_id          uuid not null references child_profiles(id) on delete cascade,
  list_id           uuid references word_lists(id) on delete set null,
  term              text not null,
  lang              text not null check (lang in ('ar','en')),
  translation       text not null,
  alt_meanings      jsonb not null default '[]'::jsonb,
  meaning_simple    text,
  example_sentence  text,
  example_translation text,
  image_url         text,
  image_credit      text,
  audio_url         text,
  part_of_speech    text,
  syllables         jsonb not null default '[]'::jsonb,
  letters           jsonb not null default '[]'::jsonb,
  created_at        timestamptz not null default now(),
  unique (child_id, term, lang)
);

create table if not exists word_learning_progress (
  word_id      uuid primary key references words(id) on delete cascade,
  child_id     uuid not null references child_profiles(id) on delete cascade,
  stage        text not null default 'new' check (stage in ('new','learning','review','mastered','retained')),
  correct      int not null default 0,
  wrong        int not null default 0,
  streak       int not null default 0,
  ease         numeric not null default 2.5,
  interval_days numeric not null default 0,
  reps         int not null default 0,
  lapses       int not null default 0,
  avg_ms       int not null default 0,
  recall_reps  int not null default 0,
  last_seen    timestamptz,
  updated_at   timestamptz not null default now()
);

create table if not exists review_schedule (
  id       uuid primary key default gen_random_uuid(),
  word_id  uuid not null references words(id) on delete cascade,
  child_id uuid not null references child_profiles(id) on delete cascade,
  due_at   timestamptz not null,
  step     int not null default 0,
  kind     text not null default 'review',
  done_at  timestamptz,
  result   text
);

-- additive migration: typed / spoken / picture recall successes (0 on existing rows)
alter table word_learning_progress add column if not exists recall_reps int not null default 0;

-- ---------- songs, games, sessions, rewards ----------------------------
create table if not exists songs (
  id         uuid primary key default gen_random_uuid(),
  child_id   uuid not null references child_profiles(id) on delete cascade,
  title      text not null,
  word_ids   uuid[] not null default '{}',
  style      text not null default 'happy',
  voice      text not null default 'female',
  tempo      int not null default 104,
  lyrics     jsonb not null default '[]'::jsonb,
  audio_wav  bytea,
  duration_s numeric,
  created_at timestamptz not null default now()
);

create table if not exists games (
  id         uuid primary key default gen_random_uuid(),
  child_id   uuid not null references child_profiles(id) on delete cascade,
  game_key   text not null,
  word_ids   uuid[] not null default '{}',
  score      int not null default 0,
  total      int not null default 0,
  duration_ms int not null default 0,
  played_at  timestamptz not null default now()
);

create table if not exists achievements (
  id        uuid primary key default gen_random_uuid(),
  child_id  uuid not null references child_profiles(id) on delete cascade,
  badge_key text not null,
  title     text not null,
  earned_at timestamptz not null default now(),
  unique (child_id, badge_key)
);

create table if not exists learning_sessions (
  id         uuid primary key default gen_random_uuid(),
  child_id   uuid not null references child_profiles(id) on delete cascade,
  kind       text not null,
  started_at timestamptz not null default now(),
  ended_at   timestamptz,
  seconds    int not null default 0,
  words_seen int not null default 0,
  correct    int not null default 0,
  wrong      int not null default 0
);

-- ---------- shared caches (not personal data) -------------------------
create table if not exists translation_cache (
  key        text primary key,
  term       text not null,
  src        text not null,
  dst        text not null,
  payload    jsonb not null,
  provider   text not null,
  created_at timestamptz not null default now()
);

create table if not exists media_cache (
  key        text primary key,
  kind       text not null,
  url        text,
  mime       text,
  bytes      bytea,
  created_at timestamptz not null default now()
);

-- ---------- indexes ----------------------------------------------------
create index if not exists idx_words_child on words(child_id);
create index if not exists idx_progress_child on word_learning_progress(child_id);
create index if not exists idx_review_due on review_schedule(child_id, due_at) where done_at is null;
create index if not exists idx_sessions_child on learning_sessions(child_id, started_at desc);
create index if not exists idx_games_child on games(child_id, played_at desc);

-- =====================================================================
-- Row Level Security
-- The application connects as the low-privilege role kal_app and sets
-- app.owner_id / app.child_id for the signed-in session. Every personal
-- table is fenced to the active child (or to the parent who owns it).
-- =====================================================================
do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'kal_app') then
    create role kal_app nologin;
  end if;
end $$;

grant usage on schema public to kal_app;
grant select, insert, update, delete on all tables in schema public to kal_app;
alter default privileges in schema public grant select, insert, update, delete on tables to kal_app;

alter table users                   enable row level security;
alter table child_profiles          enable row level security;
alter table parent_settings         enable row level security;
alter table word_lists              enable row level security;
alter table words                   enable row level security;
alter table word_learning_progress  enable row level security;
alter table review_schedule         enable row level security;
alter table songs                   enable row level security;
alter table games                   enable row level security;
alter table achievements            enable row level security;
alter table learning_sessions       enable row level security;
alter table translation_cache       enable row level security;
alter table media_cache             enable row level security;

-- users: only your own row
drop policy if exists users_self on users;
create policy users_self on users for all to kal_app
  using (id = app_owner()) with check (id = app_owner());

-- child profiles: the owner sees and edits their own children
drop policy if exists child_own on child_profiles;
create policy child_own on child_profiles for all to kal_app
  using (owner_id = app_owner()) with check (owner_id = app_owner());

drop policy if exists settings_own on parent_settings;
create policy settings_own on parent_settings for all to kal_app
  using (owner_id = app_owner()) with check (owner_id = app_owner());

-- personal learning tables: active child only
drop policy if exists word_lists_child on word_lists;
create policy word_lists_child on word_lists for all to kal_app
  using (child_id = app_child() or app_owns_child(child_id))
  with check (child_id = app_child() or app_owns_child(child_id));

drop policy if exists words_child on words;
create policy words_child on words for all to kal_app
  using (child_id = app_child() or app_owns_child(child_id))
  with check (child_id = app_child() or app_owns_child(child_id));

drop policy if exists progress_child on word_learning_progress;
create policy progress_child on word_learning_progress for all to kal_app
  using (child_id = app_child() or app_owns_child(child_id))
  with check (child_id = app_child() or app_owns_child(child_id));

drop policy if exists review_child on review_schedule;
create policy review_child on review_schedule for all to kal_app
  using (child_id = app_child() or app_owns_child(child_id))
  with check (child_id = app_child() or app_owns_child(child_id));

drop policy if exists songs_child on songs;
create policy songs_child on songs for all to kal_app
  using (child_id = app_child() or app_owns_child(child_id))
  with check (child_id = app_child() or app_owns_child(child_id));

drop policy if exists games_child on games;
create policy games_child on games for all to kal_app
  using (child_id = app_child() or app_owns_child(child_id))
  with check (child_id = app_child() or app_owns_child(child_id));

drop policy if exists achievements_child on achievements;
create policy achievements_child on achievements for all to kal_app
  using (child_id = app_child() or app_owns_child(child_id))
  with check (child_id = app_child() or app_owns_child(child_id));

drop policy if exists sessions_child on learning_sessions;
create policy sessions_child on learning_sessions for all to kal_app
  using (child_id = app_child() or app_owns_child(child_id))
  with check (child_id = app_child() or app_owns_child(child_id));

-- caches: shared, no personal data, but still fenced to a signed-in session
drop policy if exists cache_read on translation_cache;
create policy cache_read on translation_cache for all to kal_app
  using (app_owner() is not null) with check (app_owner() is not null);
drop policy if exists media_read on media_cache;
create policy media_read on media_cache for all to kal_app
  using (app_owner() is not null) with check (app_owner() is not null);

-- ---------- starter word lists (shared vocabulary, no child data) ------
-- Created per child on first launch by the app, not seeded here.

-- verified word pictures, so a word is only fetched from Wikimedia once
create table if not exists word_media (
  key        text primary key,
  payload    jsonb not null,
  created_at timestamptz not null default now()
);

drop policy if exists word_media_read on word_media;
create policy word_media_read on word_media for all to kal_app
  using (app_owner() is not null) with check (app_owner() is not null);
`;
let r = null,
  p = null,
  f = Promise.resolve(),
  y = "memory";
function u(e) {
  const n = f.then(e, e);
  return ((f = n.catch(() => {})), n);
}
async function _() {
  return (
    p ||
    ((p = (async () => {
      const e = await D();
      try {
        ((r = new e("idb://kalimaty")), await r.waitReady, (y = "idb"));
      } catch (n) {
        (console.warn(
          "IndexedDB persistence unavailable, using in-memory Postgres",
          n,
        ),
          (r = new e()),
          await r.waitReady,
          (y = "memory"));
      }
      (await r.exec(q), await r.exec("reset role"), await __repairWords(r));
      return r;
    })()),
    p)
  );
}
function i(e, n = []) {
  return u(async () => (r || (await _()), (await r.query(e, n)).rows));
}
function d(e, n = []) {
  return u(async () => {
    (r || (await _()), await r.exec("reset role"));
    try {
      return (await r.query(e, n)).rows;
    } finally {
      await r.exec("set role kal_app");
    }
  });
}
async function m(e, n) {
  await u(async () => {
    (r || (await _()),
      await r.exec("reset role"),
      await r.query("select set_config('app.owner_id', $1, false)", [e ?? ""]),
      await r.query("select set_config('app.child_id', $1, false)", [n ?? ""]),
      await r.exec("set role kal_app"));
  });
}
async function z() {
  await u(async () => {
    r &&
      (await r.exec("reset role"),
      await r.query("select set_config('app.owner_id', '', false)"),
      await r.query("select set_config('app.child_id', '', false)"),
      await r.exec("set role kal_app"));
  });
}
async function P(e) {
  return u(async () => {
    (r || (await _()), await r.exec("reset role"));
    try {
      const n = {},
        a = [
          "child_profiles",
          "parent_settings",
          "word_lists",
          "words",
          "word_learning_progress",
          "review_schedule",
          "songs",
          "games",
          "achievements",
          "learning_sessions",
        ];
      for (const t of a) {
        const l =
            t === "parent_settings" || t === "child_profiles"
              ? "owner_id"
              : "child_id",
          o =
            t === "parent_settings" || t === "child_profiles"
              ? `select * from ${t} where owner_id = $1`
              : `select * from ${t} where child_id in (select id from child_profiles where owner_id = $1)`;
        n[t] = (await r.query(o, [e])).rows;
      }
      const s = await r.query(
        "select id, email, created_at from users where id = $1",
        [e],
      );
      return ((n.account = s.rows[0] ?? null), n);
    } finally {
      await r.exec("set role kal_app");
    }
  });
}
async function R(e) {
  await u(async () => {
    (r || (await _()), await r.exec("reset role"));
    try {
      await r.query("delete from users where id = $1", [e]);
    } finally {
      await r.exec("set role kal_app");
    }
  });
}
const $ = [0, 1, 3, 7, 14, 30],
  A = {
    new: "كلمة جديدة",
    learning: "قيد التعلم",
    review: "تحتاج مراجعة",
    mastered: "متقنة مؤقتًا",
    retained: "ثبت حفظها",
  };
function E(e) {
  return e <= 5 ? 0.7 : e <= 7 ? 0.85 : e <= 9 ? 1 : 1.15;
}
const __det =
  "a|an|the|this|that|these|those|my|your|his|her|its|our|their|some|any|many|few|one|two|three|four|five|every|each|no";
function __okExample(t, term) {
  const a = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    f = `(?:${a}|${a}(?:s|es|ed|ing|d))`;
  return (
    new RegExp(`\\b(?:${__det})\\s+${f}\\b`, "i").test(t) ||
    new RegExp(`^["\u201c']?\\s*${f}\\b`, "i").test(t)
  );
}
async function __repairWords(r) {
  try {
    const rows = (
      await r.query(
        "select id, term, lang, part_of_speech, example_sentence, translation from words",
      )
    ).rows;
    for (const w of rows) {
      const sets = [],
        vals = [];
      if (
        w.lang === "en" &&
        w.example_sentence &&
        !__okExample(w.example_sentence, w.term)
      ) {
        const noun = !w.part_of_speech || w.part_of_speech === "اسم",
          plural = /[^aeiou]s$/i.test(w.term) || /\s/.test(w.term);
        if (noun && !plural && w.translation) {
          sets.push("example_sentence = $1", "example_translation = $2");
          vals.push(
            `This is ${/^[aeiou]/i.test(w.term) ? "an" : "a"} ${w.term}.`,
            `دي ${w.translation}.`,
          );
        } else
          sets.push("example_sentence = null", "example_translation = null");
      }
      if (
        w.part_of_speech &&
        /proper/i.test(w.part_of_speech) &&
        w.term === w.term.toLowerCase()
      )
        sets.push(`part_of_speech = 'اسم'`);
      if (sets.length) {
        vals.push(w.id);
        await r.query(
          `update words set ${sets.join(", ")} where id = $${vals.length}`,
          vals,
        );
      }
    }
  } catch (e) {
    console.warn("word repair skipped", e?.message ?? e);
  }
}
function M(e, n, a, s = 8, mode = "choice") {
  const t = { ...e },
    l = t.correct + t.wrong + 1;
  if (
    ((t.avg_ms = Math.round(
      (t.avg_ms * (l - 1) + Math.max(300, Math.min(a, 3e4))) / l,
    )),
    n)
  ) {
    const recall = mode === "recall",
      rr = Number(t.recall_reps ?? 0) + (recall ? 1 : 0);
    ((t.correct += 1),
      (t.streak += 1),
      (t.reps += recall ? 2 : 1),
      (t.recall_reps = rr));
    const c = a < 3500;
    t.ease = Math.min(
      3,
      t.ease + (recall ? (c ? 0.16 : 0.07) : c ? 0.05 : 0.02),
    );
    let k = Math.min(t.reps, $.length - 1);
    (recall || (k = Math.min(k, 2)), rr < 1 && (k = Math.min(k, 4)));
    const j = $[k] * (t.ease / 2.5) * E(s);
    ((t.interval_days = Math.max(1, Math.round(j))),
      t.reps >= 5 && t.interval_days >= 14 && t.streak >= 3 && rr >= 2
        ? (t.stage = "retained")
        : t.reps >= 3 && t.interval_days >= 7 && rr >= 1
          ? (t.stage = "mastered")
          : t.reps >= 1
            ? (t.stage = "learning")
            : (t.stage = "new"));
  } else
    ((t.wrong += 1),
      (t.lapses += 1),
      (t.streak = 0),
      (t.reps = Math.max(0, t.reps - 1)),
      (t.ease = Math.max(1.3, t.ease - 0.2)),
      (t.interval_days = 0),
      (t.stage = "review"));
  const o = n
    ? new Date(Date.now() + t.interval_days * 864e5)
    : new Date(Date.now() + 10 * 6e4);
  return { ...t, dueAt: o, intervalDays: t.interval_days };
}
function C(e) {
  const a = (typeof e == "string" ? new Date(e) : e).getTime() - Date.now(),
    s = Math.round(a / 864e5);
  return a <= 0
    ? "مستحقة الآن"
    : a < 36e5
      ? `بعد ${Math.max(1, Math.round(a / 6e4))} دقيقة`
      : s <= 1
        ? "بعد ساعة أو يوم"
        : s < 30
          ? `بعد ${s} يوم`
          : `بعد ${Math.round(s / 30)} شهر`;
}
const L = [
  { name: "الحيوانات", emoji: "🐾" },
  { name: "الطعام", emoji: "🍎" },
  { name: "الألوان", emoji: "🎨" },
  { name: "المدرسة", emoji: "🎒" },
  { name: "المنزل", emoji: "🏠" },
  { name: "الأفعال", emoji: "🏃" },
  { name: "كلمات يومية", emoji: "💬" },
];
async function I(e) {
  const a = (
    await i(
      `insert into child_profiles (owner_id, display_name, age, native_lang, target_lang, level, daily_words, font_scale, avatar)
     values (app_owner(), $1,$2,$3,$4,$5,$6,$7,$8) returning *`,
      [
        e.display_name,
        e.age,
        e.native_lang,
        e.target_lang,
        e.level,
        e.daily_words,
        e.font_scale ?? 1,
        e.avatar ?? "star",
      ],
    )
  )[0];
  for (const s of L)
    await i(
      "insert into word_lists (child_id, name, emoji) values ($1,$2,$3)",
      [a.id, s.name, s.emoji],
    );
  return (
    await i(
      "insert into parent_settings (owner_id) values (app_owner()) on conflict do nothing",
    ),
    a
  );
}
const O = () => i("select * from child_profiles order by created_at");
async function T(e, n) {
  const a = [
      "display_name",
      "age",
      "native_lang",
      "target_lang",
      "level",
      "daily_words",
      "font_scale",
      "avatar",
    ],
    s = [],
    t = [];
  (Object.entries(n).forEach(([l, o]) => {
    a.includes(l) && o !== void 0 && (t.push(o), s.push(`${l} = $${t.length}`));
  }),
    s.length &&
      (t.push(e),
      await i(
        `update child_profiles set ${s.join(", ")} where id = $${t.length}`,
        t,
      )));
}
const W = () =>
  i(
    "select id, name, emoji, is_custom from word_lists order by is_custom, name",
  );
async function G(e, n = "📚") {
  return (
    await i(
      "insert into word_lists (child_id, name, emoji, is_custom) values (app_child(), $1, $2, true) returning id, name, emoji, is_custom",
      [e, n],
    )
  )[0];
}
const Y = (e) => i("delete from word_lists where id = $1", [e]);
async function B(e, n, a) {
  const s = [];
  for (const t of n) {
    const o = (
      await i(
        `insert into words (child_id, list_id, term, lang, translation, alt_meanings, meaning_simple,
        example_sentence, example_translation, image_url, image_credit, audio_url, part_of_speech, syllables, letters)
       values ($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10,$11,$12,$13,$14::jsonb,$15::jsonb)
       on conflict (child_id, term, lang) do update set translation = excluded.translation,
         alt_meanings = excluded.alt_meanings, meaning_simple = coalesce(excluded.meaning_simple, words.meaning_simple),
         image_url = coalesce(excluded.image_url, words.image_url), audio_url = coalesce(excluded.audio_url, words.audio_url),
         example_sentence = coalesce(excluded.example_sentence, words.example_sentence),
         example_translation = coalesce(excluded.example_translation, words.example_translation)
       returning *`,
        [
          e,
          a,
          t.term,
          t.lang,
          t.translation,
          JSON.stringify(t.alternatives ?? []),
          t.meaning_simple || null,
          t.example_sentence || null,
          t.example_translation || null,
          t.image_url,
          t.image_credit,
          t.audio_url,
          t.part_of_speech || null,
          JSON.stringify(t.syllables ?? []),
          JSON.stringify(t.letters ?? []),
        ],
      )
    )[0];
    (await i(
      "insert into word_learning_progress (word_id, child_id) values ($1,$2) on conflict (word_id) do nothing",
      [o.id, e],
    ),
      await i(
        `insert into review_schedule (word_id, child_id, due_at, step, kind)
       select $1,$2, now(), 0, 'learn' where not exists (select 1 from review_schedule where word_id = $1 and done_at is null)`,
        [o.id, e],
      ),
      s.push(o));
  }
  return s;
}
const g = `
  select w.*, p.stage, p.correct, p.wrong, p.streak, p.interval_days, p.ease, p.reps, p.lapses, p.avg_ms, p.recall_reps, p.last_seen,
         (select min(due_at) from review_schedule r where r.word_id = w.id and r.done_at is null) as due_at
  from words w join word_learning_progress p on p.word_id = w.id`,
  U = (e = {}) => {
    const n = [],
      a = [];
    return (
      e.listId && (a.push(e.listId), n.push(`w.list_id = $${a.length}`)),
      e.stage && (a.push(e.stage), n.push(`p.stage = $${a.length}`)),
      a.push(e.limit ?? 500),
      i(
        `${g} ${n.length ? "where " + n.join(" and ") : ""} order by w.created_at desc limit $${a.length}`,
        a,
      )
    );
  },
  J = async (e) => (await i(`${g} where w.id = $1`, [e]))[0] ?? null,
  K = (e) => i("delete from words where id = $1", [e]);
async function F(e, n) {
  const a = [],
    s = [];
  (n.translation !== void 0 &&
    (s.push(n.translation), a.push(`translation = $${s.length}`)),
    n.term !== void 0 && (s.push(n.term), a.push(`term = $${s.length}`)),
    n.list_id !== void 0 &&
      (s.push(n.list_id), a.push(`list_id = $${s.length}`)),
    a.length &&
      (s.push(e),
      await i(`update words set ${a.join(", ")} where id = $${s.length}`, s)));
}
async function H(e, n) {
  await i(
    `update words set meaning_simple = $2, example_sentence = $3, example_translation = $4,
       image_url = $5, image_credit = $6, alt_meanings = $7::jsonb, audio_url = coalesce($8, audio_url), translation = coalesce($9, translation)
     where id = $1`,
    [
      e,
      n.meaning_simple ?? null,
      n.example_sentence ?? null,
      n.example_translation ?? null,
      n.image_url ?? null,
      n.image_credit ?? null,
      JSON.stringify(n.alt_meanings ?? []),
      n.audio_url ?? null,
      n.translation ?? null,
    ],
  );
}
async function Q(e = 20) {
  return i(
    `${g} where exists (
        select 1 from review_schedule r where r.word_id = w.id and r.done_at is null and r.due_at <= now())
     order by (select min(due_at) from review_schedule r where r.word_id = w.id and r.done_at is null) asc limit $1`,
    [e],
  );
}
async function V(e, n, a, s, o = "choice") {
  const t = {
      ease: Number(e.ease ?? 2.5),
      interval_days: Number(e.interval_days ?? 0),
      reps: Number(e.reps ?? 0),
      lapses: Number(e.lapses ?? 0),
      streak: Number(e.streak ?? 0),
      stage: e.stage ?? "new",
      correct: Number(e.correct ?? 0),
      wrong: Number(e.wrong ?? 0),
      avg_ms: Number(e.avg_ms ?? 0),
      recall_reps: Number(e.recall_reps ?? 0),
    },
    l = M(t, n, a, s, o);
  return (
    await i(
      `update word_learning_progress set stage=$2, correct=$3, wrong=$4, streak=$5, ease=$6,
       interval_days=$7, reps=$8, lapses=$9, avg_ms=$10, recall_reps=$11, last_seen=now(), updated_at=now() where word_id=$1`,
      [
        e.id,
        l.stage,
        l.correct,
        l.wrong,
        l.streak,
        l.ease,
        l.interval_days,
        l.reps,
        l.lapses,
        l.avg_ms,
        l.recall_reps,
      ],
    ),
    await i(
      "update review_schedule set done_at = now(), result = $2 where word_id = $1 and done_at is null",
      [e.id, n ? "correct" : "wrong"],
    ),
    await i(
      "insert into review_schedule (word_id, child_id, due_at, step, kind) values ($1,$2,$3,$4,$5)",
      [
        e.id,
        e.child_id,
        l.dueAt.toISOString(),
        l.reps,
        n ? "review" : "relearn",
      ],
    ),
    l
  );
}
async function X(e, n) {
  (await i(
    "update word_learning_progress set stage = case when stage = 'new' then 'learning' else stage end, last_seen = now() where word_id = $1",
    [e],
  ),
    await i(
      `insert into review_schedule (word_id, child_id, due_at, step, kind)
     select $1, $2, now() + interval '1 day', 1, 'review'
     where not exists (select 1 from review_schedule where word_id = $1 and done_at is null)`,
      [e, n],
    ));
}
async function Z() {
  const n = (
      await i(`
    select
      (select count(*) from words)::int as words,
      (select count(*) from word_learning_progress where stage = 'mastered')::int as mastered,
      (select count(*) from word_learning_progress where stage = 'retained')::int as retained,
      (select count(*) from word_learning_progress where stage = 'learning')::int as learning,
      (select count(*) from word_learning_progress where stage = 'review')::int as review,
      (select count(*) from review_schedule where done_at is null and due_at <= now())::int as due_today,
      (select count(*) from songs)::int as songs,
      (select count(*) from games)::int as games,
      coalesce((select sum(correct) from word_learning_progress),0)::int as correct,
      coalesce((select sum(wrong) from word_learning_progress),0)::int as wrong,
      coalesce((select sum(seconds) from learning_sessions),0)::int as seconds,
      (select count(distinct date_trunc('day', started_at)) from learning_sessions)::int as days
  `)
    )[0],
    a = await N(),
    s = n.correct * 10 + n.mastered * 25 + n.songs * 40 + n.games * 15 + a * 20;
  return {
    words: n.words,
    mastered: n.mastered,
    retained: n.retained,
    learning: n.learning,
    review: n.review,
    dueToday: n.due_today,
    songs: n.songs,
    games: n.games,
    streakDays: a,
    correct: n.correct,
    wrong: n.wrong,
    minutes: Math.round(n.seconds / 60),
    points: s,
  };
}
async function N() {
  const e = await i(
    "select distinct to_char(date_trunc('day', started_at), 'YYYY-MM-DD') as d from learning_sessions order by d desc limit 60",
  );
  if (!e.length) return 0;
  const n = e.map((t) => t.d),
    a = new Date();
  a.setHours(0, 0, 0, 0);
  let s = 0;
  for (let t = 0; t < 60; t++) {
    const o = new Date(a.getTime() - t * 864e5).toISOString().slice(0, 10);
    if (n.includes(o)) s++;
    else {
      if (t === 0) continue;
      break;
    }
  }
  return s;
}
async function ee(e) {
  return (
    await i(
      `insert into songs (child_id, title, word_ids, style, voice, tempo, lyrics, duration_s)
     values (app_child(), $1,$2::uuid[],$3,$4,$5,$6::jsonb,$7) returning id`,
      [
        e.title,
        e.wordIds,
        e.style,
        e.voice,
        e.tempo,
        JSON.stringify(e.lyrics),
        e.durationS,
      ],
    )
  )[0].id;
}
const ne = () =>
    i(
      "select id, title, word_ids, style, voice, tempo, lyrics, duration_s, created_at from songs order by created_at desc",
    ),
  te = (e) => i("delete from songs where id = $1", [e]);
async function ae(e, n, a, s, t) {
  await i(
    "insert into games (child_id, game_key, word_ids, score, total, duration_ms) values (app_child(), $1,$2::uuid[],$3,$4,$5)",
    [e, n, a, s, t],
  );
}
const se = () =>
  i(
    "select game_key, score, total, duration_ms, played_at from games order by played_at desc limit 50",
  );
async function ie(e) {
  const n = (await i("select app_child() as c"))[0]?.c;
  if (n)
    for (const a of e)
      try {
        await i(
          "insert into achievements (child_id, badge_key, title) values ($3, $1, $2) on conflict (child_id, badge_key) do nothing",
          [a.key, a.title, n],
        );
      } catch (s) {
        console.warn("badge not saved:", a.key, s);
      }
}
const le = () =>
  i(
    "select badge_key, title, earned_at from achievements order by earned_at desc",
  );
async function re(e) {
  return (
    await i(
      "insert into learning_sessions (child_id, kind) values (app_child(), $1) returning id",
      [e],
    )
  )[0].id;
}
async function oe(e, n) {
  await i(
    "update learning_sessions set ended_at = now(), seconds = $2, words_seen = $3, correct = $4, wrong = $5 where id = $1",
    [e, n.seconds, n.wordsSeen, n.correct, n.wrong],
  );
}
const de = async () => {
    const e = await i(
      "select coalesce(sum(seconds),0)::int as s from learning_sessions where started_at >= date_trunc('day', now())",
    );
    return Math.round((e[0]?.s ?? 0) / 60);
  },
  ce = async () =>
    (await i("select * from parent_settings limit 1"))[0] ?? {
      daily_limit_min: 20,
      allow_recording: !1,
      theme: "light",
      pin_hash: null,
    };
async function ue(e) {
  const n = [],
    a = [];
  (Object.entries(e).forEach(([s, t]) => {
    t !== void 0 && (a.push(t), n.push(`${s} = $${a.length}`));
  }),
    n.length &&
      (await i(
        `update parent_settings set ${n.join(", ")}, updated_at = now()`,
        a,
      )));
}
const _e = () =>
    i(`
  select w.term, w.translation, w.lang, p.stage, p.correct, p.wrong, p.reps, p.lapses,
         round(p.ease::numeric, 2) as ease, p.interval_days,
         (select min(due_at) from review_schedule r where r.word_id = w.id and r.done_at is null) as next_due
  from words w join word_learning_progress p on p.word_id = w.id
  order by p.wrong desc, w.term`),
  we = () =>
    i(`
  select to_char(date_trunc('day', started_at), 'YYYY-MM-DD') as day, sum(seconds)::int as seconds,
         sum(words_seen)::int as words_seen, sum(correct)::int as correct, sum(wrong)::int as wrong
  from learning_sessions group by 1 order by 1 desc limit 30`),
  x = new TextEncoder();
function b(e) {
  return btoa(String.fromCharCode(...new Uint8Array(e)));
}
async function h(e, n) {
  const a = await crypto.subtle.importKey("raw", x.encode(e), "PBKDF2", !1, [
      "deriveBits",
    ]),
    s = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt: x.encode(n), iterations: 12e4, hash: "SHA-256" },
      a,
      256,
    );
  return b(s);
}
function v() {
  const e = new Uint8Array(16);
  return (crypto.getRandomValues(e), b(e.buffer));
}
async function pe(e, n) {
  const a = e.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a))
    throw new Error("اكتب بريد إلكتروني صحيح");
  if (n.length < 8) throw new Error("كلمة السر لازم تكون 8 حروف على الأقل");
  if ((await d("select id from users where email = $1", [a])).length)
    throw new Error("البريد ده مسجل قبل كده، جرّب تسجيل الدخول");
  const t = v(),
    l = await h(n, t),
    c = (
      await d(
        "insert into users (email, password_hash, salt, consent_at) values ($1,$2,$3, now()) returning id, email",
        [a, l, t],
      )
    )[0].id;
  return (
    await d(
      "insert into parent_settings (owner_id) values ($1) on conflict do nothing",
      [c],
    ),
    await m(c, null),
    { ownerId: c, email: a, childId: null, childName: null }
  );
}
async function he(e, n) {
  const a = e.trim().toLowerCase(),
    s = await d(
      "select id, email, password_hash, salt from users where email = $1",
      [a],
    );
  if (!s.length) throw new Error("مفيش حساب بالبريد ده");
  const t = s[0];
  if ((await h(n, t.salt)) !== t.password_hash)
    throw new Error("كلمة السر غلط");
  const o = await d(
      "select id, display_name from child_profiles where owner_id = $1 order by created_at limit 1",
      [t.id],
    ),
    c = o.length ? o[0].id : null;
  return (
    await m(t.id, c),
    {
      ownerId: t.id,
      email: t.email,
      childId: c,
      childName: o.length ? o[0].display_name : null,
    }
  );
}
async function me(e, n) {
  const a = e.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a))
    throw new Error("جوجل مارجعش بريد صحيح");
  const s = await d(
    "select id, email from users where google_sub = $1 or email = $2 limit 1",
    [n, a],
  );
  let t;
  s.length
    ? ((t = s[0].id),
      await d(
        "update users set google_sub = $1 where id = $2 and google_sub is null",
        [n, t],
      ))
    : ((t = (
        await d(
          "insert into users (email, password_hash, salt, google_sub, consent_at) values ($1, '', '', $2, now()) returning id",
          [a, n],
        )
      )[0].id),
      await d(
        "insert into parent_settings (owner_id) values ($1) on conflict do nothing",
        [t],
      ));
  const l = await d(
      "select id, display_name from child_profiles where owner_id = $1 order by created_at limit 1",
      [t],
    ),
    o = l.length ? l[0].id : null;
  return (
    await m(t, o),
    {
      ownerId: t,
      email: a,
      childId: o,
      childName: l.length ? l[0].display_name : null,
    }
  );
}
async function ge() {
  await z();
}
async function fe(e) {
  if (!/^\d{4}$/.test(e)) throw new Error("الرقم السري 4 أرقام");
  const n = v(),
    a = await h(e, n);
  await i(
    "update parent_settings set pin_hash = $1, pin_salt = $2, updated_at = now()",
    [a, n],
  );
}
async function ye(e) {
  const n = await i("select pin_hash, pin_salt from parent_settings limit 1");
  return !n.length || !n[0].pin_hash
    ? !0
    : (await h(e, n[0].pin_salt)) === n[0].pin_hash;
}
async function $e() {
  const e = await i("select pin_hash from parent_settings limit 1");
  return !!(e.length && e[0].pin_hash);
}
export {
  oe as A,
  V as B,
  X as C,
  ne as D,
  te as E,
  ee as F,
  ae as G,
  $e as H,
  _e as I,
  we as J,
  se as K,
  ue as L,
  T as M,
  Y as N,
  R as O,
  fe as P,
  ye as Q,
  P as R,
  A as S,
  Z as a,
  O as b,
  me as c,
  ge as d,
  pe as e,
  he as f,
  ce as g,
  le as h,
  _ as i,
  Q as j,
  ie as k,
  U as l,
  de as m,
  I as n,
  W as o,
  y as p,
  i as q,
  G as r,
  m as s,
  B as t,
  H as u,
  C as v,
  K as w,
  F as x,
  J as y,
  re as z,
};
