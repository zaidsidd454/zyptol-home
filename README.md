# Zyptol Home — Pre-Launch Brand Website

Official pre-launch website for **Zyptol Home**, an eco-conscious everyday home-care brand launching **4 January 2027, 12:00 AM IST**.

Built with **React 18**, **Vite 6**, and **Tailwind CSS 3**. No shopping cart, checkout, payment gateway, authentication, or backend database is included.

---

## Project Structure

```text
zeptol home/
├── .github/workflows/deploy.yml   # GitHub Pages automated deployment workflow
├── public/
│   ├── assets/
│   │   └── zyptol-logo.webp.jpeg  # Official company logo
│   └── favicon.svg                # Legacy fallback SVG favicon
├── research/
│   └── competitor-research.md     # Koparo, BECO & HerboCleanz analysis
├── src/
│   ├── assets/                    # Hero, editorial & 5 debut product mockups
│   ├── components/
│   │   ├── Navbar.jsx             # Responsive header & mobile drawer
│   │   ├── Hero.jsx               # Editorial hero with pre-booking CTA
│   │   ├── About.jsx              # Company introduction
│   │   ├── MissionVision.jsx      # Mission & vision
│   │   ├── Products.jsx           # Exactly 5 debut products (balanced 3+2 grid)
│   │   ├── WhyChooseUs.jsx        # Brand values / pillars
│   │   ├── Philosophy.jsx         # Brand philosophy banner
│   │   ├── LaunchCountdown.jsx    # Live IST countdown to 4 Jan 2027
│   │   ├── PreBooking.jsx         # Centrally configured WhatsApp pre-booking
│   │   ├── Contact.jsx            # Contact details & general enquiry
│   │   └── Footer.jsx             # Official logo, nav & legal footer
│   ├── data/
│   │   └── brand.js               # Centralized brand, product & WhatsApp config
│   ├── styles/
│   │   └── index.css              # Tailwind directives & base styles
│   ├── App.jsx
│   └── main.jsx
├── DEPLOYMENT.md                  # GitHub Pages deployment & ownership transfer guide
├── index.html                     # SEO, Open Graph, Twitter Card & favicon tags
├── package.json
├── tailwind.config.js             # Brand color palette & typography tokens
└── vite.config.js                 # Relative base path ('./') build config
```

---

## Local Development

### Prerequisites
- Node.js 18+ and npm

### Setup & Run
```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

---

## Build & Deployment

### Production Build
```bash
npm run build
```

Outputs static assets to `dist/`. Preview the production build locally with:
```bash
npm run preview
```

### GitHub Pages Deployment
See [DEPLOYMENT.md](./DEPLOYMENT.md) for full GitHub Actions setup and repository ownership handover instructions.

---

## Maintenance Guide

All editable business details live in **`src/data/brand.js`**:

1. **WhatsApp Pre-Booking:** Once the official business number is confirmed, set:
   ```js
   whatsapp: {
     configured: true,
     number: '91XXXXXXXXXX', // digits only with country code
     ...
   }
   ```
   Product-specific, general enquiry, and pre-book buttons automatically activate across `Products.jsx`, `PreBooking.jsx`, and `Contact.jsx`.
2. **Contact Details:** Update `brand.contact.email`, `brand.contact.address`, and `brand.contact.hours`.
3. **Social Links:** Replace `#` in `brand.socials` with real URLs and set `placeholder: false`. The footer automatically displays only confirmed links.
4. **Domain & Social Preview URLs:** Once the official domain is live, add `<link rel="canonical">`, `og:url`, `og:image`, and `twitter:image` to `index.html`.
5. **Product Imagery:** Replace the illustrative mockups in `src/assets/` with final packaging photography when ready.

---

## Handover Checklist (External Items Required)
- [ ] Official WhatsApp Business number
- [ ] Official contact email, address/city, and support hours
- [ ] Official social media profile URLs (Instagram, Pinterest, LinkedIn)
- [ ] Official production domain (for `canonical`, `og:url`, and `og:image`)
- [ ] Final product packaging photographs (replacing illustrative mockups)
- [ ] GitHub repository ownership transfer to Zyptol Home account/org
