# opsisapp.github.io

The web side of Opsis preset links.

- `/.well-known/apple-app-site-association` lets iOS open `https://opsisapp.github.io/p/…`
  links straight in Opsis when it is installed.
- `/p/` is what opens otherwise: it shows the preset's name and sends the
  iPhone to Opsis on the App Store.

The preset itself travels in the link's fragment (`#…`), which browsers never
send to the server.
