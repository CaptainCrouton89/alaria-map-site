/**
 * Writes public/surround/world.webp, the small copy of the map that the surround reflects past
 * the world's edges. Built from the served tiles because public/alaria-world-map.webp has a watermark.
 *
 * Run: node scripts/build-surround-texture.mts
 */
import * as fs from 'fs';
import * as path from 'path';
import sharp from 'sharp';

const TILES = 'https://tiles.alariawiki.online/tiles-q85';
const LEVEL = 1;
const SIZE = 1024; // a power of two, for clean mipmaps

const config = await (await fetch(`${TILES}/config.json`)).json();
const width = config.imageWidth / 2 ** (config.maxZoom - LEVEL);
const height = config.imageHeight / 2 ** (config.maxZoom - LEVEL);
const across = Math.ceil(width / config.tileSize);
const down = Math.ceil(height / config.tileSize);

const tiles = await Promise.all(
  Array.from({ length: across * down }, async (_, i) => {
    const x = i % across;
    const y = Math.floor(i / across);
    const res = await fetch(`${TILES}/${LEVEL}/${x}/${y}.webp`);
    if (!res.ok) throw new Error(`tile ${LEVEL}/${x}/${y}: ${res.status}`);
    return { input: Buffer.from(await res.arrayBuffer()), left: x * config.tileSize, top: y * config.tileSize };
  }),
);
const sheet = await sharp({
  create: { width: across * config.tileSize, height: down * config.tileSize, channels: 3, background: '#000' },
}).composite(tiles).png().toBuffer();

const out = path.resolve(import.meta.dirname, '../public/surround/world.webp');
fs.mkdirSync(path.dirname(out), { recursive: true });
// The painted legend box would read as a mirrored label in Celestia, so sea from beside it covers it.
const LEGEND = { left: Math.round(SIZE * 0.855), top: Math.round(SIZE * 0.885), width: Math.round(SIZE * 0.145), height: Math.round(SIZE * 0.115) };
const plain = await sharp(sheet).extract({ left: 0, top: 0, width, height }).resize(SIZE, SIZE, { fit: 'fill' }).png().toBuffer();
const feather = Buffer.from(
  `<svg width="${LEGEND.width}" height="${LEGEND.height}"><filter id="f" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="5"/></filter><rect x="10" y="10" width="${LEGEND.width}" height="${LEGEND.height}" filter="url(#f)"/></svg>`,
);
const sea = await sharp(plain).extract({ ...LEGEND, left: LEGEND.left - LEGEND.width }).ensureAlpha().composite([{ input: feather, blend: 'dest-in' }]).png().toBuffer();
const { size } = await sharp(plain).composite([{ input: sea, left: LEGEND.left, top: LEGEND.top }]).webp({ quality: 62 }).toFile(out);
console.log(`${out} ${Math.round(size / 1024)} KB`);
