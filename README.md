# magic_clips.ai

A premium creative portfolio built with React, Vite, JavaScript, Tailwind CSS v4, Framer Motion, and Lucide React. It builds to ordinary static files for Cloudflare Pages. No backend, accounts, or payment system is required.

Source repository: [AbhishekRathod1/Magic-clips](https://github.com/AbhishekRathod1/Magic-clips).

**Status:** deployed to [magic-clips.vercel.app](https://magic-clips.vercel.app) on Vercel. The site contains seven supplied photo designs and three uploaded videos: Dhanvika and Samanvitha Sri birthday invitations, plus a first-anniversary greeting for Vishweswaran and Arthy. Videos play on the website, with optional Instagram reel links below them. The business WhatsApp number is configured in Vercel; decorative sample artwork and the sharing-image placeholder remain configurable. See [the content inventory](docs/portfolio-content.md).

## 1. Install dependencies

Use **Node.js 24** and npm. The version is recorded in `.nvmrc`.

```sh
npm ci
```

Use `npm ci` for a clean, reproducible install from `package-lock.json`. When intentionally adding/updating dependencies, use `npm install` and commit the updated lockfile. On Windows PowerShell, use `npm.cmd` instead of `npm` if script execution policy blocks `npm.ps1`.

On Windows, stop running Vite servers before `npm ci`; native dependencies can be locked while a server is using them.

## 2. Run locally and verify production

```sh
npm run dev
```

Open the URL printed by Vite. To verify the production output:

```sh
npm run build
npm run check:production
npm run preview
```

The build output is **`dist/`**. Preview serves the built site locally; it does not deploy it. `check:production` verifies built SEO tags, asset references, WebP portfolio images, and icons. It can also check another output directory: `node scripts/verify-production.mjs path/to/output`.

## 3. Add a video

Videos play directly on the website using native MP4 controls. YouTube is no longer used.
Copy a browser-compatible H.264/AAC MP4 into **`public/videos/`**, add a WebP thumbnail, then append an object in **`src/data/videos.js`**:

```js
{
  id: 'princess-birthday',
  title: 'Princess Birthday Invitation',
  category: 'Birthday',
  description: 'A dreamy invitation personalized for your birthday star.',
  src: '/videos/princess-birthday.mp4',
  thumbnail: '/images/portfolio/princess-birthday.webp',
  instagramUrl: 'https://www.instagram.com/reel/YOUR_REEL_ID/',
  width: 848,
  height: 478,
  duration: 10, // seconds
  featured: true,
}
```

Use one of: `Birthday`, `Wedding`, `Anniversary`, `Baby Announcement`, `Personalized Wishes`, `Other Creations`. Record the actual dimensions and duration of your file. `instagramUrl` is optional; when provided, **View on Instagram** appears at the bottom of the card and below the video preview, opening the reel in a new tab. Keep the full reel URL; remove optional tracking parameters.

A card click plays the MP4 in the website preview with native volume, seek, fullscreen, and mobile inline controls. Files load only after a visitor opens a preview. Playback stops when it closes. If a browser blocks automatic playback, a **Play video** button is offered. Failed loads offer a retry and the Instagram link. No YouTube script, iframe, account, or backend is required.

Featured videos automatically populate the homepage selection through `src/data/creations.js`; the first featured video appears in the hero. Featured photos follow `featured` in `photos.js`. Titles, descriptions, source paths, thumbnails, and social links are not duplicated in components.

Keep uploads compact and within your static host’s per-file size limit. Optimize/export large source videos before adding them. The supplied first video is approximately 1.2 MB, uses H.264/AAC, and is preserved byte-for-byte.
## 4. Add a photo

Put an optimized WebP in **`public/images/portfolio/`**, then add an object to **`src/data/photos.js`**:

```js
{
  id: 'summer-portrait',
  title: 'A Summer Daydream',
  category: 'AI Portraits',
  image: '/images/portfolio/summer-portrait.webp',
  description: 'A warm, expressive portrait transformation.',
  featured: true,
  originalImage: '/images/portfolio/summer-original.webp', // optional
}
```

Categories: `Birthday Posters`, `Wedding Posters`, `AI Portraits`, `Baby Posters`, `Background Removal`, `Creative Transformations`.

The gallery updates automatically. `originalImage` enables the before-and-after view; use aligned images with matching dimensions. The comparison supports mouse, touch, arrow keys, Home, and End. `usesDemoPhotos` is already `false` for the supplied artwork. No original/edited pairs were supplied, so the comparison section waits for an entry with a real `originalImage`; its component remains available. Optional `alt`, `width`, and `height` describe the image and its actual output dimensions.

For new source photos, an optional tool generates WebPs at 480, 800, and 1200 pixels, preserves aspect ratio/transparency, applies orientation, and registers responsive sizes:

```sh
npm run image:optimize -- ./my-photo.jpg summer-portrait
npm run image:optimize -- ./my-original.jpg summer-original
```

Choose a unique lowercase slug. This writes the named files and updates `src/data/portfolioImageVariants.js`. It never enlarges a small source. You can also copy an already-optimized WebP and add the data object directly; unregistered images still work responsively using their main URL.

`npm run images:portfolio` regenerates the original placeholder artwork only. It overwrites bundled placeholder filenames and resets their variant manifest; do not run it after replacing those files or adding production images.

## 5. Update WhatsApp

Edit **`src/config/siteConfig.js`**:

```js
whatsappNumber: 'YOUR_INTERNATIONAL_NUMBER',
whatsappDefaultMessage: 'Hi! I would love to create something personalized.',
```

Include the country code. Spaces, `+`, parentheses, and hyphens are normalized to digits. Replace the existing `whatsappNumber` expression with your number to configure it directly in this one file.

Alternatively, copy `.env.example` to `.env` and set `VITE_WHATSAPP_NUMBER`. The optional environment override is read at build time. Restart Vite after changing environment variables. `.env.example` itself is not loaded automatically. Invalid or missing numbers use a visibly labeled demo number, which is not a working business contact.

Shared helpers in `src/lib/contact.js` generate messages containing the design title, category, brand name, and request for personalization. Cards, previews, comparisons, service orders, the contact CTA, and the floating button all use the same number. WhatsApp opens in a new tab; nothing sends a message automatically. Vite environment variables are public browser configuration, not secrets.

## 6. Update Instagram and brand details

Change `instagramUsername` and `instagramProfileUrl` together in **`src/config/siteConfig.js`**. The username is stored without `@` (a leading `@` is also normalized).

The Navbar Follow button, homepage Instagram section, About button, and footer icon all read these settings. The same file contains the brand name, tagline, website description, public site URL, and social image path/alt text.

Services are editable in `src/data/services.js`. Their sample links select a video or photo category using shareable query/hash URLs, such as `?videoCategory=Wedding#video-portfolio`. Browser Back/Forward and direct reloads preserve the selection.

## 7. Deploy through Cloudflare Pages

1. Push this project to the linked GitHub repository, including `package-lock.json`, `public/`, and the font licenses. `.gitignore` excludes dependencies, build output, local environment files, browser QA artifacts, and Wrangler state.
2. In Cloudflare, open **Workers & Pages**, continue to **Pages**, and import the GitHub repository.
3. Set the production branch to your repository's branch, usually `main`.
4. Configure:

| Setting | Value |
| --- | --- |
| Framework preset | React (Vite) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Repository root |
| Node version | `24` (`.nvmrc`; optionally set `NODE_VERSION=24`) |

5. If needed, add `VITE_WHATSAPP_NUMBER` to the **build** environment. Neither an environment file nor an API/server secret is required for the static site.
6. Set `siteUrl` in `src/config/siteConfig.js`, or `VITE_SITE_URL` in the build environment, to your final public origin once known, such as `https://your-domain.com`. Until then, builds on Pages automatically use `CF_PAGES_URL` for absolute sharing URLs, canonical metadata, and the sitemap.
7. Start the Cloudflare deployment. Only after Cloudflare reports success and supplies a live URL is deployment complete. Visit that URL to verify galleries, native video playback, Instagram reel links, contact links, and mobile navigation.
8. If adding a custom domain later, update the configured origin and rebuild so canonical, sitemap, and sharing URLs use it.

Cloudflare's documented [React/Vite build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/) are `npm run build` and `dist`. Follow its [Git integration guide](https://developers.cloudflare.com/pages/get-started/git-integration/) when connecting the repository.

This site uses section anchors and query parameters, so it needs no client router or custom redirect rules. Cloudflare Pages provides its [default SPA fallback](https://developers.cloudflare.com/pages/configuration/serving-pages/) when no top-level `404.html` exists. Asset paths are root-relative for a domain-root deployment. GitHub compatibility refers to source control/CI; deployment beneath a GitHub Pages subdirectory would require a separate base-path change.

The GitHub workflow in `.github/workflows/build.yml` runs `npm ci`, the production build, and production asset checks on pushes and pull requests. It checks the source without publishing anything or requiring Cloudflare credentials.

## Deploy to Vercel

Live production site: **https://magic-clips.vercel.app**. Vercel project `magic-clips` is connected to this GitHub repository. Production and preview builds have the configured business WhatsApp number stored in Vercel's environment settings.

Import [this repository](https://github.com/AbhishekRathod1/Magic-clips) in Vercel, select the Vite framework, and deploy the `main` branch. `vercel.json` configures the build, `dist` output directory, and security/cache headers. No backend or paid add-on is required.

For command-line deployment, run `npx vercel login`, then `npx vercel --prod` from the project root. The local `.vercel/` link is excluded from Git; `.vercelignore` excludes environment files and local QA artifacts from uploads.

Set `VITE_WHATSAPP_NUMBER` in Vercel's production environment to your international business number (digits only). The checked-in `.env.example` is a template and is not loaded by production builds. Set `VITE_SITE_URL` for a custom domain; otherwise the build uses Vercel's `VERCEL_PROJECT_PRODUCTION_URL` for canonical metadata and the sitemap. Rebuild after changing build environment variables.

## SEO and social sharing

The required page title is **magic_clips.ai | AI Videos, Invitations & Creative Photo Editing**. `scripts/seo.mjs` injects the title, description, Open Graph, and Twitter card metadata into the built HTML, so crawlers do not need JavaScript to read them. Changing `siteConfig.js` requires a rebuild. Site content remains a client-rendered React application; this is not server rendering or pre-rendered portfolio content.

A 1200×630 branded sharing placeholder lives at `public/images/social-share.jpg`. JPEG is used for social-platform compatibility; portfolio images use WebP. Replace that file with your own 1200×630 artwork or update `socialImage`/`socialImageAlt` in the configuration. `npm run images:social` regenerates the placeholder and PNG favicon variants. SVG, 32px PNG, and Apple touch icons are included.

A `robots.txt` is generated on every build. With a known public origin, the build also emits `sitemap.xml`, canonical, `og:url`, and absolute sharing-image URLs. Without an origin, local builds remain usable, omit canonical/sitemap, and use a relative sharing-image path; set the final origin or build on Cloudflare before testing public link previews. No pretend domain is inserted.

## Performance and project structure

- Local WebP artwork has responsive sources, reserved dimensions, async decoding, loading/failure feedback, and lazy loading. The hero is eager/high priority.
- Latin variable fonts are self-hosted and preloaded, with `font-display: swap` and system fallbacks. Licenses are in `public/fonts/`. No Google Fonts request is required at runtime.
- Framer Motion uses strict `LazyMotion` with `m` and `domAnimation`, retaining only the needed animation/gesture features. Reduced-motion preferences are respected. No additional animation library is installed.
- Local MP4 payloads load only when previewed. The player pauses and unmounts on close. Instagram links are plain external links, not embedded feeds.
- Sharp is a development-only image tool. Production runtime dependencies are React, React DOM, Framer Motion, and Lucide React; there is no backend.
- `public/_headers` caches hashed Vite assets immutably and fonts for 30 days. Mutable image filenames are not given immutable caching. Cloudflare applies those headers; Vite preview does not emulate its CDN headers.
- Build output has no source maps, filesystem paths, or required runtime environment variables. The same `dist/` can be served by a static host at a domain root.

Key locations: `src/components/sections/` for page sections; `src/components/ui/` for shared interactions; `src/data/` for portfolios/services; `src/config/siteConfig.js` for editable brand/contact/SEO details; `scripts/` for production SEO and image maintenance; `public/` for checked-in deployable assets.

Remaining decorative starter artwork is labeled separately from the owner-supplied photo and video portfolio. No stock images are represented as client work, and no testimonials, customers, or results are invented.
