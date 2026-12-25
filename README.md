# Ahmed Family Winter Retreat

A fully static site: no backend, no build step. Open `index.html` directly or upload the folder to any static host.

## Editing the plan

All content lives in `data/`. You never need to touch `js/` or `css/` to change the plan.

| File | What it controls |
| --- | --- |
| `data/itinerary.js` | Daily cards, activities, main family activities, conversation starters |
| `data/meals.js` | Daily meal cards, photos, cooking lead and cleanup assignments (`"TBD"` until confirmed) |
| `data/groceries.js` | Grocery checklist groups, items and quantities |
| `data/route.js` | Road-trip schematic on The Trip tab: stops, miles, drive times, charging, notes |
| `data/places.js` | Coordinates for sun times, and which place the header's live sun panel shows |

Each file starts with a comment listing the fields. Keep the commas and quotes intact.

Grocery checkmarks are saved in the browser's localStorage on each device, keyed by item `id`.
Changing an item's `id` resets that item's checkmark.

## Layout

- `index.html`: page shell, header illustration and the Trip tab
- `css/styles.css`: styles
- `js/route-schematic.js`: reusable `RouteSchematic(element, data)` component (distance-scaled route diagram)
- `js/sun.js`: sunrise / highest sun / sunset calculator (NOAA formulas, no internet needed)
- `js/snow.js`: snowfall over the header (off for visitors who prefer reduced motion)
- `js/icons.js`: activity icons (names you can use in `itinerary.js`)
- `js/app.js`: renders the data files
- `images/share-card.jpg`: thumbnail shown when the link is shared (tags are at the top of `index.html`)
- `images/food/`: food and lodge photos, all from Unsplash
