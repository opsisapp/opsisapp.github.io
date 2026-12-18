# opsisapp.github.io

The Opsis website and the web side of shared Opsis presets, live at https://opsisapp.github.io
(the `opsisapp/opsisapp.github.io` repository, GitHub Pages). This folder is
its source: copy its contents to that repository's root to update the site.

- `index.html` is the landing page: one page, no frameworks, no analytics or
  cookies. `assets/site.css` and `assets/site.js` drive it: reveals and
  scroll-linked scenes that run only while the page scrolls; with
  `prefers-reduced-motion` the page stands still and nothing is pinned. Its pictures are the app's own art, downscaled
  to WebP: `assets/crystals` and `assets/props` from `store-screenshots/v5/art`,
  `assets/screens` from `store-screenshots/v5/raw`. `assets/og.jpg` is the link
  preview.
- `support/` is the support page (the App Store Support URL can point at
  https://opsisapp.github.io/support/). The address is on the page as text with
  a copy button, because a bare `mailto:` link does nothing on a computer with
  no mail app set up.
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
