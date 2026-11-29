// Screenshot pages at the three target widths and report console errors.
// Usage: node scripts/shoot.mjs [baseUrl] [outDir] [--full] [--dark] [--only=/path]
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--")));
const [base = "http://localhost:3100", outDir = "screenshots"] = args.filter((a) => !a.startsWith("--"));
const only = [...flags].find((f) => f.startsWith("--only="))?.slice(7);
const full = flags.has("--full");
const dark = flags.has("--dark");

const pages = [
  { name: "landing", path: "/" },
  { name: "dashboard", path: "/dashboard" },
].filter((p) => !only || p.path === only);
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 1024, height: 1366 },
  { name: "mobile", width: 390, height: 844 },
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
let errors = 0;
for (const vp of viewports) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.name === "mobile" ? 2 : 1,
    colorScheme: dark ? "dark" : "light",
  });
  for (const p of pages) {
    const page = await ctx.newPage();
    page.on("console", (m) => {
      if (m.type() === "error" || m.type() === "warning") {
        errors++;
        console.log(`[${vp.name} ${p.path}] console.${m.type()}: ${m.text()}`);
      }
    });
    page.on("pageerror", (e) => {
      errors++;
      console.log(`[${vp.name} ${p.path}] pageerror: ${e.message}`);
    });
    await page.goto(base + p.path, { waitUntil: "networkidle" });
    if (full) {
      // Scroll through once so lazy images and in-view animations settle.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
      });
    }
    await page.waitForTimeout(3000);
    const file = `${outDir}/${p.name}-${vp.name}${dark ? "-dark" : ""}${full ? "-full" : ""}.png`;
    await page.screenshot({ path: file, fullPage: full });
    console.log("saved", file);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(errors ? `${errors} console errors/warnings` : "no console errors");
