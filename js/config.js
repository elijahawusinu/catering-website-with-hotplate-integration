/* ==========================================================================
   SITE SETTINGS: edit this file to make the website yours.
   Every "Order Now" button, Instagram link, phone number and email address
   on every page is filled in from the values below.
   ========================================================================== */

window.SITE_CONFIG = {
  /* ---- Business basics ---------------------------------------------- */
  businessName: "eatwithkorede",
  tagline: "Fresh, made-from-scratch food for every occasion",
  city: "Baltimore & Bowie, MD",          // shown in the footer
  serviceArea: "Baltimore, Bowie & surrounding areas",   // shown on the contact page

  /* ---- ORDERING: your Hotplate storefront ----------------------------
     Paste the full link to your Hotplate storefront here. Every
     "Order Now" button on the site will send customers to it, where they
     choose items, pick a pickup or delivery time and pay.
     Example: "https://www.hotplate.com/yourstorename"                    */
  hotplateUrl: "https://www.hotplate.com/eatwithkorede",

  /* The Order Now button on each dish opens this page, which lists all your
     dishes. The link belongs to your current Hotplate drop: if you start a
     new drop, paste its link here. Leave "" to use hotplateUrl instead.    */
  hotplateMenuUrl: "https://www.hotplate.com/eatwithkorede/1226cab5-0fea-4e2a-a523-e6d4fc4e103c",
  openOrderLinksInNewTab: true,

  /* ---- Contact -------------------------------------------------------- */
  phone: "(240) 854-8709",
  email: "chefkorede@aol.com",
  hours: [
    ["Monday – Sunday", "Open 24 hours"],
  ],

  /* ---- Instagram -------------------------------------------------------
     handle:        your username, without the @.
     posts:         OPTIONAL. Paste links to specific posts or reels to show
                    them as same-size pictures that open the post, e.g.
                    ["https://www.instagram.com/p/ABC123xyz/",
                     "https://www.instagram.com/reel/DEF456uvw/"]
     widgetEmbedUrl OPTIONAL. If you use a free feed widget such as
                    LightWidget or SnapWidget, paste its iframe URL here and
                    your latest posts will update automatically.
     If both are empty, the site shows a photo grid that links to your
     profile.                                                             */
  instagram: {
    handle: "eatwithkorede",
    posts: [
      "https://www.instagram.com/reel/DZTEieHPNgw/",
      "https://www.instagram.com/p/DXsaO2FCUhB/",
      "https://www.instagram.com/p/DZIiM3LiZR-/",
    ],
    widgetEmbedUrl: "",
  },

  /* ---- Other social profiles (leave "" to hide the icon) -------------- */
  facebookUrl: "",
  tiktokUrl: "",
};
