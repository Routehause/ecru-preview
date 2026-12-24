# Baraka website concept

Static site, no dependencies. Open `index.html` through any web server.

- **Change a dish or price:** edit `source/menu.txt`, then run `python3 source/build.py`. The ten dishes on the turntable at the top of the homepage are listed in `site.js` (search for `pirzola`).
- **Change homepage text:** edit `source/index.src.html`, then run the same command. Do not edit `index.html` or `menu.html` directly.
- The turntable moves on every five seconds until someone touches it.
- The long table under Menus is set out in `source/build.py` (`SPOT` for plates, `PANEL` for large photos). Names and prices come from `source/menu.txt`.
- The walk through the restaurant is the `.walk` section in `source/index.src.html`: one photo and one button per room, in the same order.
- Christmas (lights, snow, the green section and its header link) shows from 1 November to 2 January only, and disappears by itself.
- For visitors who turn motion off, the table scrolls sideways, the rooms become buttons, and there is no snow.

## Before this goes live
- Food photos are the restaurant's own, enlarged, brightened and cut out. No dish was redrawn. The kitchen should still confirm they match what is served today.
- Room photos (`dining`, `bar`, `terrace`, `kitchen`, `london`, `inside`, `event`, `front`) are the restaurant's own, enlarged.
- Confirm brandy prices. The drinks and dessert menus disagree (Hennessy XO 12.50 and 23.45, Remy Martin 1738 10.50 and 10.25, others).
- Confirm allergens. Where printed menus disagreed, the stricter marking is used: lunch and Christmas tagine, lunch artichoke stew, bar icli kofte.
- Booking, ordering, deposit and the 360 tour link to the current live pages.
- Remove the `noindex` tag from `source/index.src.html` and `source/build.py`, and update the `og:` addresses. The demo is hidden from search engines on purpose.
