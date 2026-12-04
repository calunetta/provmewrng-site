# provmewrng-site

The public website of **Prove Me Wrong**, a slide puzzle for Android (iOS coming soon):
<https://www.provmewrng.app/>.

Plain static HTML and CSS, served by GitHub Pages from `main` (root). English only.
No build step, no JavaScript, no analytics, no cookies of its own. The only outside content is the YouTube
videos, embedded in privacy-enhanced mode (`youtube-nocookie.com`).

## Layout
| Path | Role |
|---|---|
| `index.html` | The home page. |
| `404.html` | Page not found. |
| `css/site.css` | The one style sheet. |
| `img/` | Logo, icons, screenshots, the Google Play badge (Google's artwork, unaltered), `og.jpg` (1200x630 share image). |
| `fonts/` | Lilita One with its licence (SIL OFL 1.1). |
| `CNAME` | `www.provmewrng.app` (GitHub Pages custom domain). |

## Domain
`www.provmewrng.app` is this site (DNS: `www` CNAME `calunetta.github.io`, DNS only, in Cloudflare).
The apex `provmewrng.app` is a separate Cloudflare Pages site: it serves the in-game cave links (`/c/...`) and
`/.well-known/assetlinks.json` for Android App Links, and redirects its home page here. Do not point the apex at
GitHub Pages: the cave links need a rewrite that GitHub Pages cannot do.

## Preview
```bash
python3 -m http.server 8137
```
then open <http://localhost:8137/>.

## Rights
Game art, screenshots and text © 2026 Prove Me Wrong. All rights reserved. Lilita One: SIL Open Font License 1.1
(`fonts/OFL-LilitaOne.txt`). Google Play and the Google Play logo are trademarks of Google LLC.
