/*
 * GROCERIES — edit this file to change the shopping list.
 *
 * Quantities are for 4 adults, covering the A-frame meals:
 * Dec 27 dinner + movie night, Dec 28–29 (all meals + dessert),
 * Dec 30 breakfast and leftover wraps for the road.
 * Shared ingredients are consolidated (e.g. one chicken buy for 3 meals).
 *
 * Each item needs a unique, stable `id`: checkbox progress is saved per
 * device under that id. Change an id and that item resets to unchecked.
 *   name   What to buy
 *   qty    How much
 *   for    Which meals use it (shown small)
 *   check  true = check the cabin / bring from home before buying
 */
window.GROCERIES = {
  shopping: "Meijer, Traverse City · Dec 27",
  note: "For 4 adults, 9 meals at the A-frame plus treats.",
  categories: [
    {
      id: "protein-dairy",
      name: "Protein & dairy",
      items: [
        { id: "eggs", name: "Large eggs", qty: "3 dozen", for: "Breakfasts, French toast, pancakes, breading, brownies" },
        { id: "chicken", name: "Boneless chicken breasts", qty: "6 lb", for: "Caesar wraps, chicken parm, Mediterranean bowls" },
        { id: "salmon", name: "Salmon fillet", qty: "2 lb", for: "Dec 29 dinner" },
        { id: "milk", name: "Whole milk", qty: "1 gallon", for: "Pancakes, French toast, hot chocolate, coffee" },
        { id: "cream", name: "Heavy cream", qty: "1 pint", for: "Creamy tomato pasta" },
        { id: "butter", name: "Butter", qty: "1 lb", for: "Garlic bread, pancakes, French toast, eggs" },
        { id: "parmesan", name: "Parmesan, grated or wedge", qty: "12 oz", for: "Pasta, Caesar salads, chicken parm" },
        { id: "mozzarella", name: "Shredded mozzarella", qty: "8 oz", for: "Chicken parm" },
        { id: "feta", name: "Feta crumbles", qty: "6 oz", for: "Mediterranean bowls" },
        { id: "hummus", name: "Hummus", qty: "10 oz", for: "Mediterranean bowls, snacking" },
        { id: "ice-cream", name: "Vanilla ice cream", qty: "1.5 qt", for: "Brownies and ice cream" }
      ]
    },
    {
      id: "bread-pantry",
      name: "Bread & pantry",
      items: [
        { id: "italian-loaf", name: "Large Italian or sourdough loaf", qty: "1", for: "Garlic bread, then avocado toast" },
        { id: "brioche", name: "Brioche loaf", qty: "1", for: "French toast" },
        { id: "tortillas", name: "Large flour tortillas (10\")", qty: "8-pack", for: "4 wraps for lunch + 4 for the road" },
        { id: "short-pasta", name: "Rigatoni or penne", qty: "1 lb", for: "Creamy tomato pasta" },
        { id: "spaghetti", name: "Spaghetti", qty: "1 lb", for: "Chicken parm night" },
        { id: "marinara", name: "Marinara sauce (24 oz jars)", qty: "3 jars", for: "1 for tomato pasta, 2 for chicken parm & spaghetti" },
        { id: "pancake-mix", name: "Pancake mix", qty: "1 box", for: "Dec 28 breakfast" },
        { id: "maple-syrup", name: "Maple syrup", qty: "12 oz", for: "Pancakes, French toast" },
        { id: "breadcrumbs", name: "Panko or Italian breadcrumbs", qty: "1 canister", for: "Chicken parm" },
        { id: "rice", name: "Rice or quinoa", qty: "1 lb", for: "Mediterranean bowls" },
        { id: "caesar-dressing", name: "Caesar dressing", qty: "2 bottles", for: "Salad, wraps, side salad" },
        { id: "croutons", name: "Croutons", qty: "1 bag", for: "Caesar salads" },
        { id: "olives", name: "Kalamata olives", qty: "1 small jar", for: "Mediterranean bowls" },
        { id: "brownie-mix", name: "Brownie mix, family size", qty: "1 box", for: "Game night dessert" },
        { id: "olive-oil", name: "Olive oil", qty: "16 oz", for: "Roasting, garlic bread, bowls", check: true },
        { id: "neutral-oil", name: "Vegetable oil, small bottle", qty: "1", for: "Brownies, pancakes", check: true },
        { id: "spices", name: "Salt, pepper, garlic powder, Italian seasoning, paprika, cinnamon", qty: "as needed", for: "Everything", check: true }
      ]
    },
    {
      id: "produce",
      name: "Fresh produce",
      items: [
        { id: "romaine", name: "Romaine hearts", qty: "6 (two 3-packs)", for: "3 Caesar meals + bowls" },
        { id: "garlic", name: "Garlic", qty: "2 heads", for: "Tomato pasta, garlic bread, chicken parm" },
        { id: "yellow-onion", name: "Yellow onion", qty: "1", for: "Tomato pasta" },
        { id: "red-onion", name: "Red onion", qty: "1", for: "Mediterranean bowls, salad" },
        { id: "lemons", name: "Lemons", qty: "4", for: "Salmon, bowls, Caesar" },
        { id: "cherry-tomatoes", name: "Cherry tomatoes", qty: "2 pints", for: "Bowls, side salad" },
        { id: "cucumbers", name: "Cucumbers", qty: "2", for: "Mediterranean bowls" },
        { id: "parsley", name: "Fresh parsley", qty: "1 bunch", for: "Pasta, salmon, bowls" },
        { id: "potatoes", name: "Baby or Yukon Gold potatoes", qty: "3 lb", for: "Crispy potatoes" },
        { id: "broccoli", name: "Broccoli crowns", qty: "1.5 lb", for: "Roasted vegetables" },
        { id: "carrots", name: "Carrots", qty: "1 lb", for: "Roasted vegetables, snacking" },
        { id: "avocados", name: "Avocados (buy firm)", qty: "4", for: "Avocado toast on Dec 30" },
        { id: "strawberries", name: "Strawberries", qty: "1 lb", for: "Pancakes, French toast" },
        { id: "blueberries", name: "Blueberries", qty: "2 pints", for: "Pancakes, French toast, Dec 30" },
        { id: "bananas", name: "Bananas", qty: "1 bunch", for: "Breakfast fruit" },
        { id: "clementines", name: "Clementines", qty: "1 bag (2–3 lb)", for: "Breakfast fruit, snacks" }
      ]
    },
    {
      id: "snacks-drinks",
      name: "Snacks & drinks",
      items: [
        { id: "popcorn", name: "Microwave popcorn", qty: "1 box", for: "Movie night" },
        { id: "cookies", name: "Cookies", qty: "1 dozen", for: "Movie night" },
        { id: "hot-chocolate", name: "Hot chocolate mix", qty: "1 box (8+)", for: "Movie night, cozy evenings" },
        { id: "marshmallows", name: "Mini marshmallows", qty: "1 bag", for: "Hot chocolate" },
        { id: "coffee", name: "Coffee", qty: "12 oz bag", for: "Mornings", check: true },
        { id: "tea", name: "Tea assortment", qty: "1 box", for: "Evenings", check: true },
        { id: "orange-juice", name: "Orange juice", qty: "52 oz", for: "Breakfasts" },
        { id: "sparkling-water", name: "Sparkling water", qty: "12-pack", for: "All week" },
        { id: "road-snacks", name: "Road snacks (trail mix, chips)", qty: "2 bags", for: "Drive home" }
      ]
    },
    {
      id: "essentials",
      name: "Other essentials",
      items: [
        { id: "zip-bags", name: "Gallon zip-top bags", qty: "1 box", for: "Road wraps, leftovers" },
        { id: "foil", name: "Foil and parchment", qty: "1 roll each", for: "Roasting, brownies", check: true },
        { id: "paper-towels", name: "Paper towels", qty: "2 rolls", for: "Kitchen", check: true },
        { id: "dish-soap", name: "Dish soap and sponge", qty: "1 each", for: "Cleanup", check: true },
        { id: "dishwasher-pods", name: "Dishwasher pods", qty: "1 small pack", for: "Cleanup", check: true },
        { id: "trash-bags", name: "Trash bags", qty: "1 box", for: "Kitchen", check: true },
        { id: "cooking-spray", name: "Cooking spray", qty: "1 can", for: "Pancakes, roasting pans", check: true },
        { id: "cooler", name: "Cooler bag + ice packs (bring from home)", qty: "1", for: "Leftover wraps on the drive" }
      ]
    }
  ]
};
