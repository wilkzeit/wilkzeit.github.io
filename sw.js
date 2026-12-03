self.addEventListener('install', event => {
 event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
 event.waitUntil(self.clients.claim());
});
self.addEventListener('push', event => {
 event.waitUntil(self.registration.showNotification('Wilkzeit', {
  body: 'Es gibt Neuigkeiten in deinem Familienbereich.',
  icon: './wilkzeit-192.png',
  tag: 'wilkzeit-news'
 }));
});
self.addEventListener('notificationclick', event => {
 event.notification.close();
 event.waitUntil((async () => {
  const home = new URL('./', self.registration.scope).href;
  const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  const existing = windows.find(client => client.url === home);
  if (existing) return existing.focus();
  return self.clients.openWindow(home);
 })());
});
