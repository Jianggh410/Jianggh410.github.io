// Retire the old blog's root service worker. Do not touch other project caches.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await caches.delete('main-precache-then-runtime');
  await self.registration.unregister();
  const tabs = await self.clients.matchAll({type: 'window'});
  await Promise.allSettled(tabs.filter(tab => {
    const url = new URL(tab.url);
    return url.origin === self.location.origin && ['/', '/index.html'].includes(url.pathname);
  }).map(tab => tab.navigate(tab.url)));
})()));
