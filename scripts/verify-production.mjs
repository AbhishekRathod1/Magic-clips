import { readFile, stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import assert from 'node:assert/strict';
import { siteConfig } from '../src/config/siteConfig.js';
import { creations } from '../src/data/creations.js';
import { videos } from '../src/data/videos.js';
import { photos } from '../src/data/photos.js';
import { services } from '../src/data/services.js';
import { portfolioImageVariants } from '../src/data/portfolioImageVariants.js';

const directory = resolve(process.argv[2] || 'dist');
const html = await readFile(resolve(directory, 'index.html'), 'utf8');
const expectedTitle = siteConfig.pageTitle.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
assert.ok(html.includes(`<title>${expectedTitle}</title>`), 'Required production page title');
for (const property of ['og:type', 'og:title', 'og:description', 'og:image', 'og:image:alt']) assert.ok(html.includes(`property="${property}"`), `Missing ${property}`);
assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
assert.ok(html.includes('name="description"'));
assert.ok(!/<iframe/i.test(html), 'No external video iframe in initial HTML');
const assets = new Set(['/favicon.svg', '/favicon-32.png', '/apple-touch-icon.png', siteConfig.socialImage, '/robots.txt', '/_headers']);
for (const match of html.matchAll(/(?:src|href)="(\/[^"?#]+)[^"]*"/g)) assets.add(match[1]);
for (const item of [...creations, ...videos, ...photos, ...services]) for (const key of ['poster', 'src', 'thumbnail', 'image', 'originalImage']) if (item[key]?.startsWith('/')) assets.add(item[key]);
for (const variants of Object.values(portfolioImageVariants)) for (const variant of variants) assets.add(variant.src);
for (const url of assets) {
  const path = resolve(directory, `.${url}`);
  assert.ok(path.startsWith(`${directory}${sep}`), `Unsafe asset path ${url}`);
  assert.ok((await stat(path)).size > 0, `Empty asset: ${url}`);
}
for (const photo of photos) assert.ok(photo.image.endsWith('.webp'), `Photo must use WebP: ${photo.image}`);
for (const video of videos) {
  assert.ok(video.src?.startsWith('/videos/') && video.src.endsWith('.mp4'), `Video must use a local MP4: ${video.title}`);
  if (video.instagramUrl) {
    const reel = new URL(video.instagramUrl);
    assert.ok(reel.protocol === 'https:' && reel.hostname === 'www.instagram.com' && reel.pathname.startsWith('/reel/'), `Invalid Instagram reel: ${video.title}`);
  }
}
assert.ok(!html.includes('/src/main.jsx'), 'Build must reference bundled JavaScript');
console.log(`Production checks passed: SEO metadata, ${assets.size} local assets, WebP photos, favicon variants, and static bundle entry points.`);
