/*
 * ITINERARY — edit this file to change the daily plan.
 *
 * Each day:
 *   date      "YYYY-MM-DD" (used for the weekday + ordering)
 *   title     Day name shown in large type
 *   theme     Short line under the title
 *   stay      Where we sleep that night (or null)
 *   anchor    Optional low-key focus for days without a main activity
 *   sun       Places (ids from data/places.js) to show sunrise / highest sun /
 *             sunset for, in the order we're there that day
 *   activities  Loose, in-order list. Fields:
 *                 text      What happens
 *                 icon      One of: home, car, bolt, utensils, mountain, ski,
 *                           cabin, cart, film, book, compass, leaf, sparkle,
 *                           dice, suitcase, sun, sunset, moon, snow, coffee
 *                 time      Only for confirmed times (leave out otherwise)
 *                 optional  true to show an "optional" tag
 *   main      The highlighted family activity (or null). Fields:
 *                 title, icon, when, description
 *                 listTitle + list   optional titled list (games, questions...)
 */
window.ITINERARY = {
  intro: "Loose days, one anchor each. Nothing is timed except the drive north.",
  // Header countdown. Times include the Michigan UTC offset (-05:00 in winter),
  // so the countdown is right on any device in any time zone.
  // The countdown hides itself once departure time arrives.
  countdown: {
    departs: "2026-12-25T10:00:00-05:00",   // leave Rochester Hills
    label: "until we leave"
  },
  days: [
    {
      date: "2026-12-25",
      sun: ["rochester-hills", "crystal-mountain"],
      title: "Christmas at Crystal Mountain",
      theme: "Drive north and settle in at the resort",
      stay: "Crystal Mountain",
      anchor: "Christmas dinner together at the resort",
      activities: [
        { icon: "home", text: "Breakfast at home" },
        { icon: "car", text: "Depart Rochester Hills", time: "10:00 AM" },
        { icon: "bolt", text: "Lunch and Tesla charging in Cadillac" },
        { icon: "mountain", text: "Arrive at Crystal Mountain" },
        { icon: "utensils", text: "Dinner at the resort" }
      ],
      main: null
    },
    {
      date: "2026-12-26",
      sun: ["crystal-mountain"],
      title: "Mountain Adventure",
      theme: "A full day on the mountain",
      stay: "Crystal Mountain",
      anchor: "A whole day outdoors at Crystal Mountain",
      activities: [
        { icon: "mountain", text: "Spend the day at Crystal Mountain" },
        { icon: "ski", text: "Skiing and winter activities" },
        { icon: "utensils", text: "All meals at the resort" }
      ],
      main: null
    },
    {
      date: "2026-12-27",
      sun: ["crystal-mountain", "northport"],
      title: "Settle In",
      theme: "From slopes to shoreline",
      stay: "Northport A-frame",
      activities: [
        { icon: "coffee", text: "Breakfast at Crystal Mountain" },
        { icon: "ski", text: "Morning ski, depending on weather", optional: true },
        { icon: "car", text: "Checkout and depart for Northport" },
        { icon: "cart", text: "Grocery haul and Tesla charging in Traverse City" },
        { icon: "cabin", text: "Check into the A-frame" },
        { icon: "moon", text: "Relax and have dinner" }
      ],
      main: {
        title: "Movie Night & Chill",
        icon: "film",
        when: "Evening",
        description: "First night in the A-frame. Blankets, popcorn, cookies and hot chocolate."
      }
    },
    {
      date: "2026-12-28",
      sun: ["northport"],
      title: "Vision & Intention",
      theme: "Slow down, reflect and look ahead",
      stay: "Northport A-frame",
      activities: [
        { icon: "coffee", text: "Slow breakfast" },
        { icon: "book", text: "Reading, journaling and independent time" },
        { icon: "sunset", text: "Outdoor adventure, then watch the sunset together (around 5 PM)" }
      ],
      main: {
        title: "Family Intention Setting & 2027 Visioning",
        icon: "sparkle",
        when: "Evening",
        description: "Share reflections on 2026 and hopes for 2027, as a family and individually.",
        listTitle: "Questions for reflection",
        list: [
          "3 words to describe the year",
          "High point of the year",
          "Low point of the year",
          "High point of each month",
          "The story of your year",
          "What did you leave on the table this year?"
        ]
      }
    },
    {
      date: "2026-12-29",
      sun: ["northport"],
      title: "Play & Connection",
      theme: "Explore, unwind and celebrate",
      stay: "Northport A-frame",
      activities: [
        { icon: "coffee", text: "Slow breakfast" },
        { icon: "leaf", text: "Nature walks and exploring", optional: true },
        { icon: "book", text: "Reading, relaxation and free time" },
        { icon: "utensils", text: "Special final dinner" }
      ],
      main: {
        title: "Family Game Night",
        icon: "dice",
        when: "Evening",
        description: "Games after the final dinner, with brownies and ice cream.",
        listTitle: "Games",
        list: [
          "Charades",
          "Monopoly Deal",
          "Codenames",
          "Cards Against Humanity",
          "Card games"
        ]
      }
    },
    {
      date: "2026-12-30",
      sun: ["northport", "rochester-hills"],
      title: "Homeward Bound",
      theme: "Pack up and head home",
      stay: null,
      anchor: "The drive home together",
      activities: [
        { icon: "coffee", text: "Breakfast" },
        { icon: "suitcase", text: "Pack and clean up" },
        { icon: "car", text: "Checkout and drive home" }
      ],
      main: null
    }
  ]
};
