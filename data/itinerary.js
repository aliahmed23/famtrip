/*
 * ITINERARY — edit this file to change the daily plan.
 *
 * Each day:
 *   date      "YYYY-MM-DD" (used for the weekday + ordering)
 *   title     Day name shown in large type
 *   theme     Short line under the title
 *   stay      Where we sleep that night (or null)
 *   anchor    Optional low-key focus for days without a main activity
 *   activities  Loose, in-order list. Fields:
 *                 text      What happens
 *                 icon      One of: home, car, bolt, utensils, mountain, ski,
 *                           cabin, cart, film, book, compass, leaf, sparkle,
 *                           dice, suitcase, sun, moon, snow, coffee
 *                 time      Only for confirmed times (leave out otherwise)
 *                 optional  true to show an "optional" tag
 *   main      The highlighted family activity (or null). Fields:
 *                 title, icon, when, description, prompts (optional list)
 */
window.ITINERARY = {
  intro: "Loose days, one anchor each. Nothing is timed except the drive north.",
  days: [
    {
      date: "2026-12-25",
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
      title: "Vision & Intention",
      theme: "Slow down, reflect and look ahead",
      stay: "Northport A-frame",
      activities: [
        { icon: "coffee", text: "Slow breakfast" },
        { icon: "book", text: "Reading, journaling and independent time" },
        { icon: "compass", text: "Outdoor adventure", optional: true }
      ],
      main: {
        title: "Family Intention Setting & 2027 Visioning",
        icon: "sparkle",
        when: "Evening",
        description: "Share reflections on 2026 and hopes for 2027, as a family and individually.",
        prompts: [
          "What was meaningful this year?",
          "What are we learning?",
          "What do we want more of next year?",
          "How can we support each other?",
          "What family stories should we preserve?"
        ]
      }
    },
    {
      date: "2026-12-29",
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
        description: "Board games, cards and brownies with ice cream after the final dinner."
      }
    },
    {
      date: "2026-12-30",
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
