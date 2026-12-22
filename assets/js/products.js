/* =====================================================================
   ROOPI NATURAL FARMS - PRODUCT LIST
   Every product on the website comes from this list. To add, edit or
   remove a product, change it here. You never need to touch the HTML.

   FIELDS
   id          Short unique word, lowercase, no spaces (used internally).
   name        Product name shown on the card and in the WhatsApp message.
   image       Photo path. Put the photo in assets/images/products/.
   alt         Short description of the photo (for accessibility and Google).
   short       One or two friendly sentences.
   features    Short bullet points about the product.
   uses        Typical ways it is used in the kitchen.
   season      Harvest / availability season, for example "December to February".
               Leave "" until you are sure; nothing is shown if it is empty.
   status      One of:
                 "available"   -> Available Now
                 "growing"     -> Growing This Season
                 "soon"        -> Coming Soon
                 "unavailable" -> Currently Unavailable
                 "enquire"     -> Availability on request   (safe default)
   featured    true = also shown in "Fresh From Our Farms" on the homepage
               (keep exactly four featured products so the row looks balanced).

   READY FOR LATER (not shown on the site yet, so no fake information appears):
   price, stock, harvestDate, category.
   When you are ready, add real values and ask for the cards to display them.

   NOTE: Please check each name and description against what you really
   sell. The text below avoids claims such as "organic", "chemical-free"
   or health benefits on purpose. Only add those if you can prove them.
   ===================================================================== */
window.ROOPI_PRODUCTS = [
  {
    id: "mustard-oil",
    name: "Mustard Oil",
    image: "assets/images/products/product-01.jpg",
    alt: "Glass bottle of golden mustard oil beside a brass bowl of mustard seeds and yellow mustard flowers on a wooden table",
    short: "Golden mustard oil, a staple of traditional Indian kitchens, with a bold flavour and aroma.",
    features: ["Deep golden colour", "Strong, familiar mustard aroma", "Packed in a glass bottle"],
    uses: ["Tempering (tadka) and everyday cooking", "Pickles and chutneys", "Traditional regional dishes"],
    season: "", status: "enquire", featured: true,
    price: null, stock: null, harvestDate: null, category: "Oils"
  },
  {
    id: "moringa-powder",
    name: "Moringa Leaf Powder",
    image: "assets/images/products/product-02.jpg",
    alt: "Glass jar of green moringa leaf powder with a wooden spoon and fresh moringa leaves",
    short: "Fine green powder made from moringa leaves, easy to add to everyday home cooking.",
    features: ["Fine, bright green powder", "Made from moringa leaves", "Stored in a sealed jar"],
    uses: ["Stirred into soups, dal and parathas", "Blended into smoothies", "Mixed into batters"],
    season: "", status: "enquire", featured: false,
    price: null, stock: null, harvestDate: null, category: "Powders"
  },
  {
    id: "amla",
    name: "Amla (Indian Gooseberry)",
    image: "assets/images/products/product-03.jpg",
    alt: "Bamboo basket of fresh pale green amla fruits with leaves on a rustic wooden table",
    short: "Fresh, tangy amla fruits, a favourite of the winter kitchen.",
    features: ["Fresh, firm green fruit", "Sharp, tangy taste", "Sold as whole fruit"],
    uses: ["Pickles and murabba", "Chutneys", "Juices and candies at home"],
    season: "", status: "enquire", featured: true,
    price: null, stock: null, harvestDate: null, category: "Fruits"
  },
  {
    id: "wheat",
    name: "Wheat Grain",
    image: "assets/images/products/product-04.jpg",
    alt: "Jute sack of golden wheat grains with a wooden scoop on a wooden surface",
    short: "Whole wheat grain, ready to be cleaned and milled into fresh atta at home.",
    features: ["Whole golden grains", "A traditional rabi (winter) crop", "Supplied as whole grain"],
    uses: ["Milled into atta for rotis and parathas", "Cracked wheat (dalia)", "Home baking"],
    season: "", status: "enquire", featured: true,
    price: null, stock: null, harvestDate: null, category: "Grains"
  },
  {
    id: "turmeric",
    name: "Turmeric Powder",
    image: "assets/images/products/product-05.jpg",
    alt: "Clay bowl of bright orange turmeric powder with a wooden scoop and whole turmeric roots",
    short: "Bright, aromatic turmeric (haldi) powder, a spice found in almost every Indian kitchen.",
    features: ["Deep orange-yellow colour", "Earthy aroma", "Ground from turmeric roots"],
    uses: ["Curries, dal and vegetables", "Rice dishes", "Traditional home recipes"],
    season: "", status: "enquire", featured: true,
    price: null, stock: null, harvestDate: null, category: "Spices"
  },
  {
    id: "honey",
    name: "Honey",
    image: "assets/images/products/product-06.jpg",
    alt: "Glass jar of golden honey with a wooden dipper, honeycomb and wildflowers on a wooden table",
    short: "Golden honey in a glass jar, a simple natural sweetener for the kitchen.",
    features: ["Golden amber colour", "Smooth, pourable texture", "Packed in a glass jar"],
    uses: ["On rotis, parathas and toast", "Sweetening tea and drinks", "Desserts and sweets"],
    season: "", status: "enquire", featured: false,
    price: null, stock: null, harvestDate: null, category: "Sweeteners"
  },
  {
    id: "chana-dal",
    name: "Chana Dal",
    image: "assets/images/products/product-07.jpg",
    alt: "Jute sack of yellow split chickpeas (chana dal) with a wooden scoop and whole chickpeas in a clay pot",
    short: "Golden split chickpeas, a hearty everyday dal.",
    features: ["Golden split chickpeas", "Firm texture that holds its shape", "Split, golden-yellow lentil"],
    uses: ["Dal and tadka", "Khichdi", "Snacks, sweets and curries"],
    season: "", status: "enquire", featured: false,
    price: null, stock: null, harvestDate: null, category: "Pulses"
  },
  {
    id: "desi-ghee",
    name: "Desi Ghee",
    image: "assets/images/products/product-08.jpg",
    alt: "Glass jar of pale golden desi ghee with a brass spoon, mint leaves and a jug of milk on a wooden table",
    short: "Rich, golden ghee to bring warmth and flavour to everyday food.",
    features: ["Pale golden, grainy texture", "Rich, buttery aroma", "Packed in a glass jar"],
    uses: ["Rotis, dal and rice", "Tempering and frying", "Traditional sweets"],
    season: "", status: "enquire", featured: false,
    price: null, stock: null, harvestDate: null, category: "Dairy"
  }
];
