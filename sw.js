// Nothing is cached: this page only forwards to the app. The worker exists so the browser offers "Install app".
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
