import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const base = 'http://127.0.0.1:4173';
const outDir = path.resolve('tmp-route-shots');
fs.mkdirSync(outDir, { recursive: true });

const pages = [
  {
    path: '/',
    must: ['A Better Kind of', 'Be Among the First', 'A Little Love for Your Home'],
    mustNot: [
      'More Than Clean',
      'Meet Your Everyday Cleaning Essentials',
      'Brand Philosophy',
      "Let's Talk About a Better Clean",
      'Better Cleaning Solutions for Businesses',
    ],
  },
  {
    path: '/about',
    must: ['More Than Clean', 'Mission & Vision'],
    mustNot: [
      'Meet Your Everyday Cleaning Essentials',
      "Let's Talk About a Better Clean",
      'Brand Philosophy',
      'Be Among the First',
    ],
  },
  {
    path: '/products',
    must: [
      'Meet Your Everyday Cleaning Essentials',
      'Every Room Deserves a Better Clean',
      'Whatever the Mess',
      'Natural Floor Cleaner',
      'Natural Hand Wash',
    ],
    mustNot: ['More Than Clean', "Let's Talk About a Better Clean", 'Brand Philosophy', 'Be Among the First'],
  },
  {
    path: '/our-approach',
    must: ['Brand Philosophy', 'Designed to bring ease, warmth, and intention'],
    mustNot: [
      'More Than Clean',
      'Meet Your Everyday Cleaning Essentials',
      "Let's Talk About a Better Clean",
      'Be Among the First',
    ],
  },
  {
    path: '/contact',
    must: [
      "Let's Talk About a Better Clean",
      'Better Cleaning Solutions for Businesses',
      'Your Brand. On Every Bottle.',
      'Official WhatsApp line',
    ],
    mustNot: ['More Than Clean', 'Meet Your Everyday Cleaning Essentials', 'Brand Philosophy', 'Be Among the First'],
  },
];

const nav = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Products', '/products'],
  ['Our Approach', '/our-approach'],
  ['Contact Us', '/contact'],
];

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

const browser = await chromium.launch({ headless: true });
const results = [];

async function checkImages(page) {
  await page.evaluate(async () => {
    const height = document.body.scrollHeight;
    for (let y = 0; y < height; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
  return page.evaluate(() =>
    [...document.images].map((img) => ({
      src: img.currentSrc || img.src,
      alt: img.alt,
      ok: img.complete && img.naturalWidth > 0,
    }))
  );
}

try {
  for (const viewport of [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'mobile', width: 390, height: 844 },
  ]) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();

    for (const spec of pages) {
      const response = await page.goto(base + spec.path, { waitUntil: 'networkidle' });
      const status = response?.status();
      await page.reload({ waitUntil: 'networkidle' });
      const text = await page.locator('body').innerText();
      const missing = spec.must.filter((s) => !text.includes(s));
      const leaked = spec.mustNot.filter((s) => text.includes(s));
      const images = await checkImages(page);
      const broken = images.filter((img) => !img.ok);
      const shot = path.join(outDir, `${viewport.name}${spec.path.replace(/\//g, '_') || '_home'}.png`);
      await page.screenshot({ path: shot, fullPage: true });
      results.push({
        viewport: viewport.name,
        path: spec.path,
        status,
        url: page.url(),
        title: await page.title(),
        missing,
        leaked,
        imageCount: images.length,
        broken,
      });
    }

    if (viewport.name === 'desktop') {
      await page.goto(base + '/', { waitUntil: 'networkidle' });
      for (const [label, expected] of nav) {
        await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: label, exact: true }).click();
        await page.waitForURL(base + expected);
        const text = await page.locator('body').innerText();
        const spec = pages.find((p) => p.path === expected);
        const missing = spec.must.filter((s) => !text.includes(s));
        results.push({ viewport: 'desktop-nav', from: label, url: page.url(), missing });
      }
    } else {
      await page.goto(base + '/', { waitUntil: 'networkidle' });
      for (const [label, expected] of nav) {
        await page.getByRole('button', { name: 'Open menu' }).click();
        await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: label, exact: true }).first().click();
        await page.waitForURL(base + expected);
        results.push({ viewport: 'mobile-nav', from: label, url: page.url() });
      }
    }

    await context.close();
  }
} finally {
  await browser.close();
}

const problems = results.filter(
  (r) =>
    (r.status && r.status !== 200) ||
    (r.missing && r.missing.length) ||
    (r.leaked && r.leaked.length) ||
    (r.broken && r.broken.length)
);

fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify({ results, problems }, null, 2));
console.log(JSON.stringify({ problemCount: problems.length, problems, summary: results.map((r) => ({
  viewport: r.viewport,
  path: r.path || r.from,
  status: r.status,
  url: r.url,
  missing: r.missing,
  leaked: r.leaked,
  broken: r.broken?.length,
})) }, null, 2));
if (problems.length) process.exit(1);
