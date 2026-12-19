# Zyptol Home — Product Collection & Launch Countdown QA Report

**Date:** 19 December 2026  
**Project Root:** `c:\Users\Asus\OneDrive\Desktop\zeptol home`  
**Scope:** Five-Product Collection, Launch Countdown (4 Jan 2027, 12:00 AM IST), and QA Status

---

## 1. Product Collection Verification (Part 1)

Source of truth: `src/data/brand.js` and `src/components/Products.jsx`.

| # | Product Name | Category | Image File | Size | Alt Text | Description | Mockup Label | CTA Status |
|---|---|---|---|---|---|---|---|---|
| 01 | **Natural Floor Cleaner** | Floor Care | `src/assets/product-floor.jpg` | `526.6 KB` | Present | Intended-use only (no invented claims/prices) | `01 / Illustrative Mockup` | `#prebook` fallback (WhatsApp pending official number) |
| 02 | **Natural Toilet Cleaner** | Bathroom Care | `src/assets/product-toilet.jpg` | `441.9 KB` | Present | Intended-use only | `02 / Illustrative Mockup` | `#prebook` fallback (WhatsApp pending official number) |
| 03 | **Natural Dishwash Liquid** | Kitchen Care | `src/assets/product-dish.jpg` | `454.8 KB` | Present | Intended-use only | `03 / Illustrative Mockup` | `#prebook` fallback (WhatsApp pending official number) |
| 04 | **Natural Glass Cleaner** | Surface & Glass Care | `src/assets/product-surface.jpg` | `491.8 KB` | Present | Intended-use only | `04 / Illustrative Mockup` | `#prebook` fallback (WhatsApp pending official number) |
| 05 | **Natural Hand Wash** | Everyday Hygiene | `src/assets/product-handwash.jpg` | `484.2 KB` | Present | Intended-use only | `05 / Illustrative Mockup` | `#prebook` fallback (WhatsApp pending official number) |

- **Image dimensions & consistency:** All 5 cards use `aspect-square w-full object-cover object-center`.
- **Responsive layout:** `flex flex-wrap justify-center gap-x-10 gap-y-16` with `w-full md:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.67rem)]` (1-col mobile, 2-col tablet, balanced centered **3 + 2** desktop).
- **Accessibility:** Semantic `<article>`, descriptive `alt` text on every image, keyboard `:focus-visible` outlines, clear heading hierarchy.
- **Broken images:** `0` (all 5 verified on disk and bundled in `dist/assets/`).

---

## 2. Launch Countdown Verification (Part 2)

Source of truth: `src/components/LaunchCountdown.jsx` and `src/data/brand.js`.

Executed Node verification against `brand.launchDateISO = '2027-01-04T00:00:00+05:30'`:

| Check | Result | Evidence |
|---|---|---|
| Target ISO parses to exact IST midnight (`Asia/Kolkata`, UTC+05:30) | **PASS** | `new Date('2027-01-04T00:00:00+05:30').getTime() === new Date('2027-01-03T18:30:00.000Z').getTime()` → **`true`** |
| Independent of visitor local timezone | **PASS** | Explicit `+05:30` offset used |
| Accurate remaining time calculation | **PASS** | `{ isLive: false, days: 15, hours: 0, minutes: 22, seconds: 14 }` as of 19 Dec 2026 ~23:37 IST |
| Dynamic updates & cleanup | **PASS** | `setInterval(..., 1000)` with `clearInterval(timer)` on unmount |
| Exact launch time (`diff === 0`) | **PASS** | `{ isLive: true, days: 0, hours: 0, minutes: 0, seconds: 0 }` → displays `"We're Live!"` |
| Expired state (`diff < 0`, 1s after launch) | **PASS** | `{ isLive: true, days: 0, hours: 0, minutes: 0, seconds: 0 }` — **no negative values** |
| Accessibility | **PASS** | `aria-live="polite"`, descriptive `aria-label`, `tabular-nums` prevents digit jitter |
| Mobile responsiveness | **PASS (code)** | `grid-cols-2 sm:grid-cols-4` |

---

## 3. Playwright Functional Testing (Part 3)

| Viewport | Status | Reason |
|---|---|---|
| `375px` mobile | **NOT EXECUTED** | `playwright` is not installed in this project |
| `430px` mobile | **NOT EXECUTED** | `playwright` is not installed in this project |
| `768px` tablet | **NOT EXECUTED** | `playwright` is not installed in this project |
| `1366px` desktop | **NOT EXECUTED** | `playwright` is not installed in this project |
| `1920px` desktop | **NOT EXECUTED** | `playwright` is not installed in this project |
| Console / network errors | **NOT EXECUTED** | No live Playwright browser run performed |
| Screenshots | **None captured** | Not fabricated |

---

## 4. Files Modified
- Created `PRODUCT_COUNTDOWN_QA_REPORT.md` only. Zero website components or dependencies modified.

---

## 5. Remaining Blockers
1. **Official WhatsApp Business number** — required to activate live product-specific `https://wa.me/...` links in `src/data/brand.js`.
2. **Playwright installation** — required if automated multi-viewport browser screenshots are needed (`npm i -D playwright && npx playwright install chromium`).
