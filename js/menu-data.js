/* ==========================================================================
   MENU: add, remove or edit dishes here. The menu page and the
   "Featured dishes" section on the homepage are built from this list.

   Each dish:
     name, description
     prices:    one or more sizes, each written as ["Size", "$price"]
     category:  must match one of the category ids below
     featured:  true to show it on the homepage (up to 6 dishes)
     orderUrl:  optional link straight to this dish on Hotplate. Without it,
                Order Now opens your main Hotplate page. Update or remove it
                if the dish's Hotplate link changes (e.g. with a new drop).
     image:     optional photo, e.g. "images/menu/jollof-rice.jpg".
                Leave it out until you have a real photo of that dish.
     tags:      optional labels, e.g. "Spicy", "Popular"
   Keep prices the same as in your Hotplate store: customers pay what
   Hotplate shows.
   ========================================================================== */

window.MENU_CATEGORIES = [
  { id: "rice", name: "Rice & Pasta" },
  { id: "stews", name: "Soups & Stews" },
  { id: "meat", name: "Meat & Fish" },
  { id: "sides", name: "Sides & Shawarma" },
];

window.MENU_ITEMS = [
  // ---- Rice & Pasta ---------------------------------------------------
  {
    name: "Jollof Rice",
    description: "The party favorite. Smoky, rich, deep red rice with bold Nigerian flavor in every spoonful.",
    prices: [["Half pan", "$70"], ["Full pan", "$140"]],
    category: "rice",
    featured: true,
  },
  {
    name: "Fried Rice",
    description: "Colorful, savory Nigerian-style fried rice that belongs on every party table.",
    prices: [["Half pan", "$75"], ["Full pan", "$145"]],
    category: "rice",
  },
  {
    name: "Spaghetti Tray",
    description: "Saucy, well-seasoned spaghetti that kids and adults both go back for.",
    prices: [["Half pan", "$60"], ["Full pan", "$110"]],
    category: "rice",
  },
  {
    name: "Alfredo Pasta Tray",
    description: "Pasta coated in a rich, creamy Alfredo sauce. Pure comfort by the tray.",
    prices: [["Half pan", "$60"], ["Full pan", "$120"]],
    category: "rice",
  },

  // ---- Soups & Stews --------------------------------------------------
  {
    name: "Efo Riro",
    description: "Rich Yoruba-style spinach stew, slow-simmered in a savory pepper base.",
    prices: [["Half pan", "$160"], ["Full pan", "$300"]],
    category: "stews",
  },
  {
    name: "Egusi",
    description: "Hearty, nutty melon seed soup with deep traditional flavor. Made for swallow.",
    prices: [["Half pan", "$170"], ["Full pan", "$330"]],
    category: "stews",
    featured: true,
  },
  {
    name: "Assorted Meat Stew",
    description: "A mix of assorted meats simmered in a bold, peppery tomato stew.",
    prices: [["Half pan", "$160"], ["Full pan", "$270"]],
    category: "stews",
  },
  {
    name: "Beef or Chicken Stew",
    description: "Classic Nigerian red stew with your choice of beef or chicken.",
    prices: [["Half pan", "$100"], ["Full pan", "$220"]],
    category: "stews",
  },
  {
    name: "Plain Stew",
    description: "Our classic Nigerian red stew without meat pieces, ready to pour over rice, yam or anything you like.",
    prices: [["Half pan", "$60"], ["Full pan", "$105"]],
    category: "stews",
  },
  {
    name: "Goat Meat Stew",
    description: "Tender goat meat in a rich, spicy stew that tastes like a celebration.",
    prices: [["Half pan", "$160"], ["Full pan", "$300"]],
    category: "stews",
  },
  {
    name: "Ayamase Stew",
    description: "The famous green pepper \"designer stew.\" Bold, spicy and unforgettable over white rice.",
    prices: [["Half pan", "$150"], ["Full pan", "$300"]],
    category: "stews",
    featured: true,
  },

  // ---- Meat & Fish ----------------------------------------------------
  {
    name: "Turkey Tray",
    description: "Juicy, well-seasoned turkey, cooked until golden and full of flavor.",
    prices: [["Half pan", "$100"], ["Full pan", "$250"]],
    category: "meat",
  },
  {
    name: "Chicken Tray",
    description: "Juicy, golden chicken seasoned the Nigerian way. An easy crowd-pleaser.",
    prices: [["Half pan", "$40"], ["Full pan", "$90"]],
    category: "meat",
  },
  {
    name: "Salmon Tray",
    description: "Tender, flaky salmon with a bold, savory seasoning.",
    prices: [["Half pan", "$140"], ["Full pan", "$250"]],
    category: "meat",
    featured: true,
  },
  {
    name: "Suya Tray",
    description: "Smoky, spicy grilled suya with that true street-side Nigerian kick.",
    prices: [["Half pan", "$50"], ["Full pan", "$100"]],
    category: "meat",
    featured: true,
  },

  // ---- Sides & Shawarma -----------------------------------------------
  {
    name: "Plantain Tray",
    description: "Sweet, golden fried plantain with soft centers and caramelized edges.",
    prices: [["Half pan", "$40"], ["Full pan", "$65"]],
    category: "sides",
  },
  {
    name: "Gizdodo Tray",
    description: "Gizzard and sweet fried plantain tossed together in a bold pepper sauce.",
    prices: [["Half pan", "$90"], ["Full pan", "$140"]],
    category: "sides",
    featured: true,
  },
  {
    name: "Coleslaw Tray",
    description: "Cool, creamy and crunchy. The perfect partner for rice and grilled meats.",
    prices: [["Tray", "$60"]],
    category: "sides",
  },
  {
    name: "Shawarma",
    description: "Warm, loaded and full of flavor, wrapped up and ready to eat. Priced per wrap.",
    prices: [["Each", "$20"]],
    category: "sides",
  },
];
