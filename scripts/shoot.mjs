import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = path.resolve("screens");
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { name: "1920", w: 1920, h: 1080 },
  { name: "1440", w: 1440, h: 900 },
  { name: "1024", w: 1024, h: 768 },
  { name: "768", w: 768, h: 1024 },
  { name: "390", w: 390, h: 844 },
];

const PINS = [
  { id: "pin-prologue", slug: "00-prologue", expectedRoman: "—" },
  { id: "pin-euchronia", slug: "01-euchronia", expectedRoman: "I" },
  { id: "pin-royal-magic", slug: "02-royal-magic", expectedRoman: "II" },
  { id: "pin-horizon", slug: "03-horizon", expectedRoman: "III" },
  { id: "pin-companions", slug: "04-companions", expectedRoman: "IV" },
  { id: "pin-archetypes", slug: "05-archetypes", expectedRoman: "V" },
  { id: "pin-weight", slug: "06-weight", expectedRoman: "VI" },
  { id: "pin-tournament", slug: "07-tournament", expectedRoman: "VII" },
];

const PCTS = [0, 0.25, 0.5, 0.75, 1.0];
const IGNORE_ORIGINS = ["youtube.com", "youtube-nocookie.com", "ytimg.com", "google.com", "doubleclick.net", "gstatic.com"];
const isExternalMedia = (url = "") => IGNORE_ORIGINS.some((d) => url.includes(d));

const browser = await chromium.launch();
const report = { passes: [], failures: [] };

async function runPass(vp, reduced = false) {
  const dir = path.join(OUT, reduced ? `${vp.name}-reduced` : vp.name);
  fs.mkdirSync(dir, { recursive: true });

  const ctx = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  const page = await ctx.newPage();

  const errors = [];
  const failedReqs = [];

  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      const loc = msg.location()?.url || "";
      if (!isExternalMedia(loc) && !msg.text().includes("youtube")) {
        errors.push(`console.error: ${msg.text()} (${loc})`);
      }
    }
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && !isExternalMedia(res.url())) {
      failedReqs.push(`${res.status()} ${res.url()}`);
    }
  });

  // Track CLS across initial font swap & hydration
  await page.addInitScript(() => {
    window.__cls = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.__cls += entry.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });

  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForFunction(() => !document.body.classList.contains("is-loading"), { timeout: 15000 });
  await page.waitForTimeout(700);

  const fontMeta = await page.evaluate(async () => {
    await document.fonts.ready;
    const loaded = [...new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family))];
    const cambriaLocal = document.fonts.check("16px Cambria");
    const caladeaDeclared = [...document.fonts].some((f) => f.family.toLowerCase().includes("caladea"));
    return { loaded, cambriaLocal, caladeaDeclared };
  });
  const loadedFonts = fontMeta.loaded;
  const hasBodyFont = loadedFonts.some((f) => f.toLowerCase().includes("caladea")) || (fontMeta.cambriaLocal && fontMeta.caladeaDeclared);
  const hasFonts = ["Gloock", "Cinzel"].every((name) =>
    loadedFonts.some((f) => f.toLowerCase().includes(name.toLowerCase())),
  ) && hasBodyFont;
  const clsAfterLoad = await page.evaluate(() => Number((window.__cls || 0).toFixed(4)));

  const scrollToY = async (y) => {
    await page.evaluate((target) => {
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { immediate: true });
      } else {
        window.scrollTo(0, target);
      }
      window.__st?.update();
    }, Math.max(0, Math.round(y)));
    await page.waitForTimeout(550);
  };

  const readHud = () =>
    page.evaluate(() => ({
      hudNum: document.querySelector(".hud-num")?.textContent?.trim() || "",
      hudTitle: document.querySelector(".hud-title")?.textContent?.trim() || "",
      hudVisible: document.querySelector(".hud")?.classList.contains("is-visible") || false,
    }));

  const hudChecks = [];

  if (!reduced) {
    for (const pin of PINS) {
      const bounds = await page.evaluate((id) => {
        const st = window.__st?.getById(id);
        return st ? { start: st.start, end: st.end } : null;
      }, pin.id);

      if (bounds) {
        for (const p of PCTS) {
          const y = bounds.start + (bounds.end - bounds.start) * p;
          await scrollToY(y);
          const hud = await readHud();
          if (p >= 0.25 && p <= 0.75) {
            hudChecks.push({ pin: pin.id, p, expected: pin.expectedRoman, got: hud.hudNum, ok: hud.hudNum === pin.expectedRoman });
          }
          // Capture all 5 steps on primary 1920 & 390, and 0/50/100 on intermediate viewports
          if (vp.name === "1920" || vp.name === "390" || p === 0 || p === 0.5 || p === 1) {
            await page.screenshot({ path: path.join(dir, `${pin.slug}-${Math.round(p * 100)}.png`) });
          }
        }
      } else {
        // Mobile unpinned sections (horizon / companions)
        const secId = pin.id.replace("pin-", "");
        const rect = await page.evaluate((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { top: r.top + window.scrollY, height: el.offsetHeight };
        }, secId);
        if (rect) {
          await scrollToY(rect.top);
          await page.screenshot({ path: path.join(dir, `${pin.slug}-top.png`) });
          await scrollToY(rect.top + rect.height * 0.45);
          await page.screenshot({ path: path.join(dir, `${pin.slug}-mid.png`) });
        }
      }
    }

    // Epilogue, Archive & Footer
    for (const [sel, slug] of [["#epilogue", "08-epilogue"], ["#archive", "09-archive"], [".ftr", "10-footer"]]) {
      const top = await page.evaluate((s) => {
        const el = document.querySelector(s);
        return el ? el.getBoundingClientRect().top + window.scrollY : null;
      }, sel);
      if (top !== null) {
        await scrollToY(top);
        await page.screenshot({ path: path.join(dir, `${slug}.png`) });
      }
    }

    // Reverse scroll checks through VII and II (proving scrub works backwards)
    if (vp.name === "1920" || vp.name === "1440") {
      for (const pinId of ["pin-tournament", "pin-royal-magic"]) {
        const bounds = await page.evaluate((id) => {
          const st = window.__st?.getById(id);
          return st ? { start: st.start, end: st.end } : null;
        }, pinId);
        if (bounds) {
          for (const p of [0.75, 0.25]) {
            await scrollToY(bounds.start + (bounds.end - bounds.start) * p);
            await page.screenshot({ path: path.join(dir, `rev-${pinId}-${Math.round(p * 100)}.png`) });
          }
        }
      }
    }
  } else {
    // Reduced motion pass: sample key chapters statically
    for (const [id, slug] of [
      ["prologue", "00-prologue"],
      ["euchronia", "01-euchronia"],
      ["royal-magic", "02-royal-magic"],
      ["horizon", "03-horizon"],
      ["companions", "04-companions"],
      ["archetypes", "05-archetypes"],
      ["tournament", "07-tournament"],
      ["archive", "09-archive"],
    ]) {
      const top = await page.evaluate((elId) => {
        const el = document.getElementById(elId);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      }, id);
      await scrollToY(top);
      await page.screenshot({ path: path.join(dir, `${slug}.png`) });
    }
  }

  // Check broken images
  const brokenImgs = await page.evaluate(() =>
    [...document.querySelectorAll("img")]
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.getAttribute("src")),
  );

  // Check Menu keyboard open/close on 1440 pass
  let menuWorks = true;
  if (vp.name === "1440" && !reduced) {
    await scrollToY(0);
    await page.click(".nav-menu-btn");
    await page.waitForTimeout(550);
    const opened = await page.evaluate(() => !document.getElementById("site-menu")?.hasAttribute("hidden"));
    await page.keyboard.press("Escape");
    await page.waitForTimeout(650);
    const closed = await page.evaluate(() => document.getElementById("site-menu")?.hasAttribute("hidden"));
    menuWorks = Boolean(opened && closed);
  }

  const summary = {
    viewport: `${vp.w}x${vp.h}`,
    reduced,
    cls: clsAfterLoad,
    loadedFonts,
    cambriaLocal: fontMeta.cambriaLocal,
    caladeaDeclared: fontMeta.caladeaDeclared,
    hasRequiredFonts: hasFonts,
    hudMismatches: hudChecks.filter((h) => !h.ok),
    brokenImgs,
    failedReqs,
    errors,
    menuWorks,
  };
  report.passes.push(summary);
  if (!hasFonts || brokenImgs.length || failedReqs.length || errors.length || !menuWorks || clsAfterLoad > 0.05) {
    report.failures.push(summary);
  }

  await ctx.close();
}

for (const vp of VIEWPORTS) await runPass(vp, false);
for (const vp of [VIEWPORTS[1], VIEWPORTS[4]]) await runPass(vp, true);

await browser.close();
fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (report.failures.length) {
  console.error("VERIFICATION FAILURES DETECTED");
  process.exitCode = 1;
}
