'use strict';
// Vault build a09e35d6a41f

let cryptoKey = null;
let currentKeyHex = null;
let manifest = null;
let shardBuffers = Object.create(null);
let shardPromises = Object.create(null);
let unlockPromise = null;
let lockEpoch = 0;
let explicitLockActive = false;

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
  let resp;
  try {
    resp = await fetch('/proposal/v/' + filename, { cache: 'no-store' });
  } catch (_) {
    const err = new Error('Network error fetching ' + filename);
    err.code = 'NETWORK';
    throw err;
  }
  if (!resp.ok) {
    const err = new Error('HTTP ' + resp.status + ' fetching ' + filename);
    err.code = 'NETWORK';
    throw err;
  }
  const raw = await resp.arrayBuffer();
  if (raw.byteLength < 29) {
    const err = new Error('Invalid shard ' + filename);
    err.code = 'INTEGRITY';
    throw err;
  }
  const iv = new Uint8Array(raw, 0, 12);
  const ct = new Uint8Array(raw, 12);
  const gz = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
  return gunzip(gz);
}

function lockVault(isExplicit) {
  lockEpoch += 1;
  if (isExplicit) explicitLockActive = true;
  cryptoKey = null;
  currentKeyHex = null;
  manifest = null;
  shardBuffers = Object.create(null);
  shardPromises = Object.create(null);
  unlockPromise = null;
}

async function broadcastLockToClients() {
  const epochSnap = lockEpoch;
  try {
    if (typeof BroadcastChannel === 'function') {
      const bc = new BroadcastChannel('pv_vault');
      bc.postMessage({ type: 'PV_LOCKED', epoch: epochSnap });
      bc.close();
    }
  } catch (_) {}
  try {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) {
      try {
        const p = new URL(c.url).pathname;
        if (p === '/proposal' || p.startsWith('/proposal/')) {
          c.postMessage({ type: 'PV_LOCKED', epoch: epochSnap });
        }
      } catch (_) {}
    }
  } catch (_) {}
}

async function applyKeyHex(hex, fromExplicitSetKey) {
  const norm = typeof hex === 'string' ? hex.toLowerCase() : '';
  const keyBytes = hexToBytes(norm);
  if (!keyBytes) return false;
  if (!fromExplicitSetKey && explicitLockActive) return false;
  if (cryptoKey && currentKeyHex === norm && manifest && shardBuffers[1]) {
    explicitLockActive = false;
    return true;
  }
  if (unlockPromise) {
    return unlockPromise;
  }
  const epochSnap = lockEpoch;
  unlockPromise = (async () => {
    try {
      const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'AES-GCM' }, false, ['decrypt']);
      const [buf0, buf1] = await Promise.all([
        fetchAndDecryptShard(key, '00.bin'),
        fetchAndDecryptShard(key, '01.bin'),
      ]);
      if (epochSnap !== lockEpoch) return false;
      const parsed = JSON.parse(new TextDecoder().decode(buf0));
      cryptoKey = key;
      currentKeyHex = norm;
      manifest = parsed;
      shardBuffers = Object.create(null);
      shardBuffers[1] = buf1;
      shardPromises = Object.create(null);
      explicitLockActive = false;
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
    const epochSnap = lockEpoch;
    const fname = '0' + s + '.bin';
    const pending = fetchAndDecryptShard(keySnap, fname).then((buf) => {
      if (epochSnap === lockEpoch && cryptoKey === keySnap) {
        shardBuffers[s] = buf;
      }
      return buf;
    }).finally(() => {
      if (shardPromises[s] === pending) delete shardPromises[s];
    });
    shardPromises[s] = pending;
  }
  return shardPromises[s];
}

async function tryRehydrateFromClients() {
  if (explicitLockActive) return false;
  const epochSnap = lockEpoch;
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
    }, 2500);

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

  if (!candidateHex || epochSnap !== lockEpoch || explicitLockActive) return false;
  return applyKeyHex(candidateHex, false);
}

async function serveGatePage() {
  const resp = await fetch('/proposal/index.html?__gate=1', { cache: 'no-store' });
  const body = await resp.arrayBuffer();
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
    },
  });
}

function isAssetRel(rel) {
  return rel.startsWith('downloads/') || /\.(pdf|tex|md|json|tsv|txt|zip)$/i.test(rel);
}

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data.type !== 'string') return;

  if (data.type === 'SET_KEY') {
    event.waitUntil(
      (async () => {
        explicitLockActive = false;
        const ok = await applyKeyHex(data.key, true);
        event.ports[0]?.postMessage({ ok });
      })()
    );
    return;
  }

  if (data.type === 'LOCK') {
    event.waitUntil(
      (async () => {
        lockVault(true);
        await broadcastLockToClients();
        event.ports[0]?.postMessage({ ok: true });
      })()
    );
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

      let rel;
      try {
        rel = decodeURIComponent(url.pathname.slice('/proposal/'.length));
      } catch (_) {
        return new Response('Bad Request', {
          status: 400,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
          },
        });
      }
      if (!rel || rel.endsWith('/')) rel += 'index.html';
      const assetReq = isAssetRel(rel);

      if (!cryptoKey || !manifest) {
        const restored = await tryRehydrateFromClients();
        if (!restored || !cryptoKey || !manifest) {
          if (assetReq && event.request.mode !== 'navigate') {
            return new Response('Vault session locked. Authenticate at /proposal/ first.', {
              status: 401,
              headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Cache-Control': 'no-store',
                'X-Content-Type-Options': 'nosniff',
                'X-Robots-Tag': 'noindex, nofollow, noarchive',
                'X-PV-Vault': 'locked',
              },
            });
          }
          if (assetReq && event.request.mode === 'navigate') {
            const nextParam = encodeURIComponent(url.pathname + url.search);
            return Response.redirect(new URL('/proposal/?next=' + nextParam, url.origin).href, 302);
          }
          return serveGatePage();
        }
      }

      const resolvedRel = manifest[rel] ? rel : (manifest[rel + '.html'] ? rel + '.html' : null);
      if (!resolvedRel) {
        return new Response('Not Found: ' + rel, {
          status: 404,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
            'X-Robots-Tag': 'noindex, nofollow, noarchive',
            'X-PV-Vault': 'notfound',
          },
        });
      }

      const entry = manifest[resolvedRel];
      try {
        const buf = await ensureShard(entry.s);
        const slice = buf.slice(entry.o, entry.o + entry.l);
        const hdrs = {
          'Content-Type': entry.m,
          'Content-Length': String(entry.l),
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
          'X-Robots-Tag': 'noindex, nofollow, noarchive',
          'X-PV-Vault': '1',
        };
        if (resolvedRel.startsWith('downloads/') || assetReq || url.searchParams.get('dl') === '1') {
          const safeName = (resolvedRel.split('/').pop() || 'download').replace(/[^A-Za-z0-9._-]/g, '_');
          const isPdfPreview =
            entry.m === 'application/pdf' &&
            url.searchParams.get('preview') === '1' &&
            url.searchParams.get('dl') !== '1';
          hdrs['Content-Disposition'] = (isPdfPreview ? 'inline' : 'attachment') + '; filename="' + safeName + '"';
        }
        return new Response(event.request.method === 'HEAD' ? null : slice, {
          status: 200,
          headers: hdrs,
        });
      } catch (err) {
        if (err?.name === 'OperationError') {
          lockVault(false);
          if (assetReq) {
            return new Response('Vault authentication expired.', {
              status: 401,
              headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Cache-Control': 'no-store',
                'X-Content-Type-Options': 'nosniff',
                'X-PV-Vault': 'locked',
              },
            });
          }
          return serveGatePage();
        }
        return new Response('Temporary vault shard retrieval error.', {
          status: 503,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
            'X-PV-Vault': 'network',
          },
        });
      }
    })()
  );
});
