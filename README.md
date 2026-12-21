# tommywebguy.co.uk

Portfolio site for Thomas Heaney: e-commerce manager and Shopify developer.

- Plain HTML, CSS and JavaScript, built with Vite. All the content is in `index.html`, so search engines and link previews can read it.
- `src/main.js`: navigation, scroll reveals, image gallery, the 3D sauna viewer (Google `<model-viewer>`, only loaded when someone asks for it), and the optional GA4 switch.
- `src/charts.js`: the sample analytics dashboard (plain SVG, sample data).
- `public/`: images, the Doccia film, favicon, social share image, robots.txt and sitemap.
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
