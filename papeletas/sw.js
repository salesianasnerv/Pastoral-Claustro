// Generador de papeletas · service worker (funciona sin conexión). Sube la versión en cada cambio.
const V = 'papeletas-v1';
const ARCHIVOS = ['./', './index.html', './manifest.json', './jspdf.umd.min.js', './logo.png', './logo_redmadre.png',
  './FiraSans-Regular.ttf', './FiraSans-Italic.ttf', './FiraSans-SemiBold.ttf', './FiraSans-Bold.ttf', './FiraSans-ExtraBold.ttf',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('papeletas-') && k !== V).map(k => caches.delete(k)))).then(() => clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(m => m || caches.match('./index.html'))));
});
