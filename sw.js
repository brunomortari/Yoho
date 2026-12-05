// Service worker do YoHo!: guarda o app no aparelho para abrir rápido e funcionar sem internet.
// Ao publicar uma versão nova, mude VERSION: o app oferece "Atualizar" na próxima abertura.
const VERSION = 'yoho-v15-2026-12-05';
const APP = `${VERSION}-app`;
const SHELL = [
  './',
  'index.html',
  'app.js',
  'transcriber.js',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-192.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'fonts/baloo-2-latin-983902.woff2',
  'fonts/baloo-2-latin-ext-b5a7e4.woff2',
  'fonts/fonts.css',
  'fonts/nunito-sans-latin-2032cc.woff2',
  'fonts/nunito-sans-latin-ext-3aaf2d.woff2',
  'fonts/pirata-one-latin-1175bf.woff2',
  'fonts/pirata-one-latin-ext-7f2b8f.woff2',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(APP).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key !== APP) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin !== self.location.origin) return;

  // páginas: o app é uma página só (rotas com #), então serve o index guardado
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match('index.html', { cacheName: APP }).then((hit) => hit || fetch(req)),
    );
    return;
  }

  // arquivos do app: primeiro o guardado, senão a rede (e guarda)
  event.respondWith(
    caches.match(req, { cacheName: APP, ignoreSearch: true }).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) caches.open(APP).then((c) => c.put(req, res.clone()));
          return res;
        }),
    ),
  );
});
