# ZSOWE — Artist Portfolio

A static HTML/CSS/JavaScript portfolio designed for GitHub Pages.

## Files
- `index.html` — page structure and content
- `css/styles.css` — visual styling and responsive layout
- `js/script.js` — artwork data, category filters and image viewer
- `assets/` — add your artwork image files here

## Publish with GitHub Pages
1. Upload the contents of this folder to the root of the `zsowe/zofiakrynicka` repository.
2. Keep GitHub Pages set to **Deploy from a branch → main → /(root)**.
3. Wait for the Pages deployment to finish.
4. Visit `https://zsowe.github.io/zofiakrynicka/`.

## Before launch
- Replace `EMAIL_ADDRESS_HERE` in `index.html` with the professional contact email you want to publish.
- Replace the sample artwork entries in `js/script.js` with your own artwork details.
- Add image files to `assets/` and set each entry's `imagePath`, e.g. `assets/painting-01.jpg`.
- Replace the temporary artist biography and statement with approved text.
- Test on desktop and mobile.

## Adding an artwork
In `js/script.js`, edit an object in the `artworks` array:

```js
{
  id: "07",
  title: "Your artwork title",
  category: "painting", // painting, study, or other
  year: "2025",
  medium: "Oil and graphite on canvas",
  visual: "visual-01",
  imagePath: "assets/your-artwork.jpg"
}
```

Use descriptive filenames without spaces where possible. Keep a separate archival master of each photograph; upload web-ready copies for display. The website currently displays images using `object-fit: cover`, so portrait and landscape compositions are cropped to fill their gallery tiles. We can refine this per artwork once your real images are added.

## Commerce
The current Shop section is an enquiry-led placeholder. No payments are collected and no products are listed for sale yet. A shop/payment provider can be integrated after the portfolio and product details are ready.
