/*
 * MEALS — edit this file to change the menu or assign cooks.
 *
 * Each day:
 *   date     "YYYY-MM-DD"
 *   where    Where we eat that day
 *   photo    Image in images/food/ (or null), photoAlt describes it
 *   evening  Optional label linking the day to a main family evening
 *   meals    breakfast / lunch / dinner / dessert (leave one out to hide it)
 *              dish         What we eat
 *              place        Where (e.g. "Crystal Mountain"); leave out at the cabin
 *              eatingOut    true for restaurants/resort (hides cook + cleanup)
 *              cookingLead  Who leads cooking: a name, or "TBD"
 *              cleanup      Who cleans up: a name, or "TBD"
 */
window.MEALS = {
  intro: "Simple, shared cooking at the A-frame. Resort meals on Christmas weekend.",
  days: [
    {
      date: "2026-12-25",
      where: "On the road & Crystal Mountain",
      photo: "images/food/resort-lodge.jpg",
      photoAlt: "Warm lodge interior with a large fireplace",
      meals: {
        breakfast: { dish: "Breakfast at home", place: "Rochester Hills", eatingOut: true },
        lunch: { dish: "Lunch stop while charging", place: "Cadillac", eatingOut: true },
        dinner: { dish: "Christmas dinner", place: "Crystal Mountain", eatingOut: true }
      }
    },
    {
      date: "2026-12-26",
      where: "Crystal Mountain",
      photo: "images/food/mountain-view.jpg",
      photoAlt: "Cozy lodge room overlooking a snowy mountain slope",
      meals: {
        breakfast: { dish: "Breakfast at the resort", place: "Crystal Mountain", eatingOut: true },
        lunch: { dish: "Lunch on the mountain", place: "Crystal Mountain", eatingOut: true },
        dinner: { dish: "Dinner at the resort", place: "Crystal Mountain", eatingOut: true }
      }
    },
    {
      date: "2026-12-27",
      where: "Crystal Mountain → A-frame",
      evening: "Movie Night",
      photo: "images/food/tomato-pasta.jpg",
      photoAlt: "Pasta in tomato sauce cooking in a pan",
      treatPhoto: "images/food/movie-night-cocoa.jpg",
      treatPhotoAlt: "Hot chocolate with marshmallows and cookies",
      meals: {
        breakfast: { dish: "Breakfast at the resort", place: "Crystal Mountain", eatingOut: true },
        lunch: { dish: "Lunch on the road", place: "Traverse City", eatingOut: true },
        dinner: {
          dish: "Creamy tomato pasta, garlic bread and Caesar salad",
          cookingLead: "TBD",
          cleanup: "TBD"
        },
        dessert: {
          dish: "Movie night: popcorn, cookies and hot chocolate",
          cookingLead: "TBD",
          cleanup: "TBD"
        }
      }
    },
    {
      date: "2026-12-28",
      where: "A-frame",
      evening: "Intention Setting",
      photo: "images/food/spaghetti.jpg",
      photoAlt: "Spaghetti with tomato sauce and basil",
      meals: {
        breakfast: {
          dish: "Pancakes, scrambled eggs and berries",
          cookingLead: "TBD",
          cleanup: "TBD"
        },
        lunch: {
          dish: "Chicken Caesar wraps (make extra for the drive home)",
          cookingLead: "TBD",
          cleanup: "TBD"
        },
        dinner: {
          dish: "Chicken parmesan, spaghetti and salad",
          cookingLead: "The siblings",
          cleanup: "TBD"
        }
      }
    },
    {
      date: "2026-12-29",
      where: "A-frame",
      evening: "Game Night",
      photo: "images/food/roast-fish-potatoes.jpg",
      photoAlt: "Roasted fish with lemon, crispy potatoes and vegetables",
      treatPhoto: "images/food/brownies.jpg",
      treatPhotoAlt: "Tray of brownies",
      meals: {
        breakfast: {
          dish: "Brioche French toast, eggs and fruit",
          cookingLead: "TBD",
          cleanup: "TBD"
        },
        lunch: {
          dish: "Mediterranean chicken salad bowls",
          cookingLead: "TBD",
          cleanup: "TBD"
        },
        dinner: {
          dish: "Roasted salmon, crispy potatoes and roasted vegetables",
          cookingLead: "TBD",
          cleanup: "TBD"
        },
        dessert: {
          dish: "Brownies and ice cream",
          cookingLead: "TBD",
          cleanup: "TBD"
        }
      }
    },
    {
      date: "2026-12-30",
      where: "A-frame → home",
      photo: "images/food/avocado-toast.jpg",
      photoAlt: "Avocado toast topped with eggs",
      meals: {
        breakfast: {
          dish: "Eggs, avocado toast and leftover fruit",
          cookingLead: "TBD",
          cleanup: "TBD"
        },
        lunch: { dish: "Leftover chicken Caesar wraps for the road", place: "In the car", eatingOut: true }
      }
    }
  ]
};
