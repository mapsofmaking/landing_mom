# landing_mom
Landing page for maps of making and demo, tutorial and link to creating your account

A static site: no build step, no tracking, nothing loaded from other sites. Open `index.html` or put the folder on any web host.

- `apps.js`: the app library. Add, move or update an app here.
- `index.html`: all other texts. `style.css`: the look, from the Maps of Making design system.
- `machine.js`: the example of machine files used by many apps.
- `site.js`: drawings, search and filters.
- `map-data.js`: the map picture, made from mapsofmaking.org/data/spaces.geojson on 30 December 2026. It does not update itself.
- `fonts/`: Caveat and Inter Tight, under their own licence (SIL Open Font License, files included).

## How apps are sorted

- Edition: one person or space edits its own pod.
- Collaborative: a group writes in one shared pod, with an access list.
- Federation: one app reads many pods.

"Live" means people can use it now. "In testing" means it is built and its code is public.

## Draft

`draft/team.html` is the team page, waiting for photos and a check of its texts. To put it online, move it to the root, take `../` out of its links, remove its "Draft for review" and `noindex` lines, and add a "Team" link to the menu and footer of `index.html`.

`draft/index.html` only sends old draft links to the website.
