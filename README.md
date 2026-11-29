# Preset links

The web side of shared Opsis presets, live at https://opsisapp.github.io
(the `opsisapp/opsisapp.github.io` repository, GitHub Pages). This folder is
its source: copy its contents to that repository's root to update the site.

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
