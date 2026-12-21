# Things still to add

The site is live without these. Each one is marked in `index.html` with a `PLACEHOLDER:` comment, so you can search for that word.

| Placeholder | Where on the page | What's needed | Where it goes |
|---|---|---|---|
| `render-1`, `render-2`, `render-3` | 3D section, "Renders and 3D environments" | **Your own** sauna renders, 3D environment shots or models (not the Higgsfield garden images on finnmarksauna.com) | Drop them in `incoming/3d/`. Claude converts them and swaps each `<li class="placeholder">` for the real thing |
| `looker-embed` | Analytics section (optional) | A Looker Studio report built on Google's public GA4 demo data (Google Merchandise Store), shared as "Anyone with the link can view" | Paste the embed `<iframe>` under the sample dashboard |

## Done

- **CV.** "Download my CV" in the contact section serves `public/cv.pdf`. To change it, edit `cv/cv.html`, then run `npm run cv`. It has no phone number or home address, because it's public.
- **Google Analytics.** Ready, but switched off. Set `GA4_ID` in `src/main.js` to your `G-…` Measurement ID. A cookie banner then asks each visitor first, and nothing loads unless they click Allow. "Cookie settings" in the footer lets them change their mind (PECR).
- **Pellwood** links to pellwood.uk, the site you built, with a screenshot taken 21 Dec 2026.

## To confirm

- **3D sauna models.** The nine models in the 3D viewer are loaded straight from Finnmark's Shopify CDN. Check that Finnmark is happy for you to show them. If they are, consider copying the `.glb` files into `public/models/` so the viewer doesn't break if Finnmark changes them.
- **Figures** come from your CV: £80k→£4M (Aquabliss), £500k→£1M (Lucy Pittaway), £40M→£65M (Leader group), 22,000 SKUs, £50,000 stock cleared, team sizes.

## Ideas for later

- Recommendations from LinkedIn as a short testimonials section. This needs you signed in to LinkedIn in Chrome, or quotes pasted in.
- A short write-up page for each case study (`/work/doccia/` etc.) for search traffic.
- An email address on your own domain, e.g. `thomas@tommywebguy.co.uk`.
- Pin your 4–6 best repos on your GitHub profile, and fix the website link there. It currently reads `www.tommywebguy..co.uk`, with two dots.
