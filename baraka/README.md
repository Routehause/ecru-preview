# Baraka website concept

Static site, no dependencies. Open `index.html` through any web server.

- **Change a dish or price:** edit `source/menu.txt`, then run `python3 source/build.py`. The eleven dishes on the homepage turntable are listed in `site.js` (search for `pirzola`).
- **Change homepage text:** edit `source/index.src.html`, then run the same command. Do not edit `index.html` or `menu.html` directly.
- The hero motion is in `site.js` under "hero". Each piece has one line: where it sits on the plate and where it floats.
- Christmas content shows from 1 November to 2 January only.

## Before this goes live
- AI-made images: `img/lift/` (the hero dish and its pieces), `plate-*`, `meze`, `cocktail`, `honey`, `grill`, `takeaway`. The restaurant should approve or replace them, because guests will expect the food to look like this.
- Room photos (`dining`, `bar`, `terrace`, `kitchen`, `london`, `inside`, `event`, `front`) are the restaurant's own, enlarged.
- Confirm brandy prices. The drinks and dessert menus disagree (Hennessy XO 12.50 and 23.45, Remy Martin 1738 10.50 and 10.25, others).
- Confirm allergens. Where printed menus disagreed, the stricter marking is used: lunch and Christmas tagine, lunch artichoke stew, bar icli kofte.
- Booking, ordering, deposit and the 360 tour link to the current live pages.
- Remove the `noindex` tag from `source/index.src.html` and `source/build.py`, and update the `og:` addresses. The demo is hidden from search engines on purpose.
