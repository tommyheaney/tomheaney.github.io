# tommywebguy.co.uk

Portfolio site for Thomas Heaney: e-commerce manager and Shopify developer.

- Plain HTML, CSS and JavaScript, built with Vite. The homepage is `index.html`; case studies are `work/<name>/index.html`, and any new folder in `work/` with an `index.html` is picked up by the build automatically. Everything is real HTML, so search engines and link previews can read it.
- `src/main.js`: navigation, scroll reveals, image gallery, the 3D sauna viewer (Google `<model-viewer>`, only loaded when someone asks for it), and the optional GA4 switch.
- `src/charts.js`: the sample analytics dashboard (plain SVG, sample data).
- `public/`: images, the Doccia film, favicon, social share images (`og.jpg` and `og/<case>.jpg`), robots.txt and sitemap (add new case pages to it).
- Things still to add are listed in [PLACEHOLDERS.md](PLACEHOLDERS.md).

## Work on it

```
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
npm run deploy   # build and publish to tommywebguy.co.uk
npm run cv       # rebuild public/cv.pdf from cv/cv.html
```

To publish, run `npm run deploy`. It builds the site and pushes `dist/` to the `gh-pages` branch, which GitHub Pages serves at tommywebguy.co.uk.

## Design

- Light, editorial look: warm paper `#f4f2ee`, ink `#141414`, one accent `#b23d17`. Tokens are at the top of `src/style.css`.
- Dark bands (`.section--dark`, the contact section and the footer) re-scope the same tokens, so components need no separate dark rules. The analytics dashboard sits on a dark band so its chart colours stay as validated.
- Type: Inter Tight (headings) and Inter (body), both self-hosted via `@fontsource-variable`.
- Share images (`public/og.jpg`, `public/og/*.jpg`) and `apple-touch-icon.png` are rendered in headless Chrome with the site fonts, so they match the site.
