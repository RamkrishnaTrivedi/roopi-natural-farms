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

### Contact details, forms, Google Maps
Open `assets/js/config.js` in Notepad or VS Code:
- `formsOn`: master switch. `true` = forms work, `false` = forms off (visitors see "coming soon"; the rest of the site is unchanged). You can also put `//` in front of the `formEndpoint` line to switch off, and remove it to switch on.
- `formEndpoint`: your Formspree address. Both the contact form and the farm-visit popup send e-mail to the farm through it. Set to `""` to switch both forms off (a "coming soon" notice appears instead).
- `email`: optional public e-mail shown on the Contact page. Empty = hidden.
- `websiteUrl`, `googleMapsUrl` ("Get Directions" button), `googleMapsEmbedUrl` (map on the Contact page: Google Maps > Share > Embed a map, copy the address inside `src="..."`).
No phone number or WhatsApp is used anywhere on the site.

### Keeping the form address safe
A static website cannot hide the Formspree address: any visitor can see it in the page code. That is normal and it can only be used to send a message to your inbox. To limit misuse, in your Formspree dashboard open the form's Settings and (1) restrict it to your website domain if your plan allows, (2) keep Formspree's spam filtering and e-mail notifications on. **reCAPTCHA must be turned OFF in the form's settings**, otherwise Formspree refuses messages sent from the pages with the error "reCAPTCHA must be disabled" (this site sends the form without leaving the page). The site has its own protection instead: a hidden spam-trap field, a 20-second brake against double sending, and a Content-Security-Policy that allows data to be sent only to Formspree.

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
Both forms send an e-mail to the farm through Formspree. The visitor sees "sent" only when Formspree accepts it. A visit request is never a confirmed booking: the farm owner replies by e-mail to approve it.

## Please check before going live
- Product names and descriptions (Desi Ghee, Chana Dal and Moringa Leaf Powder were
  named from the pictures). The text avoids "organic", "chemical-free" and health claims
  on purpose. Only add those if you can prove them.
- The farm and product pictures carry "Gemini_Generated" file names, so they look AI-made.
  Customers may expect real photos of what they buy; consider replacing them with your own.
- Send one test enquiry and one test visit request, and check they reach your Gmail (also look in Spam).
- Replace the temporary map pin with the real farm location.

## Later
Prices, stock, online ordering, customer accounts and a database can be added later;
the product list and config file are already separated for that.

## Look and feel (added later)
- Fonts are stored in `assets/fonts/` (Playfair Display, DM Sans, Cormorant Garamond; SIL Open Font License). Nothing is loaded from Google.
- The scrolling band under the hero is the `.marquee` block in `index.html`. Edit the words there (the list appears twice; change both).
- Floating leaves, the hero zoom and the water ripples are decoration only and switch off for visitors who set "reduce motion" on their device.
