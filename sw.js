// PhysiKa – hors ligne + mise à jour automatique du contenu.
const APP = 'physika-app-v18';          // fichiers de l'application (réseau d'abord)
const DOCS = 'physika-docs';             // PDF (conservés d'une version à l'autre)
const FILES = ['lib/pdf.min.js','lib/pdf.worker.min.js','./','index.html','style.css','data.js','qcm.js','extras.js','app.js','manifest.json','icons/logo.svg','icons/icon-192.png','icons/icon-512.png'];
const isPdf = u => u.pathname.toLowerCase().endsWith('.pdf');

self.addEventListener('install', e => { e.waitUntil(caches.open(APP).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== APP && k !== DOCS).map(k => caches.delete(k))))); self.clients.claim(); });

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (isPdf(u)) {                         // PDF : le cache d'abord (mis à jour par la synchronisation)
    e.respondWith(caches.open(DOCS).then(async c => {
      const hit = await c.match(u.href);
      if (hit) return hit;
      const n = await fetch(r.headers.has('range') ? u.href : r);
      if (n.status === 200) c.put(u.href, n.clone());
      return n;
    }));
    return;
  }
  e.respondWith(fetch(r, {cache: 'no-cache'}).then(n => { if (n.status === 200) { const copy = n.clone(); caches.open(APP).then(c => c.put(r, copy)); } return n; })
    .catch(() => caches.match(r, {ignoreSearch: true})));
});

async function say(m) { (await self.clients.matchAll()).forEach(c => c.postMessage(m)); }
let syncing = false;
async function sync() {
  if (syncing) return; syncing = true;
  try {
    const v = await (await fetch('version.json', {cache: 'no-store'})).json();
    const c = await caches.open(DOCS);
    const old = await c.match('__hashes'); const known = old ? await old.json() : {};
    const todo = [];
    for (const [p, h] of Object.entries(v.files)) if (known[p] !== h || !(await c.match(new URL(p, location.href).href))) todo.push([p, h]);
    for (const k of Object.keys(known)) if (!v.files[k]) { await c.delete(new URL(k, location.href).href); delete known[k]; }
    if (!todo.length) { await say({type: 'sync', state: 'ok', total: 0}); return; }
    let done = 0; const total = todo.length; await say({type: 'sync', state: 'run', done, total});
    const next = async () => {
      while (todo.length) {
        const [p, h] = todo.shift(); const url = new URL(p, location.href).href;
        try { const n = await fetch(url, {cache: 'reload'}); if (n.status === 200) { await c.put(url, n); known[p] = h; } } catch (_) {}
        done++; await say({type: 'sync', state: 'run', done, total});
      }
    };
    await Promise.all([next(), next(), next()]);
    await c.put('__hashes', new Response(JSON.stringify(known)));
    await say({type: 'sync', state: Object.keys(v.files).every(p => known[p] === v.files[p]) ? 'done' : 'partial', total});
  } catch (_) { /* hors ligne : on garde le contenu déjà enregistré */ }
  finally { syncing = false; }
}
self.addEventListener('message', e => { if (e.data && e.data.type === 'sync') e.waitUntil(sync()); });
