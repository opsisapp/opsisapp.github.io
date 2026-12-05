# opsisapp.github.io

The Opsis website and the web side of shared Opsis presets, live at https://opsisapp.github.io
(the `opsisapp/opsisapp.github.io` repository, GitHub Pages). This folder is
its source: copy its contents to that repository's root to update the site.

- `index.html` is the landing page: one page, no frameworks, no analytics or
  cookies. Its pictures and clips in `assets/` come from the store gallery
  (`store-screenshots/v3`: `raw/` screens, `looks/coast/` renders, the
  instant-print clip) and the promo film (`tools/promo-film`), downscaled.

- `https://opsisapp.github.io/p/#<preset>` is the link a preset is shared as.
  With Opsis installed, iOS opens it straight in the app (Universal Links,
  `applinks:opsisapp.github.io` in `NightVisionCamera.entitlements`).
- Without Opsis, `p/index.html` opens: it shows the preset's name and sends
  the iPhone to Opsis on the App Store.
- `.well-known/apple-app-site-association` names the app
  (`UG9KWA6KLC.com.salmanabdullayev.NightVisionCamera`) and the `/p/*` path.
  It must stay at the site root, served without a redirect.
- `.nojekyll` keeps GitHub Pages from dropping the `.well-known` folder.

The preset travels in the link's fragment (`#…`), which browsers never send
to the server. The app also reads `opsis://preset?d=<preset>`.
