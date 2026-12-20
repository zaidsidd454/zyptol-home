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
    b2bMessage:
      'Hello Zyptol Home! I would like to enquire about bulk / B2B orders (hospitality, office, or distribution). Please share how we can connect.',
    advertisingMessage:
      'Hello Zyptol Home! I am interested in learning more about bottle-label advertising and brand partnership opportunities. Please share details.',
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

export function buildProductPrebookMessage(productName, size) {
  const sizePart = size ? ` (${size})` : '';
  return `Hello Zyptol Home! I am interested in pre-booking your ${productName}${sizePart}. Please share more details about the product and availability.`;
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
  { label: 'Shop', href: '#products' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Concerns', href: '#concerns' },
  { label: 'B2B', href: '#b2b' },
  { label: 'About', href: '#about' },
  { label: 'Launch', href: '#launch' },
];

// Bold D2C visual extras keyed by official product ID.
// Prices are intentionally null until officially confirmed ("Price at launch").
export const productExtras = {
  'natural-floor-cleaner': {
    accentColor: '#1E6B45',
    accentLight: '#E3F0E8',
    textColor: '#FFFFFF',
    hook: 'Fresh floors, zero harshness.',
    tag: 'Everyday Essential',
    sizes: ['500 ml', '1 L'],
    price: null,
  },
  'natural-toilet-cleaner': {
    accentColor: '#2563A6',
    accentLight: '#E4EEF8',
    textColor: '#FFFFFF',
    hook: 'Confident bathroom care, daily.',
    tag: 'Bathroom Care',
    sizes: ['500 ml', '1 L'],
    price: null,
  },
  'natural-dishwash-liquid': {
    accentColor: '#D97706',
    accentLight: '#FDF1DC',
    textColor: '#FFFFFF',
    hook: 'Built for daily kitchen grease.',
    tag: 'Kitchen Staple',
    sizes: ['500 ml', '1 L'],
    price: null,
  },
  'natural-glass-cleaner': {
    accentColor: '#0E7490',
    accentLight: '#DFF2F6',
    textColor: '#FFFFFF',
    hook: 'Clear mirrors and spotless panes.',
    tag: 'Streak-Free Finish',
    sizes: ['500 ml'],
    price: null,
  },
  'natural-hand-wash': {
    accentColor: '#B8653B',
    accentLight: '#F7E9E2',
    textColor: '#FFFFFF',
    hook: 'Gentle daily care at every sink.',
    tag: 'Daily Hygiene',
    sizes: ['250 ml', '500 ml'],
    price: null,
  },
};

// Room and concern grouping configuration for filtering.
export const shopGroups = {
  rooms: [
    {
      id: 'kitchen',
      label: 'Kitchen',
      description: 'Everyday dishwashing and kitchen hygiene essentials.',
      productIds: ['natural-dishwash-liquid', 'natural-hand-wash'],
      accent: '#D97706',
    },
    {
      id: 'bathroom',
      label: 'Bathroom',
      description: 'Daily toilet, mirror, and sink care routines.',
      productIds: ['natural-toilet-cleaner', 'natural-glass-cleaner', 'natural-hand-wash'],
      accent: '#2563A6',
    },
    {
      id: 'living-space',
      label: 'Living Space',
      description: 'Clean floors and clear glass across shared rooms.',
      productIds: ['natural-floor-cleaner', 'natural-glass-cleaner'],
      accent: '#1E6B45',
    },
  ],
  concerns: [
    {
      id: 'grease',
      label: 'Grease',
      description: 'For daily dishes, cookware, and kitchen utensils.',
      productIds: ['natural-dishwash-liquid'],
      accent: '#D97706',
    },
    {
      id: 'floors',
      label: 'Floors',
      description: 'For everyday mopping and regular home upkeep.',
      productIds: ['natural-floor-cleaner'],
      accent: '#1E6B45',
    },
    {
      id: 'hands',
      label: 'Hands',
      description: 'For regular daily hand cleansing at every sink.',
      productIds: ['natural-hand-wash'],
      accent: '#B8653B',
    },
    {
      id: 'toilet-stains',
      label: 'Toilet Stains',
      description: 'For routine toilet bowl cleaning and hygiene.',
      productIds: ['natural-toilet-cleaner'],
      accent: '#2563A6',
    },
    {
      id: 'glass-streaks',
      label: 'Glass & Streaks',
      description: 'For mirrors, windows, and smooth glass surfaces.',
      productIds: ['natural-glass-cleaner'],
      accent: '#0E7490',
    },
  ],
};

// Kept strictly as configuration until discount terms are officially approved.
// Do NOT advertise unapproved discounts on the storefront.
export const comboRules = {
  enabled: false,
  bundles: [],
  note: 'Combo packs and discount terms are pending official approval.',
};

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
    ...productExtras['natural-floor-cleaner'],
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
    ...productExtras['natural-toilet-cleaner'],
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
    ...productExtras['natural-dishwash-liquid'],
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
    ...productExtras['natural-glass-cleaner'],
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
    ...productExtras['natural-hand-wash'],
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
    title: 'Bold Modern Identity',
    description:
      'Distinct product accents paired with high-contrast typography and clean, unmistakable packaging presence.',
  },
  {
    id: 'built-with-intention',
    icon: 'Home',
    title: 'Built for Modern Homes',
    description:
      'Crafted thoughtfully from the ground up ahead of our official 4 January 2027, 12:00 AM IST launch.',
  },
];
