// Optional asset-maintenance tool. Builds use checked-in fonts, without downloads.
import { mkdir, writeFile } from 'node:fs/promises';
const output = new URL('../public/fonts/', import.meta.url);
await mkdir(output, { recursive: true });
const cssUrl = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400..700&family=Playfair+Display:ital,wght@0,400..600;1,400..500&display=swap';
const response = await fetch(cssUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' } });
if (!response.ok) throw new Error(`Font stylesheet download failed: ${response.status}`);
const css = await response.text();
const faces = [...css.matchAll(/\/\* latin \*\/\s*(@font-face\s*\{[\s\S]*?\})/g)].map((match) => match[1]);
if (faces.length !== 3) throw new Error(`Expected three Latin font faces; received ${faces.length}.`);
const localFaces = [];
for (const face of faces) {
  const name = face.includes('DM Sans') ? 'dm-sans-latin' : face.includes('font-style: italic') ? 'playfair-display-italic-latin' : 'playfair-display-latin';
  const url = face.match(/url\(([^)]+)\)/)[1];
  const font = await fetch(url);
  if (!font.ok) throw new Error(`Font download failed: ${font.status}`);
  const bytes = new Uint8Array(await font.arrayBuffer());
  await writeFile(new URL(`${name}.woff2`, output), bytes);
  localFaces.push(face.replace(url, `/fonts/${name}.woff2`));
  console.log(`${name}: ${bytes.length} bytes`);
}
await writeFile(new URL('../src/styles/fonts.css', import.meta.url), `${localFaces.join('\n\n')}\n`);
for (const [directory, label] of [['dmsans', 'DM-Sans'], ['playfairdisplay', 'Playfair-Display']]) {
  const license = await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${directory}/OFL.txt`);
  if (!license.ok) throw new Error(`Font license download failed: ${license.status}`);
  await writeFile(new URL(`${label}-OFL.txt`, output), await license.text());
}
