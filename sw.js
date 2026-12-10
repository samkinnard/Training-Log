/* ============================================================
   Service worker: offline support + "Update ready" banner.
   IMPORTANT: when you change APP_VERSION in app.js, set the same
   number here (test.html checks that they match). Changing this
   line is also what makes phones notice that an update exists.
   ============================================================ */
const CACHE_VERSION = 'wta-v2.7.1';   // must match APP_VERSION in app.js
const CACHE = CACHE_VERSION;

/* Files the app needs to open offline (paths relative to this file) */
const CORE = ['./', 'index.html', 'app.js', 'plan.js', 'manual.js'];
const EXTRA = ['manifest.json', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];
const NETWORK_TIMEOUT_MS = 3000;      // weak gym signal: fall back to the saved copy after 3 s

const url = p => new URL(p, self.registration.scope).href;

/* Install: save fresh copies of the app files. Do NOT activate yet;
   the page shows "Update ready" and activates on the user's tap. */
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE.map(p => new Request(url(p), { cache: 'reload' })));
    await Promise.all(EXTRA.map(p =>
      cache.add(new Request(url(p), { cache: 'reload' })).catch(() => {})  // optional files
    ));
  })());
});

/* The page's Reload button sends this message */
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

/* Activate: delete caches from older versions, then take control */
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('wta-v') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* Network first (so you always get your latest code when online),
   saved copy when offline or the network is too slow. */
async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  const key = request.mode === 'navigate' ? url('./') : request;
  const fromNet = fetch(request).then(res => {
    if (res && res.ok && res.type === 'basic') cache.put(key, res.clone());
    return res;
  });
  const timeout = new Promise(resolve => setTimeout(resolve, NETWORK_TIMEOUT_MS));
  try {
    const res = await Promise.race([fromNet, timeout]);
    if (res) return res;
  } catch (e) { /* offline: fall through to cache */ }
  const cached = await cache.match(key, { ignoreSearch: true })
    || (request.mode === 'navigate' && await cache.match(url('index.html')));
  if (cached) return cached;
  return fromNet;  // nothing saved yet: wait for the network after all
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;          // leave other sites alone
  if (u.pathname.endsWith('/test.html') || u.pathname.endsWith('/sw.js')) return;
  event.respondWith(networkFirst(req));
});
