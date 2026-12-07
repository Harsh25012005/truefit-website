/**
 * Builds the site icons from the vector TF mark in components/logo.tsx:
 *   app/icon.svg, app/favicon.ico, app/apple-icon.png, public/icon-192.png, public/icon-512.png
 *
 * Run from the website folder after changing the logo:  node scripts/generate-icons.mjs
 * Uses sharp, which is installed together with Next.js.
 */
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const logo = await readFile(new URL("../components/logo.tsx", import.meta.url), "utf8");
const pathOf = (name) => {
  const match = logo.match(new RegExp(`export const ${name} =\\s*"([^"]+)"`));
  if (!match) throw new Error(`Could not find ${name} in components/logo.tsx`);
  return match[1];
};
const T = pathOf("TF_MARK_T");
const F = pathOf("TF_MARK_F");

const svg = (radius) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" rx="${radius}" fill="#2563EB"/><path d="${T}" fill="#fff"/><path d="${F}" fill="#fff"/></svg>`;

const png = (size, radius = 232) =>
  sharp(Buffer.from(svg(radius)), { density: 288 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

const out = (p) => new URL(`../${p}`, import.meta.url);

await writeFile(out("app/icon.svg"), svg(232) + "\n");
await writeFile(out("public/icon-192.png"), await png(192));
await writeFile(out("public/icon-512.png"), await png(512));
// iOS rounds the corners itself, so the Apple icon is a full square.
await writeFile(out("app/apple-icon.png"), await png(180, 0));

// favicon.ico holding 16, 32 and 48 px PNGs.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(s)));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
const directory = Buffer.alloc(16 * sizes.length);
let offset = header.length + directory.length;
sizes.forEach((size, i) => {
  const at = i * 16;
  directory.writeUInt8(size, at);
  directory.writeUInt8(size, at + 1);
  directory.writeUInt16LE(1, at + 4);
  directory.writeUInt16LE(32, at + 6);
  directory.writeUInt32LE(images[i].length, at + 8);
  directory.writeUInt32LE(offset, at + 12);
  offset += images[i].length;
});
await writeFile(out("app/favicon.ico"), Buffer.concat([header, directory, ...images]));

console.log("Icons written.");
