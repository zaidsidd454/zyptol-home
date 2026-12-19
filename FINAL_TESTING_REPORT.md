# Zyptol Home — Final Testing Report (Playwright QA Executed)

**Date:** 20 December 2026  
**Tested URL:** `http://localhost:5173/`  
**Runner:** Playwright + Chromium (no website code modified during audit)

---

## Viewport-Wise Results

| Viewport | Screenshot | Horizontal Overflow | Console Errors | Page Errors | Failed Requests | HTTP 4xx/5xx | Lazy Images Not Yet Scrolled |
|---|---|---|---|---|---|---|---|
| **375 × 812** | `qa-screenshots/mobile-375.png` | **PASS** (`375 / 375`) | `0` | `0` | `0` | `0` | 7 (`loading="lazy"` off-screen) |
| **430 × 932** | `qa-screenshots/mobile-430.png` | **PASS** (`430 / 430`) | `0` | `0` | `0` | `0` | 6 (`loading="lazy"` off-screen) |
| **768 × 1024** | `qa-screenshots/tablet-768.png` | **PASS** (`768 / 768`) | `0` | `0` | `0` | `0` | 7 (`loading="lazy"` off-screen) |
| **1366 × 768** | `qa-screenshots/desktop-1366.png` | **PASS** (`1366 / 1366`) | `0` | `0` | `0` | `0` | 2 (`philosophy-botanical.jpg`, footer logo) |
| **1920 × 1080** | `qa-screenshots/desktop-1920.png` | **PASS** (`1920 / 1920`) | `0` | `0` | `0` | `0` | 2 (`philosophy-botanical.jpg`, footer logo) |

---

## Functional & Integration Results

| Test | Status | Evidence |
|---|---|---|
| Product cards rendered | **PASS** | `5` exact `<article>` cards in `#products` |
| WhatsApp links (`+91 89790 60374`) | **PASS** | `9` active `https://wa.me/918979060374?text=...` links (5 product-specific + Pre-book + General Enquiry + Contact + Floating button) |
| Floating WhatsApp button visible | **PASS** | `true` |
| Launch countdown (`4 Jan 2027, 12:00 AM IST`) | **PASS** | Live text verified: `14 DAYS 23 HOURS 40 MINUTES 13 SECONDS` (accurate at `20 Dec 2026 ~00:19 IST`) |
| Internal anchor links | **PASS** | `18 / 18` valid, `0` broken |
| Mobile navigation menu (`375×812`) | **PASS** | `opened: true`, `closed: true` |
| Console / Page / Network / HTTP errors | **PASS** | `0` across all 5 viewports |

---

## Issues / Notes Found
- **Lazy-loaded off-screen images (Verified PASS after scrolling):** Re-tested in Playwright Chromium with gradual top-to-bottom scrolling at both **`375×812`** and **`1366×768`**.
  - **Total images detected:** `10`
  - **Successfully loaded (`complete === true && naturalWidth > 0`):** **`10 / 10` on `375×812`** and **`10 / 10` on `1366×768`**
  - **Failed images / HTTP errors:** **`0`**
  - **Header logo:** `1600×533` (`zyptol-logo-transparent.png`) — **PASS**
  - **Footer logo:** `1600×533` (`zyptol-logo-transparent.png`) — **PASS**
  - **All 5 product images:** `1024×1024` each — **PASS**
  - **Philosophy botanical image (`philosophy-botanical.jpg`):** `1344×756` — **PASS**
  - **Hero & About images:** `1152×864` each — **PASS**
  - **Favicon:** HTTP **`200 OK`** (`http://localhost:5173/assets/zyptol-logo-transparent.png`) — **PASS**
  - **Fresh scrolled screenshots:** `qa-screenshots/mobile-375-scrolled.png`, `qa-screenshots/desktop-1366-scrolled.png`
- **No website files were modified during this audit.** Nothing pushed to GitHub or deployed.

---

## Accessibility & Build Verification (Playwright + CLI)

| Check | Status | Evidence |
|---|---|---|
| Heading hierarchy (`H1` → `H2` → `H3`) | **PASS** | Single `H1` (`Quiet care for the home you love to live in.`), logical `H2`/`H3` structure |
| Accessible names on all buttons & links | **PASS** | `0` unnamed interactive elements |
| Keyboard Tab navigation & focus indicators | **PASS** | Every tested focus stop shows `outline: 2px solid` |
| Image `alt` attributes | **PASS** | `10 / 10` rendered images have descriptive `alt` text |
| Production build (`npm run build`) | **PASS** | Exit code **`0`**, `0` warnings, `0` errors, `1598` modules, built in **`5.64s`** |

**Frontend Readiness:** Ready for the next phase or final handover (only external company info — email, address, support hours, social URLs, official domain, and final packaging photos — remains pending).
