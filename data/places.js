/*
 * PLACES — coordinates used for sunrise, highest-sun and sunset times.
 *
 * Times are calculated in the browser (NOAA solar formulas), so there is no
 * weather service or API. Accuracy is about ±1–2 minutes.
 *
 *   timeZone   All times are shown in this zone, whatever the viewer's device uses
 *   headerSun  Which place the live "now" panel under the countdown shows
 *   places     id → { name, lat, lon }  (ids are used in data/itinerary.js `sun`)
 */
window.PLACES = {
  timeZone: "America/Detroit",
  headerSun: "northport",
  places: {
    "rochester-hills": { name: "Rochester Hills", lat: 42.6584, lon: -83.1499 },
    "crystal-mountain": { name: "Crystal Mountain", lat: 44.5161, lon: -85.9998 },
    "northport": { name: "Northport", lat: 45.1306, lon: -85.6187 }
  }
};
