// Saves STEMsphere on the device so it opens without internet.
// Online, the page always comes from the network, so a push to main shows up on the next visit.
// Fonts come from the saved copy. After changing a font file or this list, raise the number in CACHE.
const CACHE = 'stemsphere-1';
const FILES = [
    './',
    'manifest.json',
    'icons/icon-192.png',
    'icons/icon-512.png',
    'icons/apple-touch-icon.png',
    'fonts/atkinson-hyperlegible-next-latin-ext.woff2',
    'fonts/atkinson-hyperlegible-next-latin.woff2',
    'fonts/figtree-zero.woff2',
    'fonts/gabarito-latin-ext.woff2',
    'fonts/gabarito-latin.woff2',
    'fonts/jetbrains-mono-greek.woff2',
    'fonts/jetbrains-mono-latin-ext.woff2',
    'fonts/jetbrains-mono-latin.woff2'
];
const HOME = new URL('./', self.location).href;
const SAVED = new Set(FILES.map(file => new URL(file, self.location).href));
const SLOW_NETWORK_MS = 3000;

self.addEventListener('install', event => {
    // no-cache: check with the server instead of trusting an older copy in the browser's cache
    const requests = FILES.map(file => new Request(file, { cache: 'no-cache' }));
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(requests)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const names = await caches.keys();
        await Promise.all(names.filter(name => name.startsWith('stemsphere-') && name !== CACHE).map(name => caches.delete(name)));
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    const address = (url.origin + url.pathname).replace(/\/index\.html$/, '/');
    if (address === HOME) openPage(event);
    else if (SAVED.has(address)) event.respondWith(openFile(event.request, address));
});

// Newest page if the network answers in time, otherwise the saved one
function openPage(event) {
    const network = fetch(event.request).then(async response => {
        // A redirect can be a Wi-Fi sign-in page, so it must not replace the saved page
        if (response.ok && !response.redirected) {
            const cache = await caches.open(CACHE);
            await cache.put(HOME, response.clone()).catch(() => {}); // storage full: still show the page
        }
        return response;
    });
    event.waitUntil(network.catch(() => {}));

    event.respondWith((async () => {
        const saved = await caches.match(HOME, { cacheName: CACHE });
        if (!saved) return network;
        const slow = new Promise(resolve => setTimeout(resolve, SLOW_NETWORK_MS, saved));
        // Server errors also get the saved page. Redirects pass through so people can sign in to the Wi-Fi
        const newest = network.then(response => response.status >= 400 ? saved : response, () => saved);
        return Promise.race([newest, slow]);
    })());
}

async function openFile(request, address) {
    return await caches.match(address, { cacheName: CACHE }) || fetch(request);
}
