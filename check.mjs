import { chromium } from "playwright-core";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 850 },
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(15000);
  page.on("pageerror", console.error);
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text());
  });
  await page.goto("http://127.0.0.1:5173", { waitUntil: "networkidle" });
  for (const name of ["flux", "orbit", "coil"]) {
    await page.waitForTimeout(350);
    const data = await page.locator("canvas").evaluate((c) => c.toDataURL());
    assert(data.length > 30000);
    if (process.env.POSTERS)
      writeFileSync(
        ".wrangler/" + name + ".png",
        Buffer.from(data.split(",")[1], "base64"),
      );
    if (name === "flux") await page.screenshot({ path: "desktop.jpg" });
    await page.click('[aria-label="Next sculpture"]');
  }
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.waitForTimeout(200);
    assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth));
    if (width === 390) {
      await page.screenshot({ path: "mobile.jpg" });
      await page.click("#menu");
      await page.click("nav a");
    }
  }
  for (const b of await page.locator(".filters button").all()) await b.click();
  await page.click(".filters button");
  for (const b of await page.locator(".art").all()) {
    await b.click();
    await page.click("#story [data-start]");
    await page.click(".close");
  }
  for (const s of await page.locator("summary").all()) {
    await s.click();
    await s.click();
  }
  await page.click("header button");
  await page.click("form .primary");
  assert(await page.locator("form:invalid").count());
  for (const [key, val] of Object.entries({
    name: "Test",
    email: "test@example.com",
    timeline: "June",
    budget: "Open",
    brief: "Test submission from automated QA",
  }))
    await page.fill("[name=" + key + "]", val);
  await page.click("form .primary");
  await page.getByText("Inquiry saved").waitFor();
  assert(
    await page.evaluate(() =>
      [...document.links].every(
        (a) => !a.hash || document.getElementById(a.hash.slice(1)),
      ),
    ),
  );
  console.log("Passed");
} finally {
  await browser.close();
}
