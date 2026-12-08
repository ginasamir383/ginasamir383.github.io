# Kalimaty AI - build notes (Dec 9, 2026)

Why this file exists: the Kalimaty source tree is NOT in this repository. The
repo only carries the built site under /kalimaty. The three files below are the
ones that changed to make the live build work, so they are recorded here
verbatim. If the working tree is lost, these are the files to restore first.

## What changed and why

The publishing route we have accepts one file at a time up to 262,145 bytes, so
the build had to fit that limit per file.

1. vite.config.ts - the rule that split /src/pages/ into its own chunk and the
   rule that split react into its own chunk were both removed. React now rides
   in the vendor chunk (141,783 bytes) and the page code in the entry
   (121,217 bytes). React had to merge because the react chunk file was served
   404 for module requests on GitHub Pages, so the statically-imported entry
   never mounted and the page stayed blank.
2. PGlite (the in-browser Postgres engine, ~407 KB) is no longer bundled. It
   ships as three plain-text parts, assets/pglite-client-1..3.txt, and
   src/db/pglite-loader.ts fetches, joins and imports them at startup.
3. scripts/pack-pglite.mjs regenerates those three parts from
   vendor/pglite-client.raw.js (the engine as Vite builds it). It rewrites
   import.meta.url to the site's own absolute base so the engine still finds
   postgres.wasm / postgres.data when imported from a blob URL, and renames the
   single export to PGlite.

## Live file set (all 200)

index.html, assets/index-C1mOyXRB.js, assets/vendor-gxHn_UGl.js,
assets/db-BHL1dmcD.js, assets/services-C-kWTVIs.js, assets/index-ZfxHZFea.css,
assets/pglite-client-1..3.txt, assets/postgres-CyuUVpXN.wasm,
assets/postgres-CkP7QCDB.data.

---

## File: vite.config.ts

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('pglite')) return 'pglite';
            return 'vendor';
          }
          return undefined;
        },
      },
    },
  },
  base: './',
  plugins: [react()],
  optimizeDeps: { exclude: ['@electric-sql/pglite'] },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (id.includes('pglite')) return 'pglite';
            return 'vendor';
          }
          if (id.includes('/src/services/')) return 'services';
          if (id.includes('/src/db/')) return 'db';
          return undefined;
        },
      },
    },
  },
  server: { host: '127.0.0.1', port: 5173 },
});
```

---

## File: src/db/pglite-loader.ts

```ts
/**
 * Loads the Postgres engine (PGlite) the app runs on.
 *
 * Why it is loaded this way: the publishing route we have accepts one file at a
 * time, up to about 256 KB, and the engine is ~407 KB of JavaScript. So it is
 * stored on the site as three plain-text parts, and joined back together here,
 * in the browser, before it is imported. Same library, same version, nothing
 * fetched from anywhere except this site.
 *
 * To regenerate the parts: run `node scripts/pack-pglite.mjs`, which reads
 * vendor/pglite-client.raw.js (the engine as Vite builds it) and writes
 * public/assets/pglite-client-1..3.txt.
 */
export type PGliteCtor = new (dataDir?: string) => any;

let cached: Promise<PGliteCtor> | null = null;

const PARTS = ['pglite-client-1.txt', 'pglite-client-2.txt', 'pglite-client-3.txt'];

export function loadPGlite(): Promise<PGliteCtor> {
  if (cached) return cached;
  cached = (async () => {
    const base = `${import.meta.env.BASE_URL}assets/`;
    const texts = await Promise.all(
      PARTS.map(async (name) => {
        const res = await fetch(base + name);
        if (!res.ok) throw new Error(`Could not load ${name} (${res.status})`);
        // GitHub adds one newline at the end of a file it stores. Drop it so the
        // three parts join back into exactly the code that was split.
        return (await res.text()).replace(/\r?\n$/, '');
      }),
    );
    const url = URL.createObjectURL(new Blob([texts.join('')], { type: 'text/javascript' }));
    const mod = await import(/* @vite-ignore */ url);
    URL.revokeObjectURL(url);
    const Ctor = mod.PGlite ?? mod.U ?? mod.default;
    if (typeof Ctor !== 'function') throw new Error('PGlite module did not export a class');
    return Ctor as PGliteCtor;
  })();
  return cached;
}
```

---

## File: scripts/pack-pglite.mjs

```js
// Regenerates the three text parts of the Postgres engine that the app loads
// at runtime (see src/db/pglite-loader.ts).
//
// Input:  vendor/pglite-client.raw.js — the engine exactly as Vite emits it
//         (a copy of the built chunk for @electric-sql/pglite, minified ESM).
// Output: public/assets/pglite-client-1.txt .. -3.txt
//
// Two changes are made to the copy before it is split:
//  1. `import.meta.url` is replaced with the site's own absolute base path, so
//     the engine still finds postgres.wasm / postgres.data when it is imported
//     from a blob: URL (a blob URL cannot be used to resolve relative paths).
//  2. The single export is renamed to `PGlite` so the loader does not depend on
//     the minifier's chosen name.
import { readFileSync, writeFileSync } from 'node:fs';

const RAW = 'vendor/pglite-client.raw.js';
const OUT = 'public/assets';
const BASE = '(location.origin+"/kalimaty/assets/pglite-client.js")';

let code = readFileSync(RAW, 'utf8');
const before = code.split('import.meta.url').length - 1;
code = code.split('import.meta.url').join(BASE);
code = code.replace(/export\{(\w+) as U\};/, 'export{$1 as PGlite};');
if (!/export\{\w+ as PGlite\};/.test(code)) {
  throw new Error('could not rename the export; inspect ' + RAW);
}

// Split on a character that is not a newline on either side: the site adds one
// newline to the end of every stored file, and the loader drops it again, so a
// boundary that sat on a newline would lose a real character.
const n = code.length;
function pick(target) {
  for (let d = 0; d < 3000; d++) {
    for (const i of [target + d, target - d]) {
      if (i > 0 && i < n && code[i - 1] !== '\n' && code[i] !== '\n') return i;
    }
  }
  throw new Error('no safe split point');
}
const cuts = [0, pick(Math.floor(n / 3)), pick(Math.floor((2 * n) / 3)), n];
for (let i = 0; i < 3; i++) {
  const part = code.slice(cuts[i], cuts[i + 1]);
  writeFileSync(`${OUT}/pglite-client-${i + 1}.txt`, part, 'utf8');
  console.log(`part ${i + 1}: ${Buffer.byteLength(part, 'utf8')} bytes`);
}
console.log(`replaced import.meta.url x${before}, total ${Buffer.byteLength(code, 'utf8')} bytes`);
```
