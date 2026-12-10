// Service worker for PSC Revision. Generated at build time by vite.config.ts (pscServiceWorker):
// CORE = files needed to open the app, ALL = every file of this build, VERSION = build id (filled in at build time).
const VERSION = "214f128fcf";
const CORE = ["./","assets/index-Db4gdVyj.css","assets/index-BKC3CmVn.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","icons/apple-touch-icon.png","icons/favicon-32.png"];
const ALL = new Set(["assets/index-BKC3CmVn.js","assets/003-2026-M-deaYwzZu.js","assets/005-2025-M-EQsGLpIr.js","assets/005-2026-M-D2jHhjUT.js","assets/011-2025-M-DtHI0Efl.js","assets/011-2026-M-CoP7_yO_.js","assets/012-2026-M-CuO9uooo.js","assets/017-2025-M-IYF2HeAz.js","assets/025-2025-M-BE6kmdRU.js","assets/032-2025-M-CZ85bTDO.js","assets/038-2026-M-BVVeAWI_.js","assets/043-2026-M-DlE9NWJy.js","assets/044-2026-M-TOYGWbWw.js","assets/046-2026-M-DD3hFBzt.js","assets/048-2026-CiVWgH97.js","assets/049-2026-M-DKl1nKZL.js","assets/050-2025-BfwJhVkx.js","assets/051-2026-M-CMUG-Nf-.js","assets/053-2025-M-sGFHAYyL.js","assets/054-2025-M-Cb-udfDy.js","assets/054-2026-M-DmEnvQCQ.js","assets/056-2025-M-BavbPCX_.js","assets/056-2026-M-DuAS29jj.js","assets/057-2025-M-dLZ3rbl5.js","assets/058-2026-M-zPdAI3yj.js","assets/062-2026-M-DD1X2PcC.js","assets/063-2026-M-Bq_lPKLz.js","assets/064-2025-M-Chau02UO.js","assets/065-2025-M-A7KrcRG9.js","assets/066-2026-M-Dp9uvukO.js","assets/069-2026-M-BEQa4phR.js","assets/070-2025-M-xvcHKtfC.js","assets/072-2025-M-6TkRHzn9.js","assets/072-2026-M-D67tph_w.js","assets/073-2026-M-9jUmeWFd.js","assets/079-2025-M-DmjXGz1Y.js","assets/080-2026-M-CR86g9Eo.js","assets/082-2026-M-CVKs4_L1.js","assets/083-2025-M-BJd4FJFp.js","assets/084-2025-M-BGrOwlTo.js","assets/085-2025-M-DT45clwQ.js","assets/085-2026-M-DFxm3JI_.js","assets/086-2025-M-_YEQlEH1.js","assets/088-2025-M-BL9EssPX.js","assets/088-2026-M-ZnP1nzud.js","assets/089-2025-M-Dg_xP9Ey.js","assets/091-2026-M-BbiKiZvv.js","assets/092-2025-M-BwM2m5i4.js","assets/092-2026-M-B8ubTSNs.js","assets/093-2026-M-D0saFhpI.js","assets/094-2024-M-Cn-o64BP.js","assets/094-2026-M-BHuw3WI8.js","assets/095-2026-M-D23D6YAe.js","assets/096-2026-M-B-I58UOf.js","assets/097-2024-M-MiLnczDr.js","assets/097-2025-M-CV3ZwdUN.js","assets/098-2026-M-D7xUI-S4.js","assets/099-2026-M-DMLkuoXv.js","assets/101-2026-M-B6E9tGTk.js","assets/102-2025-M-B5EFDBJO.js","assets/102-2026-M-UqFDFISa.js","assets/107-2025-M-BSPX9Gsr.js","assets/109-2024-M-BfrJPxj5.js","assets/109-2025-M-fNSBWojP.js","assets/114-2025-Doic2tHu.js","assets/115-2025-M-q8y7DDtn.js","assets/117-2021-M-Coya1I4b.js","assets/117-2024-M-DGk6rbns.js","assets/117-2025-M-BAPudkJg.js","assets/119-2025-M-B4ff_7TD.js","assets/120-2025-M-yPS8kTIn.js","assets/122-2024-M-D64guHep.js","assets/122-2025-M-Bpy4_Ya5.js","assets/123-2025-M-DVoFBN2N.js","assets/125-2025-M-Bb8yCmHo.js","assets/128-2024-M-ETZVohBR.js","assets/128-2025-M-BQ9sAK22.js","assets/132-2025-M-CcXdr4vD.js","assets/133-2024-M-Crsdw64C.js","assets/135-2024-M-BueLkbI_.js","assets/135-2025-M-DYNI4CbP.js","assets/140-2024-M-GNBngilA.js","assets/145-2025-M-CAkojEnB.js","assets/149-2025-M-Ctgdm_0B.js","assets/161-2025-M-ChoB_Ad8.js","assets/167-2025-M-BkiZE-9J.js","assets/172-2025-M-B15pzTZ-.js","assets/173-2025-M-DZiws2o-.js","assets/174-2025-M-BvLLrrk5.js","assets/176-2025-M-BB9FUSpK.js","assets/index-Db4gdVyj.css","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","icons/apple-touch-icon.png","icons/favicon-32.png"]);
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
