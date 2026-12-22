// Network first: visitors always get the latest version, the cache is only used offline.
const CACHE_NAME = 'opencv-cache-v2';
const PRECACHE = [
    './',
    'css/styles.css',
    'css/themes.css',
    'js/config.js',
    'js/themes.js',
    'js/translations.js',
    'js/render.js',
    'js/main.js',
    'fontawesome-free-web/css/all.min.css',
    'fontawesome-free-web/webfonts/fa-solid-900.woff2',
    'fontawesome-free-web/webfonts/fa-brands-400.woff2'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(PRECACHE))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(names => Promise.all(names.filter(name => name.startsWith('opencv-cache-') && name !== CACHE_NAME).map(name => caches.delete(name))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const { request } = event;
    if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

    event.respondWith(
        fetch(request)
            .then(response => {
                if (response.ok) {
                    const copy = response.clone();
                    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(request, copy)));
                }
                return response;
            })
            .catch(async () => await caches.match(request) || Response.error())
    );
});
