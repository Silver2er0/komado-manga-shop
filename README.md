# Komado manga shop in 3D

A manga shop you can walk through in the browser. Open any shelf, pull out any book, search, use the floor map or take the guided tour.

Every title, cover, price and stock count is an invented sample.

## Files

| File | What it holds |
| --- | --- |
| `site/catalog.js` | Sections, titles, prices and book sizes. Change this to restock the shop |
| `site/art.js` | Draws the covers, spines and posters |
| `site/shop.js` | The room, shelves, signs and lighting |
| `site/main.js` | Walking, shelves, search, map and tour |
| `site/index.html` | The page |

## Run it

```
npm install
npm run build
npx serve site
```

On Render: a static site with build command `npm install && npm run build` and publish directory `site`.
