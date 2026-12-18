# cozyscreen.app

The marketing website for CozyScreen, plus its privacy policy and support pages.
Plain HTML, one CSS file and one small script (`js/site.js`, home page only). No frameworks, no build step, no libraries, and no
analytics, trackers, cookies or external fonts or scripts.

```
index.html            Home page
privacy/index.html    Privacy policy   → https://cozyscreen.app/privacy/
support/index.html    Support + FAQ    → https://cozyscreen.app/support/
press/index.html      Press kit        → https://cozyscreen.app/press/
press/*.png, *.zip    Press downloads: 1024 app icon, sample-data screenshots (iPad 13", iPhone 6.9")
404.html              "Page not found" (GitHub Pages serves it automatically)
css/style.css         All styles ("Panda Hug" theme)
js/site.js            Home page "How it works" carousel and Features tabs (vanilla JS; both work without it)
fonts/                Fredoka (WOFF2, Latin subset) + its SIL Open Font License (OFL.txt);
                      Caveat, subset to "Samir" for the home page signature + OFL-Caveat.txt
images/               App icon sizes, Open Graph share image, screenshots
images/screens/       iPad screenshots (placeholders for now, see below)
CNAME                 Custom domain for GitHub Pages
robots.txt, sitemap.xml, favicon.ico, apple-touch-icon.png
_config.yml           Tells GitHub Pages what not to publish
_mockups/             Source of the placeholder screenshots (not published)
_tools/               Screenshot scripts (not published)
```

GitHub Pages skips folders whose names start with `_`, so `_mockups/` and `_tools/` never go live.

## Preview locally

From this folder:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The pages use paths that start with `/` (for example
`/css/style.css`), so open them through the server, not by double-clicking the files. Python's
server doesn't show `404.html` for missing pages; open <http://localhost:8000/404.html> to see it.

## Publish to GitHub Pages

1. Create a public repository under the `cozyscreen` account, for example `cozyscreen/cozyscreen-site`.
2. Push this folder:
   ```sh
   git remote add origin https://github.com/cozyscreen/cozyscreen-site.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment**, Source: **Deploy from a branch**,
   Branch: **main**, folder **/ (root)**, then Save.
4. Custom domain: the `CNAME` file already contains `cozyscreen.app`. At your domain registrar, add
   these DNS records for the apex domain `cozyscreen.app`:
   - `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `AAAA` records (optional): `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `CNAME` record for `www` → `cozyscreen.github.io`
5. Back in Settings → Pages, wait for the DNS check to pass, then tick **Enforce HTTPS**.
6. Recommended: verify the domain for the account (GitHub **Settings → Pages → Verified domains**)
   so nobody else can claim it.

Check GitHub's current docs ("Managing a custom domain for your GitHub Pages site") in case the IP
addresses have changed.

### Before launch

- Add Apple's official **"Download on the App Store"** badge. There are two marked slots in
  `index.html` (search for `APP STORE BADGE SLOT`): one in the hero, one in the final call to action.
  Get the badge from Apple's marketing guidelines page and link it to the App Store listing.
- Make sure `hello@cozyscreen.app` and `privacy@cozyscreen.app` receive mail.
- If the app changes how it handles data, update `privacy/index.html` and its effective date, and
  the `<lastmod>` dates in `sitemap.xml`.

## Replace the placeholder screenshots

The screenshots are real CozyScreen screens on an iPad simulator with the app's sample data
(generic kids "Kid A" and "Kid B", invented channels, pastel placeholder thumbnails; no real
channels, logos or video frames). They come from the app repo's `WebsiteScreenshotTests`
(`TEST_RUNNER_COZYSCREEN_WEBSITE=1`), turned into WebP with `_tools/screens.py`. When you replace
one, keep the file name and size and update its `alt` text in `index.html` to match.

**Files** in `images/screens/`, each in two sizes:

| Name | Shows | Used on the home page |
|---|---|---|
| `who-is-watching` | "Who's watching?" profile picker | How it works carousel, slide 2 (portrait) |
| `home` | Home feed | hero (landscape), Features "For kids" tab (portrait) |
| `channels` | Channels tab tiles | not used right now |
| `channel-library` | One channel's videos | How it works carousel, slide 3 (portrait) |
| `favorites` | Favorites tab | not used right now |
| `search` | Search results | not used right now |
| `voice-search` | Search tab with the mic and topics | not used right now |
| `add-channels` | Adding channels | How it works carousel, slide 1 (portrait) |
| `profiles` | Profiles screen | not used right now |
| `filters` | Parent Settings filters | privacy promise (portrait) |
| `parent-settings` | Parent Settings overview | Features "For parents" tab (portrait) |
| `pin` | "Enter your PIN" | Features "Privacy" tab (portrait) |
| `og-image.png` (in `images/`) | Social share card, 1200 × 630 | link previews |

Every name exists as `NAME-portrait` and `NAME-landscape`, except `parent-settings`, `add-channels` and `filters`, which are portrait only (their landscape layout shows the About section's "Developed with YouTube" logo, kept off the website):

| File | Size |
|---|---|
| `NAME-portrait.webp` | 1032 × 1376 |
| `NAME-portrait-sm.webp` | 516 × 688 |
| `NAME-landscape.webp` | 1376 × 1032 |
| `NAME-landscape-sm.webp` | 688 × 516 |

**Steps**

1. Take the screenshots on an iPad, or in the Simulator. The app's `DesignTourTests` produce them
   from sample data, which uses no real names. Any iPad with a 3:4 screen works. 13-inch iPad
   screenshots (2064 × 2752) are ideal, because they also work for App Store Connect.
   **Check every screenshot before using it**: use only sample or generic profile names (never a
   real child's name) and no real people's faces in thumbnails.
2. Name them like the table: `home-portrait.png`, `home-landscape.png` and so on, and put them in
   one folder. You can replace only some of them.
3. Convert them (needs Pillow, once: `python3 -m pip install --user pillow`):
   ```sh
   python3 _tools/screens.py ~/Desktop/real-screens
   ```
   This writes both sizes as WebP into `images/screens/`, scaling and center-cropping to the exact
   sizes above.
4. Preview locally, then commit.

**How it works carousel:** each slide in `index.html` is a `<div class="carousel-slide">` with one
`<figure class="ipad portrait">` and a caption. To swap a picture, change its `src`, `srcset` and
`alt`. For a landscape shot use `class="ipad landscape"` with `width="1376" height="1032"`. Add or
remove whole slides freely: the dots and "N of M" labels are built by `js/site.js`.

Real screenshots will contain YouTube thumbnails, which belong to their creators. Only use
thumbnails from channels whose content you're comfortable showing in marketing, and keep YouTube's
branding rules in mind (no YouTube logo as part of CozyScreen's branding).

To update the share image, edit `_mockups/og.html` (it uses `home-landscape.webp`) and render it
with Chrome as in `_tools/render-mockups.sh` at 1200 × 630, saving as `images/og-image.png`.

**Re-rendering the placeholders** (only if you change `_mockups/`): `_tools/render-mockups.sh`
(needs Google Chrome and Pillow) renders every screen in both orientations and converts them.
Pass screen names to render just some: `_tools/render-mockups.sh home pin`.

## SEO

Every page has its own `<title>`, meta description, canonical URL, Open Graph and Twitter card tags.
The home page carries JSON-LD (`WebSite` + `SoftwareApplication`) with no price and no ratings:
add `offers` only after launch, and never add ratings that don't come from the App Store.
When a page changes, update its `<lastmod>` in `sitemap.xml`.

## Lighthouse (2026-12-18)

Lighthouse 13.9.0 (headless Chrome, local server, portable Node), mobile and desktop presets:

| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| `/` | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| `/support/` | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| `/press/` | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| `/privacy/` | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |
| `/terms/` | 100 / 100 | 100 / 100 | 100 / 100 | 100 / 100 |

Re-run after changes (needs Node): `python3 -m http.server 8765` here, then
`npx lighthouse http://127.0.0.1:8765/support/ --view` (add `--preset=desktop` for desktop).

## Credits

- Font: Fredoka, © 2016 The Fredoka Project Authors, SIL Open Font License 1.1 (`fonts/OFL.txt`).
- Signature font: Caveat, © 2014 The Caveat Project Authors, SIL Open Font License 1.1
  (`fonts/OFL-Caveat.txt`). `fonts/caveat-signature.woff2` is the weight-600 instance subset to the
  letters S, a, m, i, r. If the signature text changes, re-subset with fontTools:
  `pyftsubset Caveat-600.ttf --text="NewText" --flavor=woff2 --output-file=fonts/caveat-signature.woff2`.
- CozyScreen uses YouTube API Services. Not affiliated with YouTube or Google.
