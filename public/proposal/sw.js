'use strict';

let cryptoKey = null;
let currentKeyHex = null;
let manifest = null;
let shardBuffers = Object.create(null);
let shardPromises = Object.create(null);
let unlockPromise = null;

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

function hexToBytes(hex) {
  if (typeof hex !== 'string' || !/^[0-9a-f]{64}$/i.test(hex)) return null;
  const out = new Uint8Array(32);
  for (let i = 0; i < 32; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

async function gunzip(buf) {
  const ds = new DecompressionStream('gzip');
  return new Response(new Blob([buf]).stream().pipeThrough(ds)).arrayBuffer();
}

async function fetchAndDecryptShard(key, filename) {
  const resp = await fetch('/proposal/v/' + filename, { cache: 'no-store' });
  if (!resp.ok) throw new Error('Failed to fetch ' + filename);
  const raw = await resp.arrayBuffer();
  if (raw.byteLength < 29) throw new Error('Invalid shard ' + filename);
  const iv = new Uint8Array(raw, 0, 12);
  const ct = new Uint8Array(raw, 12);
  const gz = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
  return gunzip(gz);
}

function lockVault() {
  cryptoKey = null;
  currentKeyHex = null;
  manifest = null;
  shardBuffers = Object.create(null);
  shardPromises = Object.create(null);
  unlockPromise = null;
}

async function applyKeyHex(hex) {
  const norm = typeof hex === 'string' ? hex.toLowerCase() : '';
  const keyBytes = hexToBytes(norm);
  if (!keyBytes) return false;
  if (cryptoKey && currentKeyHex === norm && manifest && shardBuffers[1]) {
    return true;
  }
  if (unlockPromise) {
    return unlockPromise;
  }
  unlockPromise = (async () => {
    try {
      const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'AES-GCM' }, false, ['decrypt']);
      const [buf0, buf1] = await Promise.all([
        fetchAndDecryptShard(key, '00.bin'),
        fetchAndDecryptShard(key, '01.bin'),
      ]);
      const parsed = JSON.parse(new TextDecoder().decode(buf0));
      cryptoKey = key;
      currentKeyHex = norm;
      manifest = parsed;
      shardBuffers = Object.create(null);
      shardBuffers[1] = buf1;
      shardPromises = Object.create(null);
      return true;
    } catch (_) {
      return false;
    } finally {
      unlockPromise = null;
    }
  })();
  return unlockPromise;
}

async function ensureShard(s) {
  if (shardBuffers[s]) return shardBuffers[s];
  if (!shardPromises[s]) {
    const keySnap = cryptoKey;
    const fname = '0' + s + '.bin';
    shardPromises[s] = fetchAndDecryptShard(keySnap, fname).then(
      (buf) => {
        if (cryptoKey === keySnap) shardBuffers[s] = buf;
        delete shardPromises[s];
        return buf;
      },
      (err) => {
        delete shardPromises[s];
        throw err;
      }
    );
  }
  return shardPromises[s];
}

async function tryRehydrateFromClients() {
  const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  const scoped = all.filter((c) => {
    try {
      const p = new URL(c.url).pathname;
      return p === '/proposal' || p.startsWith('/proposal/');
    } catch (_) {
      return false;
    }
  });
  if (scoped.length === 0) return false;

  const candidateHex = await new Promise((resolve) => {
    let remaining = scoped.length;
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve(null);
      }
    }, 400);

    for (const client of scoped) {
      const ch = new MessageChannel();
      ch.port1.onmessage = (ev) => {
        if (settled) return;
        const k = ev.data?.key;
        if (typeof k === 'string' && /^[0-9a-f]{64}$/i.test(k)) {
          settled = true;
          clearTimeout(timer);
          resolve(k);
          return;
        }
        remaining -= 1;
        if (remaining <= 0) {
          settled = true;
          clearTimeout(timer);
          resolve(null);
        }
      };
      try {
        client.postMessage({ type: 'NEED_KEY' }, [ch.port2]);
      } catch (_) {
        remaining -= 1;
        if (remaining <= 0 && !settled) {
          settled = true;
          clearTimeout(timer);
          resolve(null);
        }
      }
    }
  });

  if (!candidateHex) return false;
  return applyKeyHex(candidateHex);
}

async function serveGatePage() {
  const resp = await fetch('/proposal/index.html?__gate=1', { cache: 'no-store' });
  const body = await resp.arrayBuffer();
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
    },
  });
}

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data.type !== 'string') return;

  if (data.type === 'SET_KEY') {
    event.waitUntil(
      (async () => {
        const ok = await applyKeyHex(data.key);
        event.ports[0]?.postMessage({ ok });
      })()
    );
    return;
  }

  if (data.type === 'LOCK') {
    lockVault();
    event.ports[0]?.postMessage({ ok: true });
    return;
  }
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname !== '/proposal' && !url.pathname.startsWith('/proposal/')) return;

  if (
    url.pathname === '/proposal/sw.js' ||
    url.pathname.startsWith('/proposal/v/') ||
    (url.pathname === '/proposal/index.html' && url.searchParams.get('__gate') === '1')
  ) {
    return;
  }

  if (event.request.method !== 'GET' && event.request.method !== 'HEAD') {
    event.respondWith(new Response('Method Not Allowed', { status: 405 }));
    return;
  }

  event.respondWith(
    (async () => {
      if (url.pathname === '/proposal') {
        return Response.redirect(new URL('/proposal/' + url.search, url.origin).href, 302);
      }

      if (!cryptoKey || !manifest) {
        const restored = await tryRehydrateFromClients();
        if (!restored || !cryptoKey || !manifest) {
          return serveGatePage();
        }
      }

      let rel;
      try {
        rel = decodeURIComponent(url.pathname.slice('/proposal/'.length));
      } catch (_) {
        return new Response('Bad Request', { status: 400 });
      }
      if (!rel || rel.endsWith('/')) rel += 'index.html';

      const entry = manifest[rel] || manifest[rel + '.html'];
      if (!entry) {
        return new Response('Not Found', {
          status: 404,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Robots-Tag': 'noindex, nofollow, noarchive',
          },
        });
      }

      try {
        const buf = await ensureShard(entry.s);
        const slice = buf.slice(entry.o, entry.o + entry.l);
        return new Response(event.request.method === 'HEAD' ? null : slice, {
          status: 200,
          headers: {
            'Content-Type': entry.m,
            'Content-Length': String(entry.l),
            'Cache-Control': 'no-store',
            'X-Robots-Tag': 'noindex, nofollow, noarchive',
          },
        });
      } catch (_) {
        lockVault();
        return serveGatePage();
      }
    })()
  );
});
