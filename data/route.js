/*
 * ROUTE — edit this file to change the road-trip schematic on The Trip tab.
 *
 * Stops are in driving order. Marker positions are calculated from the
 * cumulative `miles`, so the vertical spacing is proportional to distance.
 *
 *   name      Stop name
 *   miles     Driving distance from the previous stop (0 for the start)
 *   minutes   Driving time from the previous stop, in minutes (0 for the start)
 *   journey   Which drive arrives here: an id from `journeys` (sets the line colour)
 *   date      Short date line (optional)
 *   icon      Small icon by the name: home, mountain, cabin, pin (optional)
 *   charging  Charging info (optional). `fast: true` counts as a fast-charging stop
 *   stay      true = we sleep here (filled marker)
 *   details   Short lines shown under the name
 *
 * Summary metrics (total miles, driving time, fast-charging stops) are
 * calculated from this data automatically.
 */
window.ROUTE = {
  mapsUrl: "https://www.google.com/maps/dir/Rochester+Hills,+MI/Tesla+Supercharger+Cadillac,+MI/Crystal+Mountain,+Thompsonville,+MI/Tesla+Supercharger+Traverse+City,+MI/Tesla+Destination+Charger+Northport,+MI/",
  scaleMiles: 50,
  journeys: [
    { id: "dec25", label: "Dec 25 · Rochester Hills to Crystal Mountain", color: "#4f7a63", tint: "#ecf1e9" },
    { id: "dec27", label: "Dec 27 · Crystal Mountain to the A-frame", color: "#5f7a93", tint: "#e9eef2" }
  ],
  stops: [
    {
      name: "Rochester Hills",
      miles: 0, minutes: 0, journey: "dec25",
      date: "December 25", icon: "home",
      details: ["10 AM departure", "Leave with a fully charged battery"]
    },
    {
      name: "Cadillac",
      miles: 185, minutes: 164, journey: "dec25",
      charging: { label: "Tesla Supercharger · 150 kW", fast: true },
      details: ["Tesla Supercharger · 150 kW", "Lunch and charging stop", "About 20–40 minutes of charging"]
    },
    {
      name: "Crystal Mountain",
      miles: 35, minutes: 40, journey: "dec25",
      date: "December 25–27", icon: "mountain", stay: true,
      charging: { label: "Complimentary destination charging", fast: false },
      details: ["Two-night resort stay", "Complimentary destination charging"]
    },
    {
      name: "Traverse City",
      miles: 29, minutes: 41, journey: "dec27",
      date: "December 27",
      charging: { label: "Tesla Supercharger · 150 kW", fast: true },
      details: ["Tesla Supercharger · 150 kW", "Grocery haul for the A-frame"]
    },
    {
      name: "Northport",
      miles: 30, minutes: 41, journey: "dec27",
      icon: "cabin",
      charging: { label: "Complimentary destination charging", fast: false },
      details: ["Complimentary destination charging downtown", "Optional top-up during our stay"]
    },
    {
      name: "Leelanau State Park",
      subtitle: "A-frame area",
      miles: 8.5, minutes: 11, journey: "dec27",
      date: "December 27–30", stay: true,
      charging: { label: "Backup Level 2 charging", fast: false },
      details: ["Three-night retreat", "Nearby backup Level 2 charging", "J1772 adapter required"]
    }
  ],
  footnote: "Distances are approximate. The schematic is scaled by driving distance, not geographic direction, and driving times exclude stops. Check charging availability before departure.",
  returnNote: "Heading home Dec 30: recharge in Traverse City, and in Cadillac if needed."
};
