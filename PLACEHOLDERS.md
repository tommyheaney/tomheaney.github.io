# Things still to add

The site is live without these. Each one is marked in `index.html` with a `PLACEHOLDER:` comment, so you can search for that word.

| Placeholder | Where on the page | What's needed | Where it goes |
|---|---|---|---|
| `render-1`, `render-2`, `render-3` | 3D section, "Renders and 3D environments" | 2–6 of **your own** sauna renders or 3D environment shots (not the Higgsfield garden images on finnmarksauna.com) | Put the files in `public/img/3d/renders/`, then swap each `<li class="placeholder">` for an `<img>` |
| `cv` | Contact section | Your CV as a PDF. It's a public link, so leave out your phone number and home address | Save it as `public/cv.pdf`, then change "Request my CV" to `<a href="/cv.pdf" download>Download my CV</a>` |
| `looker-embed` | Analytics section (optional) | A Looker Studio report built on Google's public GA4 demo data (Google Merchandise Store), shared as "Anyone with the link can view" | Paste the embed `<iframe>` under the sample dashboard |
| GA4 | `src/main.js`, `GA4_ID` | A GA4 Measurement ID (`G-…`) for tommywebguy.co.uk | Set `GA4_ID`. UK rules (PECR) need a cookie consent banner before analytics cookies are set, so add one at the same time |

## To confirm

- **3D sauna models.** The nine models in the 3D viewer are loaded straight from Finnmark's Shopify CDN. Check that Finnmark is happy for you to show them. If they are, consider copying the `.glb` files into `public/models/` so the viewer doesn't break if Finnmark changes them.
- **Doccia film and screenshots.** The Doccia homepage film is copied into `public/video/`. The site screenshots (Doccia, Leader Online, Leader Trade, Pellwood, Pustosh) were taken on 21 Dec 2026.
- **Figures** come from your CV: £80k→£4M (Aquabliss), £500k→£1M (Lucy Pittaway), £40M→£65M (Leader group), 22,000 SKUs, £50,000 stock cleared, team sizes.

## Ideas for later

- A short write-up page for each case study (`/work/doccia/` etc.) for search traffic.
- An email address on your own domain, e.g. `thomas@tommywebguy.co.uk`.
- Pin your 4–6 best repos on your GitHub profile, and fix the website link there. It currently reads `www.tommywebguy..co.uk`, with two dots.
