/* =====================================================================
   ROOPI NATURAL FARMS - SITE SETTINGS
   This is the ONE place to change contact details and booking options.
   Edit the text between the quotes, save, and upload the file again.
   Leave a value as "" (empty) if you do not want to publish it yet:
   the website will then show "Coming soon" instead of a broken link.
   ===================================================================== */
window.ROOPI_CONFIG = {

  /* ---- Brand (change only if the brand itself changes) ---- */
  farmName: "Roopi Natural Farms",
  tagline:  "Nurtured by Nature, Grown with Care.",
  location: "Udaipur, Rajasthan, India",

  /* ---- Background picture (homepage hero and page banners) ----
     To change it: upload your new picture into assets/images/, then type its
     file name here. You never need to touch the CSS file.
     heroImageMobile is optional: a tall (9:16) picture used on phones.
     Leave it "" to use the same picture on phones. */
  heroImage: "assets/images/hero-bg.jpeg",
  heroImageMobile: "",

  /* ---- Public contact details ---- */
  /* ---- Enquiry and visit-request forms ----
     Both forms send e-mail to the farm through Formspree. This address is public by design
     (any website form has to be). It can only be used to SEND a message to your inbox.
     Protect it in the Formspree dashboard: Settings > restrict to your domain, turn on spam
     filtering / reCAPTCHA. Leave "" to switch the forms off. */
  /* MASTER SWITCH. true = forms work. false = forms are switched off (visitors see "coming soon"),
     and the rest of the site stays exactly the same. Change only this word to turn them on or off. */
  formsOn: false,

  formEndpoint: "https://formspree.io/f/mdezyeqr",

  email: "",            // Example: "hello@yourfarm.in"
  websiteUrl: "https://ramkrishnatrivedi.github.io/roopi-natural-farms",       // Final web address, no slash at the end. Example: "https://www.roopinaturalfarms.in"
                        // (When set, the site also adds the correct "canonical" link for Google.)

  /* ---- Google Maps ----
     Open Google Maps, find the farm, press Share > Copy link, and paste it here.
     Example: "https://maps.app.goo.gl/xxxxxxxx"
     Until you add it, the Contact page shows a placeholder. */
  googleMapsUrl: "https://maps.app.goo.gl/iDVSqm4Fnq3p15tu8",   // Opened by the "Get Directions" button (temporary location)

  /* The map shown on the Contact page. To change it: in Google Maps press Share >
     "Embed a map", copy the address inside src="..." and paste it here.
     This one points to the same temporary pin as the link above. */
  googleMapsEmbedUrl: "https://www.google.com/maps?q=24.0555875,73.9952031&z=15&output=embed",

  /* ---- Farm visit booking ---- */
  // Time slots shown in the booking form. These are tentative.
  // To change a slot, edit its text. To add one, copy a line. To remove one, delete the line.
  visitTimeSlots: [
    "Morning: 8:00 AM to 10:00 AM",
    "Late Morning: 10:00 AM to 12:00 PM",
    "Afternoon: 3:00 PM to 5:00 PM"
  ],

  // Choices in the "Purpose of Visit" list.
  visitPurposes: [
    "Family Farm Visit",
    "Educational Visit",
    "Natural Farming Experience",
    "Farm Products Enquiry",
    "Photography Visit",
    "Other"
  ],

  maxVisitors: 30   // Largest group size the form will accept
};
