// ทำให้รุ่นเว็บเปิดได้โดยไม่มีเน็ต  รหัสรุ่นใน NAME ถูกแทนด้วยรหัสของเนื้อหาตอน build ทุกครั้งที่โปรแกรมเปลี่ยน รหัสจึงเปลี่ยน
const PRE = 'tracker-physics:' + new URL(self.registration.scope).pathname + ':', NAME = PRE + '25757c105db3', FILES = ["./","manifest.webmanifest","icon-192.png","icon-512.png","icon-mask.png","apple-touch-icon.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
// ลบเฉพาะรุ่นเก่าของโปรแกรมนี้ เว็บอื่นในโดเมนเดียวกันไม่ถูกแตะ
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PRE) && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'go') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  const home = e.request.mode === 'navigate' && /\/(index\.html)?$/.test(u.pathname);
  e.respondWith(caches.open(NAME).then(c => c.match(home ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
