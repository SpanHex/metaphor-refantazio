// Downloads the selected reference artwork into source-assets/ (kept OUT of public/).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT = path.resolve('source-assets');
fs.mkdirSync(OUT, { recursive: true });
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36';
const OFF = 'https://metaphor.atlus.com/media/img';

const SOURCES = [
  ['A-grand-trad-jp.jpg', 'https://www.atlus.co.jp/wp-content/uploads/2023/06/news0612_img03-m9gahnr1c.jpg'],
  ['B-grand-trad-plaza.jpg', 'https://i.imgur.com/mI0ZcK4.jpeg'],
  ['C-gauntlet-runner.jpg', 'https://images.rpgsite.net/image/da49c9a1/137489/original/Metaphor-ReFantazio_20240507_19.jpg'],
  ['D-crystal-vale.jpg', 'https://images3.alphacoders.com/138/1381750.jpg'],
  ['E-colossus.jpg', 'https://images7.alphacoders.com/138/1381748.jpg'],
  ['F-menu-awaken.jpg', 'https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A0%2Ccw%3A3840%2Cch%3A2160%2Cq%3A80%2Cw%3A2560/33NogVysY9GU9LNNtirrub.jpg'],
  ['G-title-screen.jpg', 'https://assets.st-note.com/img/1738468993-jOAzTrpI0atmSex59l1fUG3W.jpg?width=1200'],
  ['official-keyart.jpg', `${OFF}/hero/hero-art.jpg`],
  ['official-story-still.webp', `${OFF}/story/ss-story.webp`],
  ['official-misty-frame.webp', `${OFF}/story/text-frame.webp`],
  ['official-feature-crowd.webp', `${OFF}/features/an-features-01.webp`],
  ['official-feature-gaze.webp', `${OFF}/features/an-features-02.webp`],
  ['official-feature-map.webp', `${OFF}/features/an-features-03.webp`],
  ['official-feature-desert.webp', `${OFF}/features/an-features-04.webp`],
  ['official-brush-swatch.webp', `${OFF}/features/tb-features.webp`],
  ['official-paint-splash.png', `${OFF}/characters/chara-portrait-bg.png`],
  ['official-portrait-protagonist.webp', `${OFF}/characters/chara-portrait-01.webp`],
  ['official-portrait-gallica.webp', `${OFF}/characters/chara-portrait-02.webp`],
  ['official-portrait-strohl.webp', `${OFF}/characters/chara-portrait-03.webp`],
  ['official-portrait-hulkenberg.webp', `${OFF}/characters/chara-portrait-04.webp`],
  ['official-portrait-heismay.webp', `${OFF}/characters/chara-portrait-05.webp`],
  ['youtube-awaken-poster.jpg', 'https://i.ytimg.com/vi/GfgkVGFhN8A/maxresdefault.jpg'],
  ['youtube-story-poster.jpg', 'https://i.ytimg.com/vi/f5IWiqGKcQg/maxresdefault.jpg'],
];

const manifest = [];
for (const [file, url] of SOURCES) {
  const dest = path.join(OUT, file);
  if (!fs.existsSync(dest) || fs.statSync(dest).size < 1000) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) { console.error('FAIL', res.status, url); process.exitCode = 1; continue; }
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  }
  const m = await sharp(dest).metadata();
  manifest.push({ file, url, width: m.width, height: m.height, format: m.format });
  console.log('ok', file, m.width + 'x' + m.height);
}
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
