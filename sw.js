// ES3 Studio の Service Worker。scripts/sw.ts が書き出す（手で直さない）
const CACHE = "es3studio-b14748904ef06943"
const FILES = ["./","./THIRD_PARTY_LICENSES.txt","./assets/BitmapFont-9cqzrViy.js","./assets/BitmapFont-DfVvFZnQ.js","./assets/CanvasPool-C9vCEBh6.js","./assets/CanvasPool-DDZDBzJL.js","./assets/CanvasRenderer-CKY8-gwZ.js","./assets/CanvasRenderer-Db933UfV.js","./assets/Filter-Cb4EFrP1.js","./assets/Filter-wOqB0vg2.js","./assets/Preview-BvhAmeo9.js","./assets/RenderTargetSystem-DQ2Yl_56.js","./assets/RenderTargetSystem-DQUD8E5d.js","./assets/SignalsmithStretch-DPj8PNb0.js","./assets/WebGLRenderer-C_chKV_0.js","./assets/WebGLRenderer-Dt5RlWSK.js","./assets/WebGPURenderer-7pT6lrxB.js","./assets/WebGPURenderer-Dy2FYCU4.js","./assets/browserAll--0Mi1fbQ.js","./assets/browserAll--5uYr2U1.js","./assets/canvasUtils-CeD5o7Oe.js","./assets/canvasUtils-DTu-TxGH.js","./assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2","./assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2","./assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2","./assets/geist-latin-wght-normal-BgDaEnEv.woff2","./assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2","./assets/getTexelRangeRects-CrkDEqV6.js","./assets/getTexelRangeRects-CvUFQjlt.js","./assets/index-B-XLwEiq.css","./assets/index-D5dGU8uX.js","./assets/init-5o8l7ej8.js","./assets/init-B4OqjSY-.js","./assets/type1-DeifLmr4.wav","./assets/type2-Dm2LG2Xc.wav","./assets/type3-BlFpD4JO.wav","./assets/type5-B_9D0eTr.wav","./assets/type6-5qgVnO7P.wav","./assets/webworkerAll-BaKTAEN7.js","./assets/webworkerAll-DnCuRpAV.js","./assets/worker-B-k4BCtz.js","./assets/worker-DDh-pIU5.js","./assets/worker-Da_MHz8W.js","./assets/worker-nCFW962r.js","./docs/en/flow.html","./docs/en/index.html","./docs/en/meta.html","./docs/en/open-save.html","./docs/en/properties.html","./docs/en/quickstart.html","./docs/en/timeline.html","./docs/images/en/code.png","./docs/images/en/edit3d.png","./docs/images/en/empty.png","./docs/images/en/flow.png","./docs/images/en/help-menu.png","./docs/images/en/inspector-airslide.png","./docs/images/en/inspector-trace.png","./docs/images/en/log.png","./docs/images/en/meta-timing.png","./docs/images/en/new-chart.png","./docs/images/en/overview.png","./docs/images/en/preview.png","./docs/images/en/quick-edit.png","./docs/images/en/record.png","./docs/images/en/save-menu.png","./docs/images/en/timeline-bar.png","./docs/images/en/timeline-draw.png","./docs/images/en/timeline.png","./docs/images/ja/code.png","./docs/images/ja/edit3d.png","./docs/images/ja/empty.png","./docs/images/ja/flow.png","./docs/images/ja/help-menu.png","./docs/images/ja/inspector-airslide.png","./docs/images/ja/inspector-trace.png","./docs/images/ja/log.png","./docs/images/ja/meta-timing.png","./docs/images/ja/new-chart.png","./docs/images/ja/overview.png","./docs/images/ja/preview.png","./docs/images/ja/quick-edit.png","./docs/images/ja/record.png","./docs/images/ja/save-menu.png","./docs/images/ja/timeline-bar.png","./docs/images/ja/timeline-draw.png","./docs/images/ja/timeline.png","./docs/images/zh/code.png","./docs/images/zh/edit3d.png","./docs/images/zh/empty.png","./docs/images/zh/flow.png","./docs/images/zh/help-menu.png","./docs/images/zh/inspector-airslide.png","./docs/images/zh/inspector-trace.png","./docs/images/zh/log.png","./docs/images/zh/meta-timing.png","./docs/images/zh/new-chart.png","./docs/images/zh/overview.png","./docs/images/zh/preview.png","./docs/images/zh/quick-edit.png","./docs/images/zh/record.png","./docs/images/zh/save-menu.png","./docs/images/zh/timeline-bar.png","./docs/images/zh/timeline-draw.png","./docs/images/zh/timeline.png","./docs/index.html","./docs/ja/flow.html","./docs/ja/index.html","./docs/ja/meta.html","./docs/ja/open-save.html","./docs/ja/properties.html","./docs/ja/quickstart.html","./docs/ja/timeline.html","./docs/zh/flow.html","./docs/zh/index.html","./docs/zh/meta.html","./docs/zh/open-save.html","./docs/zh/properties.html","./docs/zh/quickstart.html","./docs/zh/timeline.html","./favicon.svg","./icons.svg","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./index.html","./manifest.webmanifest","./skin/flick-arrow-1.png","./skin/flick-arrow-2.png","./skin/flick-arrow-3.png","./skin/flick-arrow-4.png","./skin/flick-arrow-5.png","./skin/flick-arrow-6.png","./skin/fx-light-0.png","./skin/fx-light-1.png","./skin/fx-light-10.png","./skin/fx-light-11.png","./skin/fx-light-12.png","./skin/fx-light-13.png","./skin/fx-light-14.png","./skin/fx-light-15.png","./skin/fx-light-2.png","./skin/fx-light-3.png","./skin/fx-light-4.png","./skin/fx-light-5.png","./skin/fx-light-6.png","./skin/fx-light-7.png","./skin/fx-light-8.png","./skin/fx-light-9.png","./skin/fx-noise.png","./skin/fx-scanline.png","./skin/fx-sil-tap.png","./skin/fx-sil-track-bar.png","./skin/fx-sil-track-judge.png","./skin/fx-sil-wipe.png","./skin/fx-vignette.png","./skin/legacy-script.lua","./skin/manifest.json","./skin/mono-flick-arrow-1.png","./skin/mono-flick-arrow-2.png","./skin/mono-flick-arrow-3.png","./skin/mono-flick-arrow-4.png","./skin/mono-flick-arrow-5.png","./skin/mono-flick-arrow-6.png","./skin/mono-note-tap-op1.png","./skin/mono-note-tap-op2.png","./skin/mono-note-tap-op3.png","./skin/mono-note-tap.png","./skin/mono-note-wipe.png","./skin/mono-track-bar.png","./skin/mono-track-judge.png","./skin/slide-legacy-beatbar.png","./skin/slide-legacy-note-long.png","./skin/slide-legacy-note-tap-op1.png","./skin/slide-legacy-note-tap-op2.png","./skin/slide-legacy-note-tap-op3.png","./skin/slide-legacy-note-tap.png","./skin/slide-legacy-note-wipe.png","./skin/slide-legacy-track-bar.png","./skin/slide-legacy-track-judge.png","./skin/trace-dot.png","./skin/white.png"]

self.addEventListener('install', (e) => {
  // 古い HTTP のキャッシュを使わずに取りに行く
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))),
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith('es3studio-') && k !== CACHE).map((k) => caches.delete(k)),
        ),
      ),
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  e.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      const url = new URL(req.url)
      url.search = ''
      url.hash = ''
      // フォルダ（docs/ja/ など）は index.html
      const hit =
        (await cache.match(url.href)) ??
        (url.pathname.endsWith('/') ? await cache.match(new URL('index.html', url).href) : undefined)
      return hit ?? fetch(req)
    })(),
  )
})
