# Roopi Natural Farms - Website

Nurtured by Nature, Grown with Care.

A static website (HTML + CSS + JavaScript only). No server, database or paid service.
Works on GitHub Pages and any normal web host.

## Files

```
index.html  products.html  about.html  contact.html
assets/
  css/style.css        all colours, fonts and layout
  js/config.js         YOUR SETTINGS (phone, WhatsApp, email, map, time slots)
  js/products.js       YOUR PRODUCT LIST
  js/main.js           menu, header/footer, gallery, WhatsApp helper
  js/booking.js        farm visit pop-up
  images/logo.png  hero.jpg
  images/farm/farm-01..04.jpg
  images/products/product-01..08.jpg
```

Open `index.html` by double-clicking to preview it on your computer.
Keep the folder structure exactly as it is when you upload.

## How to update things

### Contact details, WhatsApp, e-mail, website, Google Maps
Open `assets/js/config.js` in Notepad or VS Code and fill in the quotes:
- `phone`: currently empty on purpose. While empty, the site shows `phoneMask` (`**********`) instead and no call links. Put your real number in `phone` to show it everywhere.
- `websiteUrl`: already set to the GitHub Pages address.
- `googleMapsUrl`: powers the "Get Directions" button (Maps > Share > Copy link).
- `googleMapsEmbedUrl`: powers the map on the Contact page. In Google Maps press
  Share > Embed a map, copy the address inside `src="..."` and paste it here.
  The current pin is a temporary location ("ROOP VILA BARODA").
- `whatsappNumber`: digits only with country code, e.g. `"919876543210"`. **Currently empty on purpose.**
- `email`: currently empty.

### What happens while WhatsApp / e-mail are empty
- Product buttons say "Enquire" and go to the Contact page.
- The Book a Farm Visit popup says requests open soon and offers a Call button.
- The contact form is replaced by a "coming soon" notice with a Call button.
- The WhatsApp and E-mail cards are hidden.
Fill in `whatsappNumber` and everything switches on by itself: the booking form,
the contact form and the WhatsApp buttons (a visitor must still press Send in WhatsApp).
The contact form already has a hidden spam-trap field. A "human check" (Cloudflare
Turnstile) and e-mail delivery (Web3Forms or Formspree) can be added later.

### Farm visit time slots and purposes
In `config.js`, edit `visitTimeSlots` and `visitPurposes`. One line per item. Save.

### Products
In `assets/js/products.js`, each product is one block. Change the text, or copy a
block to add a product, or delete a block to remove one. Set `featured: true` on
four products to show them on the homepage. Set `status` to `available`,
`growing`, `soon`, `unavailable` or `enquire`, and add `season: "Dec to Feb"` when
you are sure. Empty `season` shows nothing.
`price`, `stock`, `harvestDate` and `category` are reserved for later.

### Images
- Replace a file in `assets/images/...` with a new one of the **same name**
  (e.g. new `product-03.jpg`). Easy and safe.
- Aim for JPG, about 800 px (products) or 1200 px wide (farm photos), under 300 KB.
  squoosh.app shrinks pictures for free.
- Describe each new picture in its `alt` text (in `products.js`, or in the HTML for farm photos).
- Hero picture: `assets/images/hero-bg.jpeg`, chosen in `config.js` (`heroImage`).
  Use a larger picture (about 2400 px wide) for a sharper look.
- Gallery and crop photos are in `assets/images/gallery/`. The Mustard card still uses an illustration.
- These pictures are AI-generated and labelled "illustrative" on the site. Replace them with real photos
  of the farm using the same file names, then remove the notes (`img-note` in index.html, `f-note` in main.js).

### Wording
Page text is plain HTML in each page. Press Ctrl+F, find the sentence, edit it.

## Publishing on GitHub Pages
1. Create a repository, upload everything (keep the folders).
2. Settings > Pages > Deploy from a branch > `main` / root > Save.
3. After a minute your site is at `https://USERNAME.github.io/REPOSITORY/`.
All links are relative, so it works inside a repository sub-folder.

## How booking and enquiries work
Visit requests and enquiries open **WhatsApp with a ready-typed message**. The
visitor must press Send there. The website cannot know whether they did, so it never
says a request was received or a visit confirmed. You approve visits by replying on WhatsApp.
If WhatsApp cannot open, the visitor can copy the message instead.

## Please check before going live
- Product names and descriptions (Desi Ghee, Chana Dal and Moringa Leaf Powder were
  named from the pictures). The text avoids "organic", "chemical-free" and health claims
  on purpose. Only add those if you can prove them.
- The farm and product pictures carry "Gemini_Generated" file names, so they look AI-made.
  Customers may expect real photos of what they buy; consider replacing them with your own.
- When ready, add your WhatsApp number and test one request on your phone.
- Replace the temporary map pin with the real farm location.

## Later
Prices, stock, online ordering, customer accounts and a database can be added later;
the product list and config file are already separated for that.
