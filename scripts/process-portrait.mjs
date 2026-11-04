/**
 * Close-up cutout with aggressive fringe trim:
 * key studio → erode subject inward (kills white jagged rim) → soft blur → bottom fade.
 */
import sharp from 'sharp';

const SRC =
  process.argv[2] ||
  'C:/Users/Owner/.cursor/projects/c-Users-Owner-Desktop-My-Projects-Portfolio-series-main/assets/AA9B9AC1-482E-469F-856F-BCA05066C5B9-38712350-756d-4f4f-b906-d1de35432bc1.jpg';

const OUT_W = 1100;
const OUT_H = 1034;

const meta = await sharp(SRC).rotate().metadata();
const w = meta.width;
const h = meta.height;

const { data, info } = await sharp(SRC)
  .rotate()
  .extract({
    left: Math.round(w * 0.1),
    top: 0,
    width: Math.round(w * 0.8),
    height: Math.round(h * 0.5),
  })
  .resize({ width: OUT_W, height: OUT_H, fit: 'cover', position: 'top' })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const n = width * height;
const at = (x, y) => y * width + x;

const isStudio = (i) => {
  const o = i * channels;
  const r = data[o];
  const g = data[o + 1];
  const b = data[o + 2];
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const sat = Math.max(r, g, b) - Math.min(r, g, b);
  return lum >= 226 && sat <= 36;
};

const bg = new Uint8Array(n);
const q = [];
const seed = (x, y) => {
  if (x < 0 || y < 0 || x >= width || y >= height) return;
  const i = at(x, y);
  if (bg[i] || !isStudio(i)) return;
  bg[i] = 1;
  q.push(i);
};
for (let x = 0; x < width; x++) {
  seed(x, 0);
  seed(x, height - 1);
}
for (let y = 0; y < height; y++) {
  seed(0, y);
  seed(width - 1, y);
}
while (q.length) {
  const i = q.pop();
  const x = i % width;
  const y = (i / width) | 0;
  seed(x - 1, y);
  seed(x + 1, y);
  seed(x, y - 1);
  seed(x, y + 1);
}

// Subject = not bg. Erode several times to cut white rim off the hoodie edge.
let mask = Buffer.alloc(n);
for (let i = 0; i < n; i++) mask[i] = bg[i] ? 0 : 255;

const erode = async (buf, times) => {
  let cur = buf;
  for (let t = 0; t < times; t++) {
    cur = await sharp(cur, { raw: { width, height, channels: 1 } })
      .threshold(128)
      .erode({ width: 3, height: 3 }) // may not exist in all sharp versions
      .raw()
      .toBuffer()
      .catch(async () => {
        // Fallback morphological erode
        const src = cur;
        const out = Buffer.alloc(n);
        for (let y = 1; y < height - 1; y++) {
          for (let x = 1; x < width - 1; x++) {
            let m = 255;
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                m = Math.min(m, src[at(x + dx, y + dy)]);
              }
            }
            out[at(x, y)] = m;
          }
        }
        return out;
      });
  }
  return cur;
};

// Prefer manual erode for compatibility
{
  let cur = mask;
  for (let t = 0; t < 5; t++) {
    const out = Buffer.alloc(n);
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        let m = 255;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) m = Math.min(m, cur[at(x + dx, y + dy)]);
        }
        out[at(x, y)] = m;
      }
    }
    cur = out;
  }
  mask = cur;
}

const alpha = await sharp(mask, { raw: { width, height, channels: 1 } }).blur(3.5).raw().toBuffer();

const fade = await sharp(
  Buffer.from(`
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#fff"/><stop offset="70%" stop-color="#fff"/><stop offset="100%" stop-color="#000"/>
  </linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
</svg>`),
)
  .resize(width, height)
  .grayscale()
  .raw()
  .toBuffer();

const rgba = Buffer.alloc(n * 4);
for (let i = 0; i < n; i++) {
  const o = i * channels;
  let r = data[o];
  let g = data[o + 1];
  let b = data[o + 2];
  let a = (alpha[i] / 255) * (fade[i] / 255);

  if (a < 0.92 && isStudio(i)) a = 0;

  if (a > 0 && a < 0.97) {
    const spill = Math.max(0, (Math.min(r, g, b) - 165) / 90);
    const k = spill * (1 - a);
    r = Math.round(r * (1 - k));
    g = Math.round(g * (1 - k));
    b = Math.round(b * (1 - k));
  }

  rgba[i * 4] = r;
  rgba[i * 4 + 1] = g;
  rgba[i * 4 + 2] = b;
  rgba[i * 4 + 3] = Math.round(Math.max(0, Math.min(1, a)) * 255);
}

await sharp(rgba, { raw: { width, height, channels: 4 } }).png().toFile('pic.png');
await sharp(rgba, { raw: { width, height, channels: 4 } })
  .flatten({ background: '#ffffff' })
  .jpeg({ quality: 92, mozjpeg: true })
  .toFile('pic1.jpeg');

console.log(`fringe-trimmed cutout ${width}x${height}`);
