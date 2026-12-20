const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const BASE_URL = "http://localhost:5173/";
const OUT = path.join(process.cwd(), "qa-screenshots");

fs.mkdirSync(OUT, { recursive: true });

const viewports = [
  { name: "mobile-375", width: 375, height: 812 },
  { name: "mobile-430", width: 430, height: 932 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1366", width: 1366, height: 768 },
  { name: "desktop-1920", width: 1920, height: 1080 }
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const report = {
    url: BASE_URL,
    date: new Date().toISOString(),
    viewports: [],
    consoleErrors: [],
    pageErrors: [],
    failedRequests: [],
    badResponses: []
  };

  page.on("console", msg => {
    if (msg.type() === "error") {
      report.consoleErrors.push(msg.text());
    }
  });

  page.on("pageerror", error => {
    report.pageErrors.push(error.message);
  });

  page.on("requestfailed", request => {
    report.failedRequests.push({
      url: request.url(),
      error: request.failure()?.errorText || "Unknown"
    });
  });

  page.on("response", response => {
    if (response.status() >= 400) {
      report.badResponses.push({
        status: response.status(),
        url: response.url()
      });
    }
  });

  try {
    const response = await page.goto(BASE_URL, {
      waitUntil: "domcontentloaded",
      timeout: 60000
    });

    await page.waitForTimeout(3000);

    report.initialStatus = response ? response.status() : "No response";
    report.title = await page.title();

    for (const viewport of viewports) {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height
      });

      await page.waitForTimeout(1000);

      const metrics = await page.evaluate(() => {
        const visible = element => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return style.display !== "none" &&
                 style.visibility !== "hidden" &&
                 rect.width > 0 && rect.height > 0;
        };

        const sections = [...document.querySelectorAll("main section, section")]
          .filter(visible)
          .map(section => ({
            id: section.id || "",
            heading: section.querySelector("h1,h2,h3")?.innerText?.trim() || "",
            text: (section.innerText || "").trim().slice(0, 180)
          }));

        const images = [...document.images].map(img => ({
          src: img.currentSrc || img.src,
          alt: img.alt || "",
          loaded: img.complete && img.naturalWidth > 0,
          naturalWidth: img.naturalWidth
        }));

        const logoCandidates = images.filter(img =>
          /logo|zyptol/i.test(img.src + " " + img.alt)
        );

        const productCandidates = document.querySelectorAll(
          '[class*="product-card" i], [class*="product-item" i], [data-testid*="product" i]'
        );

        const countdownCandidates = [...document.querySelectorAll(
          '[id*="count" i], [class*="countdown" i], [data-countdown]'
        )].filter(visible).map(el => (el.innerText || "").trim());

        const footer = document.querySelector("footer");

        const links = [...document.querySelectorAll("a")].map(a => ({
          text: (a.innerText || a.getAttribute("aria-label") || "").trim(),
          href: a.getAttribute("href") || "",
          visible: visible(a)
        }));

        const buttons = [...document.querySelectorAll("button")].map(b => ({
          text: (b.innerText || "").trim(),
          ariaLabel: b.getAttribute("aria-label") || "",
          title: b.getAttribute("title") || "",
          visible: visible(b)
        }));

        return {
          viewport: `${innerWidth}x${innerHeight}`,
          documentWidth: document.documentElement.scrollWidth,
          windowWidth: innerWidth,
          horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
          bodyWidth: document.body.scrollWidth,
          sectionCount: sections.length,
          sections,
          imageCount: images.length,
          brokenImages: images.filter(img => !img.loaded),
          logoCandidates,
          productCardCandidates: productCandidates.length,
          countdownCandidates,
          footerPresent: !!footer,
          footerText: footer ? footer.innerText.trim().slice(0, 1200) : "",
          footerLinks: footer
            ? [...footer.querySelectorAll("a")].map(a => ({
                text: (a.innerText || "").trim(),
                href: a.getAttribute("href") || ""
              }))
            : [],
          contactLinks: links.filter(link =>
            /^(mailto:|tel:)/i.test(link.href)
          ),
          links,
          buttons
        };
      });

      const screenshotPath = path.join(OUT, `${viewport.name}.png`);

      await page.screenshot({
        path: screenshotPath,
        fullPage: true,
        animations: "disabled"
      });

      report.viewports.push({
        name: viewport.name,
        screenshot: screenshotPath,
        ...metrics
      });

      console.log(
        `${viewport.name}: ${metrics.horizontalOverflow ? "OVERFLOW FOUND" : "No horizontal overflow"} | Sections: ${metrics.sectionCount} | Screenshot saved`
      );
    }

    const reportPath = path.join(process.cwd(), "qa-final-report.json");
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

    console.log("\n========== QA AUDIT SUMMARY ==========");
    console.log("Website title:", report.title);
    console.log("Initial HTTP status:", report.initialStatus);
    console.log("Console errors:", report.consoleErrors.length);
    console.log("Page errors:", report.pageErrors.length);
    console.log("Failed requests:", report.failedRequests.length);
    console.log("HTTP errors (400+):", report.badResponses.length);
    console.log("Screenshots folder:", OUT);
    console.log("Full report:", reportPath);
    console.log("======================================");

  } catch (error) {
    console.error("AUDIT COULD NOT COMPLETE:", error);
  } finally {
    await browser.close();
  }
})();
