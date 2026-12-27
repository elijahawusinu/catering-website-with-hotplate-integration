# Catering Website with Hotplate Integration

![Homepage preview](docs/preview.png)

A fast, mobile-friendly website for a catering business. It's plain HTML, CSS and JavaScript with no build step, server or database, so it's ready to deploy on Netlify as-is.

**Pages:** Home · Menu · Catering · Gallery · Contact (with quote form) · Thank-you · 404

**Features**
- Every **Order Now** button links to your **Hotplate** storefront, where customers order and pay.
- Menu built from one easy-to-edit list, with category filters.
- Food gallery with filters and a full-screen photo viewer (swipe on phones).
- Instagram section: live post embeds, an auto-updating feed widget, or a photo grid linking to your profile.
- Catering quote form handled by **Netlify Forms** (no backend needed). Submissions go to your Netlify dashboard and email.
- Sticky "Call / Order Now" bar on phones, accessible navigation, SEO meta tags, sitemap.

---

## 1. Make it yours (about 10 minutes)

### a) Business details, Hotplate & Instagram: `js/config.js`
Open `js/config.js` and fill in:

| Setting | What to put |
|---|---|
| `businessName`, `tagline`, `city`, `serviceArea` | Your business info |
| `hotplateUrl` | **Your Hotplate storefront link**, e.g. `https://www.hotplate.com/yourstore` |
| `hotplateMenuUrl` | Link to your current Hotplate drop, opened by the Order Now button on each dish. Update it if you start a new drop |
| `phone`, `email`, `hours` | Contact details and opening hours |
| `instagram.handle` | Your Instagram username (without @) |
| `facebookUrl`, `tiktokUrl` | Optional; leave `""` to hide |

That one file updates every page.

> If your Hotplate link ever changes, also update it in **`netlify.toml`**, which powers the short link `yoursite.com/order` (handy for your Instagram bio and flyers).

### b) Menu: `js/menu-data.js`
Each dish has a name, description, prices by size (half pan, full pan), a category, and an optional photo and tags. Set `featured: true` to show a dish on the homepage. Keep prices in step with your Hotplate store; customers pay what Hotplate shows.

### c) Photos: `images/`
The site ships with **illustrated sample images** labelled "Sample image: replace with your photo". To swap them, **save your photo over the sample file with the exact same name** (as a `.jpg`). No code changes needed.

| File | Used for | Suggested size |
|---|---|---|
| `images/hero.jpg` | Homepage arched photo (a photo of you with your food works great) | 920 × 1150 (portrait, 4:5) |
| `images/menu-hero.jpg`, `catering-hero.jpg`, `gallery-hero.jpg`, `contact-hero.jpg` | Page banners | 1920 × 720 |
| `images/about.jpg`, `images/catering-setup.jpg` | Story & "why choose us" photos | 1000 × 800 |
| `images/menu/*.jpg` | Dish photos (add the file, then set `image` on that dish in `js/menu-data.js`) | 800 × 600 (4:3) |
| `images/gallery/g01–g12.jpg` | Gallery & Instagram grid | any shape, ~900 px wide |
| `images/og-image.jpg` | Preview image when the link is shared | 1200 × 630 |

Tip: compress photos (e.g. with squoosh.app) so each is under ~300 KB; the site will load faster.
To add or remove gallery photos, edit `js/gallery-data.js`.

### d) Instagram options (in `js/config.js`)
1. **Simplest (default):** set `handle`. The site shows a 6-photo grid linking to your profile.
2. **Show real posts:** paste post or reel links into `posts`:
   `posts: ["https://www.instagram.com/p/ABC123/", "https://www.instagram.com/reel/XYZ789/"]`
3. **Auto-updating feed:** create a free widget at a service such as LightWidget or SnapWidget, copy its iframe URL into `widgetEmbedUrl`.

### e) Text & colours
Page text lives in the `.html` files; search for the words you want to change. The sample testimonials, stats (e.g. "500+ events") and package prices are **placeholders: replace them with your real numbers and reviews**.
Brand colours and fonts are at the top of `css/styles.css` (`--color-gold`, `--font-script`, etc.).

---

## 2. Deploy to Netlify

**Option A: Drag & drop (no account setup beyond sign-up)**
1. Go to **app.netlify.com/drop**.
2. Drag the whole `catering-website` folder (or the zip, unzipped) onto the page.
3. Your site is live at `something.netlify.app`. Rename it under *Site configuration → Change site name*.

**Option B: From GitHub (auto-deploys when you edit)**
1. Push this folder to a GitHub repository.
2. In Netlify: *Add new site → Import an existing project →* pick the repo.
3. Leave the build command empty and the publish directory as `.` (already set in `netlify.toml`). Deploy.

### After the first deploy
- **Quote form:** in Netlify go to *Forms*. If forms aren't detected, open *Site configuration → Forms*, enable form detection, then redeploy. Add an email notification under *Forms → Form notifications* so each quote request lands in your inbox.
- **Custom domain:** *Domain management → Add a domain*. HTTPS is automatic.
- **Sitemap:** the site is live at `eatwithkorede.netlify.app`. If you add a custom domain, replace that address in `sitemap.xml`, `robots.txt` and the `og:image` tags in each page.
- **Test ordering:** tap a few Order Now buttons on your phone and make sure they open your Hotplate store.

---

## File overview
```
index.html  menu.html  catering.html  gallery.html  contact.html  thank-you.html  404.html
css/styles.css        all styling (colours & fonts at the top)
js/config.js          ← your business details, Hotplate link, Instagram
js/menu-data.js       ← your dishes
js/gallery-data.js    ← your gallery photos
js/main.js            site behaviour (no need to edit)
images/               photos (replace the samples)
netlify.toml          Netlify settings, /order short link, clean URLs
```

To preview locally, open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.
