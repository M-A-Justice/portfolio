import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Static assets are committed, so deployment does not depend on image generation.
await sharp('docs/branding/social-preview.svg').png().toFile('public/images/social-preview.png');
const icon = await readFile('app/icon.svg');
await sharp(icon).resize(180, 180).png().toFile('app/apple-icon.png');

// An ICO containing a PNG image is supported by modern browsers and Windows.
const png = await sharp(icon).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = 32;
header[7] = 32;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
await writeFile('app/favicon.ico', Buffer.concat([header, png]));
