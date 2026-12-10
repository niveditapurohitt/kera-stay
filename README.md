# Kera Stay Fusion (React)

Pure React + Vite + three.js. The 3D table scene is ported from the original `index.html`.

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Vercel uses `vercel.json` to route product and checkout URLs through the React app.

## Where things are
- `public/models/` – the three `.glb` files, used exactly as supplied (no re-export).
- `src/data.js` – all copy, model placement, and the **Collection** content (names, sizes, taglines, prices, links).
- `src/components/Collection.jsx` – the new "Collection" section (3 cards side by side, stacks on mobile).
- `src/components/ProductViewer.jsx` – the continuously rotating 3D model on each product detail page.
- `src/scene/createScene.js` – hero 3D scene. `src/scene/snapshots.js` – renders each GLB once into a card image.

## Cart
The cart (header button + drawer) lives in `src/cart/`. It remembers items in the browser. "Checkout" currently opens your live site (`SITE` in `src/data.js`); connect it to a real checkout/payment link when ready.

## Prices
Set `SHOW_PRICE = false` in `src/data.js` to hide prices and the "Complete the ritual" bar.
