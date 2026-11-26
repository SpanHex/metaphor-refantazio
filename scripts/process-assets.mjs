// Crops, grades and converts the downloaded sources into optimised WebP in public/assets.
// Already-WebP official files are copied untouched (no re-encode) except for small -640 variants.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

sharp.cache(false);
const SRC = path.resolve('source-assets');
const IMG = path.resolve('public/assets/images');
const VID = path.resolve('public/assets/video');
for (const d of ['hero', 'environments', 'characters', 'ui', 'transitions', 'archive']) fs.mkdirSync(path.join(IMG, d), { recursive: true });
fs.mkdirSync(VID, { recursive: true });

const src = (f) => path.join(SRC, f);
const report = [];

async function emit(input, rel, { widths = [], q = 88 } = {}) {
  // input: sharp instance factory (called per output so streams are fresh)
  const base = await input().toBuffer({ resolveWithObject: true });
  const w0 = base.info.width;
  const sizes = [...new Set([w0, ...widths.filter((w) => w < w0)])].sort((a, b) => b - a);
  for (const w of sizes) {
    const out = w === w0 ? rel : rel.replace(/\.webp$/, `-${w}.webp`);
    let p = sharp(base.data);
    if (w !== w0) p = p.resize({ width: w, kernel: 'lanczos3' });
    const file = path.join(IMG, out);
    await p.webp({ quality: q, alphaQuality: 100, effort: 5, smartSubsample: true }).toFile(file);
    const m = await sharp(file).metadata();
    report.push({ out, w: m.width, h: m.height, kb: Math.round(fs.statSync(file).size / 1024) });
  }
}

const crop = (f, l, t, w, h) => () => sharp(src(f)).extract({ left: l, top: t, width: w, height: h });
const whole = (f) => () => sharp(src(f));

// --- environments & hero -------------------------------------------------
await emit(crop('E-colossus.jpg', 480, 0, 1440, 1036), 'hero/colossus-crown.webp', { widths: [960], q: 90 });
await emit(crop('D-crystal-vale.jpg', 0, 230, 1920, 810), 'environments/crystal-vale-panorama.webp', { widths: [1280], q: 88 });
await emit(crop('B-grand-trad-plaza.jpg', 640, 320, 2500, 1440), 'environments/grand-trad-plaza.webp', { widths: [1600, 960], q: 86 });
await emit(crop('C-gauntlet-runner.jpg', 640, 220, 2500, 1560), 'environments/gauntlet-runner.webp', { widths: [1600, 960], q: 86 });

// graded variants of the colossus for chapter VI
const crownBuf = await crop('E-colossus.jpg', 480, 0, 1440, 1036)().toBuffer();
const overlay = (r, g, b, a) => sharp({ create: { width: 1440, height: 1036, channels: 4, background: { r, g, b, alpha: a } } }).png().toBuffer();
const night = await sharp(crownBuf).modulate({ brightness: 0.62, saturation: 0.5 }).composite([{ input: await overlay(16, 26, 44, 0.55) }]).png().toBuffer();
const dawn = await sharp(crownBuf).modulate({ brightness: 1.04, saturation: 1.15 }).composite([{ input: await overlay(197, 140, 70, 0.28) }]).png().toBuffer();
await emit(() => sharp(night), 'environments/colossus-night.webp', { q: 88 });
await emit(() => sharp(dawn), 'environments/colossus-dawn.webp', { q: 88 });

// --- characters ------------------------------------------------------------
await emit(crop('F-menu-awaken.jpg', 1250, 0, 850, 780), 'characters/archetype-face.webp', { q: 90 });
for (const n of ['protagonist', 'gallica', 'strohl', 'hulkenberg', 'heismay']) {
  const f = `official-portrait-${n}.webp`;
  const dest = path.join(IMG, `characters/${n}.webp`);
  fs.writeFileSync(dest, fs.readFileSync(src(f))); // untouched original, no re-encode
  const m = await sharp(src(f)).metadata();
  report.push({ out: `characters/${n}.webp`, w: m.width, h: m.height, kb: Math.round(fs.statSync(dest).size / 1024), note: 'copied' });
  const v = path.join(IMG, `characters/${n}-640.webp`);
  await sharp(src(f)).resize({ width: 640 }).webp({ quality: 90, alphaQuality: 100 }).toFile(v);
  const mv = await sharp(v).metadata();
  report.push({ out: `characters/${n}-640.webp`, w: mv.width, h: mv.height, kb: Math.round(fs.statSync(v).size / 1024) });
}
// --- ui / transitions ------------------------------------------------------
await emit(whole('official-paint-splash.png'), 'ui/paint-splash.webp', { widths: [830], q: 90 });
fs.writeFileSync(path.join(IMG, 'ui/brush-swatch.webp'), fs.readFileSync(src('official-brush-swatch.webp')));
fs.writeFileSync(path.join(IMG, 'transitions/misty-frame.webp'), fs.readFileSync(src('official-misty-frame.webp')));

// --- archive -----------------------------------------------------------------
await emit(whole('official-keyart.jpg'), 'archive/royal-tournament-keyart.webp', { q: 92 });
await emit(whole('F-menu-awaken.jpg'), 'archive/menu-awaken.webp', { widths: [1280], q: 88 });
await emit(whole('G-title-screen.jpg'), 'archive/title-screen.webp', { q: 90 });
await emit(whole('A-grand-trad-jp.jpg'), 'archive/grand-trad-jp.webp', { q: 92 });
for (const [f, o] of [
  ['official-story-still.webp', 'crowd-gab'],
  ['official-feature-crowd.webp', 'capital-gaze'],
  ['official-feature-gaze.webp', 'world-map'],
  ['official-feature-map.webp', 'desert-road'],
  ['official-misty-frame.webp', 'story-still'],
]) {
  fs.writeFileSync(path.join(IMG, `archive/${o}.webp`), fs.readFileSync(src(f)));
  const m = await sharp(src(f)).metadata();
  report.push({ out: `archive/${o}.webp`, w: m.width, h: m.height, kb: Math.round(fs.statSync(src(f)).size / 1024), note: 'copied' });
}
// 800w thumbs for medallions / archive
for (const [name, cr] of [
  ['thumb-grand-trad', crop('B-grand-trad-plaza.jpg', 640, 320, 2500, 1440)],
  ['thumb-gauntlet', crop('C-gauntlet-runner.jpg', 640, 220, 2500, 1560)],
  ['thumb-crystal-vale', crop('D-crystal-vale.jpg', 0, 230, 1920, 810)],
  ['thumb-colossus', crop('E-colossus.jpg', 480, 0, 1440, 1036)],
]) {
  const f = path.join(IMG, `archive/${name}.webp`);
  await cr().resize({ width: 800 }).webp({ quality: 86 }).toFile(f);
  const m = await sharp(f).metadata();
  report.push({ out: `archive/${name}.webp`, w: m.width, h: m.height, kb: Math.round(fs.statSync(f).size / 1024) });
}

// --- video posters -----------------------------------------------------------
for (const [f, o] of [['youtube-awaken-poster.jpg', 'awaken-poster'], ['youtube-story-poster.jpg', 'story-trailer-poster']]) {
  const out = path.join(VID, `${o}.webp`);
  await sharp(src(f)).webp({ quality: 88 }).toFile(out);
  const m = await sharp(out).metadata();
  report.push({ out: `video/${o}.webp`, w: m.width, h: m.height, kb: Math.round(fs.statSync(out).size / 1024) });
}

console.table(report);
fs.writeFileSync(path.resolve('source-assets/output-report.json'), JSON.stringify(report, null, 2));




