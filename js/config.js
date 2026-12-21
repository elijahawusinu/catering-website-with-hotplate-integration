/* ==========================================================================
   SITE SETTINGS: edit this file to make the website yours.
   Every "Order Now" button, Instagram link, phone number and email address
   on every page is filled in from the values below.
   ========================================================================== */

window.SITE_CONFIG = {
  /* ---- Business basics ---------------------------------------------- */
  businessName: "Savor & Spice Catering",
  tagline: "Fresh, made-from-scratch food for every occasion",
  city: "Your City",                      // shown in the footer and contact page
  serviceArea: "Your City & surrounding areas (within 30 miles)",

  /* ---- ORDERING: your Hotplate storefront ----------------------------
     Paste the full link to your Hotplate storefront here. Every
     "Order Now" button on the site will send customers to it, where they
     choose items, pick a pickup or delivery time and pay.
     Example: "https://www.hotplate.com/yourstorename"                    */
  hotplateUrl: "https://www.hotplate.com/YOUR-STOREFRONT",
  openOrderLinksInNewTab: true,

  /* ---- Contact -------------------------------------------------------- */
  phone: "(555) 123-4567",
  email: "hello@example.com",
  hours: [
    ["Monday – Friday", "9:00 am – 7:00 pm"],
    ["Saturday", "10:00 am – 6:00 pm"],
    ["Sunday", "Events only"],
  ],

  /* ---- Instagram -------------------------------------------------------
     handle:        your username, without the @.
     posts:         OPTIONAL. Paste links to specific posts or reels to show
                    them as live Instagram embeds, e.g.
                    ["https://www.instagram.com/p/ABC123xyz/",
                     "https://www.instagram.com/reel/DEF456uvw/"]
     widgetEmbedUrl OPTIONAL. If you use a free feed widget such as
                    LightWidget or SnapWidget, paste its iframe URL here and
                    your latest posts will update automatically.
     If both are empty, the site shows a photo grid that links to your
     profile.                                                             */
  instagram: {
    handle: "yourhandle",
    posts: [],
    widgetEmbedUrl: "",
  },

  /* ---- Other social profiles (leave "" to hide the icon) -------------- */
  facebookUrl: "",
  tiktokUrl: "",
};
