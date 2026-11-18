const { chromium } = require("playwright-core");
const { rename, rm } = require("node:fs/promises");
const { randomUUID } = require("node:crypto");
const path = require("node:path");

const publicDir = path.resolve(__dirname, "../public");
const origin = "http://pitch.localhost";
const output = path.join(publicDir, "pitch/The-Flowst-Experience-Pitch-Deck.pdf");

async function generate() {
  const browser = await chromium.launch({
    channel: "chrome",
    executablePath: process.env.CHROME_PATH,
  });
  const temporary = output + "." + randomUUID() + ".tmp";
  try {
    // The origin mirrors the published site, including root-relative /assets URLs.
    const page = await browser.newPage({ viewport: { width: 1984, height: 1144 } });
    await page.route("**/*", async (route) => {
      const url = new URL(route.request().url());
      const file = path.resolve(publicDir, "." + decodeURIComponent(url.pathname));
      if (url.origin !== origin || !file.startsWith(publicDir + path.sep)) {
        return route.abort();
      }
      await route.fulfill({ path: file });
    });
    await page.goto(origin + "/pitch/index.html");
    await page.emulateMedia({ media: "print" });
    await page.evaluate(async () => {
      await Promise.all(Array.from(document.querySelectorAll(".slide img"), async (img) => {
        try {
          await img.decode();
        } catch {
          throw new Error("Could not render " + img.src);
        }
      }));
      for (const font of ["Albert Sans", "Unbounded"]) {
        const faces = await document.fonts.load('700 24px "' + font + '"');
        if (!faces.length) throw new Error("Missing deck font: " + font);
      }
      await document.fonts.ready;
    });
    await page.pdf({
      path: temporary,
      preferCSSPageSize: true,
      printBackground: true,
      displayHeaderFooter: false,
      tagged: true,
    });
    await rename(temporary, output);
    console.log("Wrote " + output);
  } finally {
    await browser.close();
    await rm(temporary, { force: true });
  }
}

generate().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
