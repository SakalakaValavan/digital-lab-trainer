// The trainer's page rests for a while. Saved work stays on the device.
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('page-')) await caches.delete(k);
  await self.clients.claim(); const open = await self.clients.matchAll({ type: 'window' }); await self.registration.unregister();
  await Promise.all(open.map(c => c.navigate(c.url).catch(() => {})));
})()));
