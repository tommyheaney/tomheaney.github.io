# Things still to add

The site is live without these. Each one is marked in `index.html` with a `PLACEHOLDER:` comment, so you can search for that word.

| Placeholder | Where on the page | What's needed | Where it goes |
|---|---|---|---|
| `looker-embed` | Analytics section (optional) | A Looker Studio report built on Google's public GA4 demo data (Google Merchandise Store), shared as "Anyone with the link can view" | Paste the embed `<iframe>` under the sample dashboard |

## Done

- **CV.** "Download my CV" in the contact section serves `public/cv.pdf`. To change it, edit `cv/cv.html`, then run `npm run cv`. It has no phone number or home address, because it's public.
- **Google Analytics.** Ready, but switched off. Set `GA4_ID` in `src/main.js` to your `G-…` Measurement ID. A cookie banner then asks each visitor first, and nothing loads unless they click Allow. "Cookie settings" in the footer lets them change their mind (PECR).
- **3D renders** (21 Dec 2026). Your Blender renders from the thumbdrive are in `public/img/3d/renders/`: the winter garden, the summer garden and the Valma period room. They are on the homepage 3D section and the Finnmark case study, and click to enlarge. The winter garden uses banner A (sun); swap in B (glow) if you pick that one. Never use the Higgsfield photos from finnmarksauna.com.
- **Pellwood** links to pellwood.uk, the site you built, with a screenshot taken 21 Dec 2026.

## To confirm

- **3D sauna models.** The nine models in the 3D viewer are loaded straight from Finnmark's Shopify CDN. Check that Finnmark is happy for you to show them. If they are, consider copying the `.glb` files into `public/models/` so the viewer doesn't break if Finnmark changes them.
- **Figures** come from your CV: £80k→£4M (Aquabliss), £500k→£1M (Lucy Pittaway), £40M→£65M (Leader group), £50,000 stock cleared, team sizes.
- **No SKU count for the Leader migration.** The user says it was substantially more than 22,000, so no figure is given anywhere (site or CV) until they confirm one.

## Ideas for later

- Recommendations from LinkedIn as a short testimonials section. This needs you signed in to LinkedIn in Chrome, or quotes pasted in.
- An email address on your own domain, e.g. `thomas@tommywebguy.co.uk`.
- Pin your 4–6 best repos on your GitHub profile, and fix the website link there. It currently reads `www.tommywebguy..co.uk`, with two dots.

## Case studies (done 21 Dec 2026)
- Six pages under `/work/`: doccia, bundle-architect, finnmark-sauna, leader-online, pellwood, pustosh, plus the `/work/` index.
- Could still add: a client quote on each page (ask Doccia, Pellwood, Pustosh), before/after shots for Pellwood (old Wix site), and results-led pages for Aquabliss and Lucy Pittaway if there are figures and screenshots to show.
- The Leader figures (+12% gross sales, +11% orders) are Visualsoft's published four-week numbers, credited and linked on the page.

## Sauna Builder case study (added 21 Dec 2026)

- `/work/sauna-builder/` uses screenshots of the working build only. It deliberately has no link to the Finnmark draft theme.
- When the builder goes live on finnmarksauna.com, add a "Try it on finnmarksauna.com" button to the page hero (`cs-actions`, like the other case studies) and say it is live in "The result".
- Screenshots live in `public/img/work/builder/`. The "Your matches" step was left out on purpose: one package card uses a photo that may be the Higgsfield imagery.
