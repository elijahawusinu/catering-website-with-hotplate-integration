/* ==========================================================================
   MENU: add, remove or edit dishes here. The menu page and the
   "Featured dishes" section on the homepage are built from this list.

   Each dish:
     name, description, price (text, so "$45" or "$12 / person" both work)
     category:  must match one of the category ids below
     image:     path to a photo in /images/menu/ (overwrite the sample files
                with your own photos using the same names, or add new ones)
     tags:      optional labels, e.g. "Vegan", "Gluten-free", "Spicy", "Popular"
     featured:  true to show it on the homepage
   Prices are a guide: customers pay the prices set in your Hotplate store.
   ========================================================================== */

window.MENU_CATEGORIES = [
  { id: "trays",    name: "Party Trays" },
  { id: "mains",    name: "Mains" },
  { id: "sides",    name: "Sides & Salads" },
  { id: "small",    name: "Small Bites" },
  { id: "desserts", name: "Desserts" },
  { id: "drinks",   name: "Drinks" },
];

window.MENU_ITEMS = [
  // ---- Party trays -----------------------------------------------------
  {
    name: "Signature Rice Party Tray",
    description: "Smoky, slow-cooked seasoned rice with sweet peppers. Half tray serves 10–12.",
    price: "$85",
    category: "trays",
    image: "images/menu/rice-tray.jpg",
    tags: ["Popular"],
    featured: true,
  },
  {
    name: "Grilled Chicken Tray",
    description: "Marinated overnight in our house spice blend, flame-grilled and glazed. 24 pieces.",
    price: "$110",
    category: "trays",
    image: "images/menu/grilled-chicken.jpg",
    tags: ["Gluten-free"],
    featured: true,
  },
  {
    name: "Garden Pasta Tray",
    description: "Penne in a roasted tomato and basil sauce with seasonal vegetables. Serves 10–12.",
    price: "$70",
    category: "trays",
    image: "images/menu/pasta-tray.jpg",
    tags: ["Vegetarian"],
  },

  // ---- Mains -----------------------------------------------------------
  {
    name: "Herb-Roasted Salmon",
    description: "Citrus and dill roasted salmon fillet with lemon butter sauce.",
    price: "$24",
    category: "mains",
    image: "images/menu/salmon.jpg",
    tags: ["Gluten-free"],
    featured: true,
  },
  {
    name: "Braised Beef Stew",
    description: "Tender beef slow-braised in a rich tomato and pepper sauce. Comfort in a bowl.",
    price: "$19",
    category: "mains",
    image: "images/menu/beef-stew.jpg",
    tags: ["Spicy"],
  },
  {
    name: "Coconut Vegetable Curry",
    description: "Seasonal vegetables and chickpeas simmered in a fragrant coconut curry.",
    price: "$16",
    category: "mains",
    image: "images/menu/veg-curry.jpg",
    tags: ["Vegan", "Gluten-free"],
  },

  // ---- Sides & salads --------------------------------------------------
  {
    name: "Sweet Fried Plantains",
    description: "Ripe plantains, caramelised golden and finished with flaky sea salt.",
    price: "$8",
    category: "sides",
    image: "images/menu/plantains.jpg",
    tags: ["Vegan", "Popular"],
    featured: true,
  },
  {
    name: "Market Green Salad",
    description: "Crisp greens, cucumber, cherry tomato and herbs with house vinaigrette.",
    price: "$9",
    category: "sides",
    image: "images/menu/green-salad.jpg",
    tags: ["Vegan"],
  },
  {
    name: "Creamy Coleslaw",
    description: "Classic crunchy slaw with a light, tangy dressing.",
    price: "$6",
    category: "sides",
    image: "images/menu/coleslaw.jpg",
    tags: ["Vegetarian"],
  },

  // ---- Small bites -----------------------------------------------------
  {
    name: "Mini Meat Pies (12)",
    description: "Flaky, buttery pastry filled with spiced minced beef and potato.",
    price: "$30",
    category: "small",
    image: "images/menu/meat-pies.jpg",
    tags: ["Popular"],
    featured: true,
  },
  {
    name: "Spiced Beef Skewers (12)",
    description: "Thin-sliced beef rubbed with peanut-chilli spice, grilled to order.",
    price: "$36",
    category: "small",
    image: "images/menu/skewers.jpg",
    tags: ["Spicy"],
  },
  {
    name: "Spring Rolls (20)",
    description: "Crispy vegetable spring rolls with sweet chilli dipping sauce.",
    price: "$28",
    category: "small",
    image: "images/menu/spring-rolls.jpg",
    tags: ["Vegetarian"],
  },

  // ---- Desserts --------------------------------------------------------
  {
    name: "Sugar Doughnut Bites (24)",
    description: "Soft, golden doughnut bites tossed in cinnamon sugar. Impossible to eat just one.",
    price: "$18",
    category: "desserts",
    image: "images/menu/dough-bites.jpg",
    tags: ["Vegetarian", "Popular"],
    featured: true,
  },
  {
    name: "Celebration Sheet Cake",
    description: "Vanilla or chocolate sponge with buttercream. Serves 24. Message included.",
    price: "$65",
    category: "desserts",
    image: "images/menu/cake.jpg",
    tags: ["Vegetarian"],
  },

  // ---- Drinks ----------------------------------------------------------
  {
    name: "Hibiscus Iced Tea (1 gal)",
    description: "Chilled hibiscus infusion with ginger, pineapple and mint.",
    price: "$22",
    category: "drinks",
    image: "images/menu/hibiscus.jpg",
    tags: ["Vegan"],
  },
  {
    name: "Fresh Lemonade (1 gal)",
    description: "Hand-squeezed lemons, lightly sweetened.",
    price: "$20",
    category: "drinks",
    image: "images/menu/lemonade.jpg",
    tags: ["Vegan"],
  },
];
