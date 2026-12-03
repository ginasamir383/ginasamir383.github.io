// Wajha service worker: cache static assets only. Never caches authenticated API or user data.
const CACHE = 'wajha-static-v1'
const STATIC_ASSETS = ['/wajha/', '/wajha/offline.html', '/wajha/icon.svg', '/wajha/manifest.webmanifest']

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(STATIC_ASSETS)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  // never intercept API calls (Supabase, weather, routing) - network only
  if (!url.origin.includes('github.io')) return
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('/wajha/offline.html')))
    return
  }
  // static assets: cache-first
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok && (url.pathname.startsWith('/wajha/assets/') || STATIC_ASSETS.includes(url.pathname))) {
        const clone = res.clone()
        caches.open(CACHE).then((c) => c.put(e.request, clone))
      }
      return res
    })),
  )
})
