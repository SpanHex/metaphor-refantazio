// Generates static paper textures (tiled, low-opacity overlays — never animated).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT = path.resolve('public/assets/textures');
fs.mkdirSync(OUT, { recursive: true });

const grain = (freq, oct, seed, alphaMul) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
<filter id="n" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${oct}" seed="${seed}" stitchTiles="stitch"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 ${alphaMul} -${alphaMul * 0.42}"/>
</filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;

await sharp(Buffer.from(grain(0.85, 3, 7, 2.4))).webp({ quality: 80, alphaQuality: 80 }).toFile(path.join(OUT, 'paper-grain.webp'));
await sharp(Buffer.from(grain(0.012, 4, 21, 3.2))).webp({ quality: 80, alphaQuality: 80 }).toFile(path.join(OUT, 'paper-fibre.webp'));
for (const f of fs.readdirSync(OUT)) console.log(f, fs.statSync(path.join(OUT, f)).size);

