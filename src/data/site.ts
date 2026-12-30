// Everything the client can change lives in this folder.
// Values marked PLACEHOLDER must be replaced before launch.

export const site = {
  name: 'Car Battery Xpress',
  live: false, // Set to true at launch. While false, search engines are told not to index the site.
  domain: '', // PLACEHOLDER: the full web address, for example https://example.com
  analyticsId: '', // Google Analytics ID, starts with G-. Empty means no tracking.
  googleVerification: '', // Code from Google Search Console, if you verify with a meta tag
  phone: '+91 98184 48293', // To be confirmed by the client
  whatsapp: '919818448293',
  hours: '10:30 am to 8 pm, closed on Tuesday', // To be confirmed by the client
  openingHours: 'Mo,We,Th,Fr,Sa,Su 10:30-20:00', // The same hours, in the format search engines read
  address: 'Shop address to be added', // PLACEHOLDER
  mapsUrl: '', // PLACEHOLDER: Google Maps link. Until set, "Get directions" asks on WhatsApp.
  mapEmbed: '', // PLACEHOLDER: the address from Google Maps, Share, Embed a map
  instagram: '', // PLACEHOLDER
  about: 'Add two or three sentences here about who runs the shop and how it started.', // PLACEHOLDER
  rating: '0.0', // PLACEHOLDER
  reviewCount: '000', // PLACEHOLDER
};

export const tel = `tel:${site.phone.replace(/\s/g, '')}`;
export const wa = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: 'Car', long: 'Car batteries', href: '/car-batteries/' },
  { label: 'Inverter', long: 'Inverter batteries', href: '/inverter-batteries/' },
  { label: 'UPS', long: 'UPS', href: '/ups/' },
  { label: 'Solar', long: 'Solar', href: '/solar/' },
  { label: '', long: 'Combos', href: '/combos/' },
  { label: 'Exchange', long: 'Old battery exchange', href: '/exchange/' },
  { label: '', long: 'Delivery areas', href: '/delivery-areas/' },
  { label: 'Contact', long: 'Contact', href: '/contact/' },
];

export const stats = [
  { value: '20+', label: 'years in business' }, // To be confirmed
  { value: '0,000+', label: 'batteries fitted' }, // PLACEHOLDER
  { value: site.rating, label: 'rating on Google' },
  { value: '100%', label: 'original batteries' },
];

// PLACEHOLDER: replace each "Area name" with the areas the shop covers
const five = Array.from({ length: 5 }, () => 'Area name');
export const zones = ['North Delhi', 'South Delhi', 'East Delhi', 'West Delhi', 'Central Delhi', 'Nearby areas'].map((name) => ({ name, areas: five }));
export const areas = zones.flatMap((z) => z.areas).slice(0, 12); // Shown on the homepage

// PLACEHOLDER values except the ones the client has already given
export const deliveryFacts: [string, string][] = [
  ['Installation', 'Free'],
  ['Delivery time', 'Same day, confirmed for your area'],
  ['Delivery charge', '₹000'],
  ['Last order for today', '00:00 pm'],
  ['Closed on', 'Tuesday'],
];

export const exchangeValues: [string, string][] = [
  ['Car, up to 40 Ah', 'From ₹0,000'],
  ['Car, 41 to 60 Ah', 'From ₹0,000'],
  ['Car, over 60 Ah', 'From ₹0,000'],
  ['Inverter, 100 to 150 Ah', 'From ₹0,000'],
  ['Inverter, over 150 Ah', 'From ₹0,000'],
  ['UPS battery', 'From ₹000'],
];

export const reviews: { text: string; name: string; detail: string }[] = Array.from({ length: 3 }, () => ({
  // PLACEHOLDER: use real five star Google reviews only. An empty list hides the section.
  text: 'Customer review goes here. Use the exact words from the shop’s Google profile.',
  name: 'Customer name',
  detail: 'Area, battery bought',
}));
