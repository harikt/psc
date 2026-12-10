// Service worker for PSC Revision. Generated at build time by vite.config.ts (pscServiceWorker):
// CORE = files needed to open the app, ALL = every file of this build, VERSION = build id (filled in at build time).
const VERSION = "60ec36380d";
const CORE = ["./","assets/index-BM4LiRfV.css","assets/index-44OPREag.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","icons/apple-touch-icon.png","icons/favicon-32.png"];
const ALL = new Set(["assets/index-44OPREag.js","assets/003-2026-M-Dj1mduOB.js","assets/005-2025-M-EQsGLpIr.js","assets/005-2026-M-D9VRVfDf.js","assets/011-2025-M-DtHI0Efl.js","assets/011-2026-M-CbyxXVZm.js","assets/012-2026-M-CuO9uooo.js","assets/017-2025-M-IYF2HeAz.js","assets/025-2025-M-BE6kmdRU.js","assets/032-2025-M-Dhkj0IzH.js","assets/038-2026-M-BtC5Mbjn.js","assets/043-2026-M-rOGNHHyU.js","assets/044-2026-M-uLiUKRi7.js","assets/046-2026-M-DD3hFBzt.js","assets/048-2026-BBP3SjAV.js","assets/049-2026-M-2imkd-zO.js","assets/050-2025-CpLQhRCu.js","assets/051-2026-M-CMUG-Nf-.js","assets/053-2025-M-BhkiaNlR.js","assets/054-2025-M-FQ3V-NO5.js","assets/054-2026-M-DB6-DwKC.js","assets/056-2025-M-BDw4F69-.js","assets/056-2026-M-DuAS29jj.js","assets/057-2025-M-B8Ji9ssA.js","assets/058-2026-M-BWNiqOF8.js","assets/062-2026-M-DD1X2PcC.js","assets/063-2026-M-DUHL6PqR.js","assets/064-2025-M-Chau02UO.js","assets/065-2025-M-BGnOg6CN.js","assets/066-2026-M-Dp9uvukO.js","assets/069-2026-M-CtIwUa2D.js","assets/070-2025-M-xvcHKtfC.js","assets/072-2025-M-BrSHDoUn.js","assets/072-2026-M-D67tph_w.js","assets/073-2026-M-9jUmeWFd.js","assets/079-2025-M-CXDV3yWn.js","assets/080-2026-M-CR86g9Eo.js","assets/082-2026-M-C7tKTa7k.js","assets/083-2025-M-B5HsKD1n.js","assets/084-2025-M-DCpqMKTX.js","assets/085-2025-M-DT45clwQ.js","assets/085-2026-M-1HXpxGGl.js","assets/086-2025-M-_YEQlEH1.js","assets/088-2025-M-Dy3a3m33.js","assets/088-2026-M-BZsWK4SL.js","assets/089-2025-M-Dg_xP9Ey.js","assets/091-2026-M-fr19CTE_.js","assets/092-2025-M-BwM2m5i4.js","assets/092-2026-M-CapBLRi6.js","assets/093-2026-M-DVJk0xuo.js","assets/094-2024-M-CpvZA7pr.js","assets/094-2026-M-C4nanFLg.js","assets/095-2026-M-B5GAWQS_.js","assets/096-2026-M-DM7kjaSg.js","assets/097-2024-M-Cw3YbwYk.js","assets/097-2025-M-kGidISUk.js","assets/098-2026-M-CLZbxh1_.js","assets/099-2026-M-DMLkuoXv.js","assets/101-2026-M-B6E9tGTk.js","assets/102-2025-M-f8qWzjUp.js","assets/102-2026-M-WaavFO55.js","assets/107-2025-M-BSPX9Gsr.js","assets/109-2024-M-BP7iTkr5.js","assets/109-2025-M-B5AVP1LT.js","assets/114-2025-Doic2tHu.js","assets/115-2025-M-CmMrkjiA.js","assets/117-2021-M-Dg5_E8Dn.js","assets/117-2024-M-DGk6rbns.js","assets/117-2025-M-BAPudkJg.js","assets/119-2025-M-BHxdTham.js","assets/120-2025-M-yPS8kTIn.js","assets/122-2024-M-Ca6gbORD.js","assets/122-2025-M-B-egTcGW.js","assets/123-2025-M-DVoFBN2N.js","assets/125-2025-M-BwB9rRDM.js","assets/128-2024-M-Bh2xZNVL.js","assets/128-2025-M-DhADpLYU.js","assets/132-2025-M-C-0ncbja.js","assets/133-2024-M-CZsgU9VX.js","assets/135-2024-M-DmUDsAKg.js","assets/135-2025-M-DYNI4CbP.js","assets/140-2024-M-Dib-qGj6.js","assets/145-2025-M-CAkojEnB.js","assets/149-2025-M-DlhnTx91.js","assets/161-2025-M-ChoB_Ad8.js","assets/167-2025-M-Byu9xz0m.js","assets/172-2025-M-BXZ5M3Mk.js","assets/173-2025-M-CSpUCxsM.js","assets/174-2025-M-BvLLrrk5.js","assets/176-2025-M-C9FVfkOR.js","assets/index-BM4LiRfV.css","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","icons/apple-touch-icon.png","icons/favicon-32.png"]);
const CORE_CACHE = "psc-core-" + VERSION;
const DATA_CACHE = "psc-data"; // papers opened so far; kept across versions, pruned to this build's files

const scope = new URL(self.registration.scope);
const abs = (p) => new URL(p, scope).href;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CORE_CACHE).then((c) => c.addAll(CORE.map(abs))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.startsWith("psc-core-") && k !== CORE_CACHE) await caches.delete(k);
      const data = await caches.open(DATA_CACHE);
      const keep = new Set([...ALL].map(abs));
      for (const req of await data.keys()) if (!keep.has(req.url)) await data.delete(req);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return; // ads etc. go straight to the network

  // Pages: network first so a new deploy shows up, cached copy when offline.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) caches.open(CORE_CACHE).then((c) => c.put(abs("./"), res.clone()));
          return res;
        })
        .catch(() => caches.match(abs("./")).then((r) => r || caches.match(abs("index.html")))),
    );
    return;
  }

  // Build files have content hashes in their names, so a cached copy is always right.
  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && ALL.has(url.pathname.slice(scope.pathname.length))) {
            const copy = res.clone();
            caches.open(DATA_CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
