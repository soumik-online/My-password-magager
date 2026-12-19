// Online-only PWA. Do not cache vaults, credentials, API responses or pages.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
// No fetch handler: all requests use the browser's normal network path.
