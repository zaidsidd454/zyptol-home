// Public product images served from /public/images/products/
const productFloorImg = './images/products/floor.webp';
const productToiletImg = './images/products/toilet.webp';
const productDishImg = './images/products/dishwash.webp';
const productSurfaceImg = './images/products/glass.webp';
const productHandwashImg = './images/products/handwash.webp';

export const brand = {
  name: 'Zyptol Home',
  tagline: 'Considered Care for Everyday Living',
  launchDateLabel: '4 January 2027',
  launchDateISO: '2027-01-04T00:00:00+05:30',
  palette: {
    forest: '#173D2B',
    sage: '#A8B99A',
    cream: '#F6F2E9',
    earth: '#9A7958',
  },
  // Centrally configurable official WhatsApp number.
  whatsapp: {
    configured: true,
    number: '918979060374',
    displayNumber: '+91 89790 60374',
    displayPlaceholder: 'Official WhatsApp number: +91 89790 60374',
    defaultMessage:
      'Hello Zyptol Home! I would like to know more about your products and upcoming launch.',
    generalMessage:
      'Hello Zyptol Home! I would like to know more about your products and upcoming launch.',
  },
  // Official contact details — leave blank until confirmed by Zyptol Home.
  contact: {
    email: '',
    address: '',
    hours: '',
  },
  // Replace '#' placeholders with official profile URLs when ready.
  socials: [
    { label: 'Instagram', href: '#', placeholder: true },
    { label: 'Pinterest', href: '#', placeholder: true },
    { label: 'LinkedIn', href: '#', placeholder: true },
  ],
};

export function buildProductPrebookMessage(productName) {
  return `Hello Zyptol Home! I am interested in pre-booking your ${productName}. Please share more details about the product and availability.`;
}

export function buildWhatsAppUrl(message) {
  const digits = brand.whatsapp.number.replace(/\D/g, '');
  if (!brand.whatsapp.configured || !digits) {
    return null;
  }
  const encoded = encodeURIComponent(message || brand.whatsapp.defaultMessage);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Mission', href: '#mission' },
  { label: 'Products', href: '#products' },
  { label: 'Values', href: '#values' },
  { label: 'Launch', href: '#launch' },
  { label: 'Contact', href: '#contact' },
];

// Exactly the five official debut products.
// Descriptions are strictly based on intended use—no invented prices, ingredients, pack sizes, or certifications.
// Images are illustrative mockups, not final packaging photographs.
export const products = [
  {
    id: 'natural-floor-cleaner',
    code: '01',
    name: 'Natural Floor Cleaner',
    category: 'Floor Care',
    description:
      'Designed for everyday floor cleaning and regular home upkeep. An easy addition to your daily cleaning routine, helping keep your floors clean and your living spaces fresh.',
    image: productFloorImg,
    imageAlt: 'Illustrative mockup of Zyptol Home Natural Floor Cleaner in a wide amber-brown bottle with grip handle',
  },
  {
    id: 'natural-toilet-cleaner',
    code: '02',
    name: 'Natural Toilet Cleaner',
    category: 'Bathroom Care',
    description:
      'Intended for routine toilet bowl cleaning and ongoing bathroom hygiene maintenance.',
    image: productToiletImg,
    imageAlt: 'Illustrative mockup of Zyptol Home Natural Toilet Cleaner in an angled-neck amber-brown bottle',
  },
  {
    id: 'natural-dishwash-liquid',
    code: '03',
    name: 'Natural Dishwash Liquid',
    category: 'Kitchen Care',
    description:
      'Intended for everyday washing of dishes, cookware, and kitchen utensils.',
    image: productDishImg,
    imageAlt: 'Illustrative mockup of Zyptol Home Natural Dishwash Liquid in a tall amber-brown bottle with flip-top cap',
  },
  {
    id: 'natural-glass-cleaner',
    code: '04',
    name: 'Natural Glass Cleaner',
    category: 'Surface & Glass Care',
    description:
      'Intended for cleaning mirrors, windows, and smooth glass surfaces around the home.',
    image: productSurfaceImg,
    imageAlt: 'Illustrative mockup of Zyptol Home Natural Glass Cleaner in an amber-brown trigger spray bottle',
  },
  {
    id: 'natural-hand-wash',
    code: '05',
    name: 'Natural Hand Wash',
    category: 'Everyday Hygiene',
    description:
      'Intended for regular daily hand cleansing at kitchen and bathroom sinks.',
    image: productHandwashImg,
    imageAlt: 'Illustrative mockup of Zyptol Home Natural Hand Wash in a compact amber-brown pump bottle',
  },
];

// Brand values intentionally avoid unverified certifications or unsupported environmental claims.
export const pillars = [
  {
    id: 'thoughtful-purpose',
    icon: 'Leaf',
    title: 'Intended-Use Focus',
    description:
      'A focused five-product debut covering the essential routines of everyday home care without clutter.',
  },
  {
    id: 'honest-communication',
    icon: 'Sparkles',
    title: 'Honest Presentation',
    description:
      'Clear, straightforward communication with no exaggerated promises ahead of official launch details.',
  },
  {
    id: 'calm-aesthetics',
    icon: 'Droplets',
    title: 'Calm Visual Identity',
    description:
      'Inspired by forest greens, sage, warm cream, and earth tones to bring quiet harmony to daily spaces.',
  },
  {
    id: 'built-with-intention',
    icon: 'Home',
    title: 'Built for Modern Homes',
    description:
      'Crafted thoughtfully from the ground up ahead of our official 4 January 2027, 12:00 AM IST launch.',
  },
];
