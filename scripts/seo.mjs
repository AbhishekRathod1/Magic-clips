import { siteConfig } from '../src/config/siteConfig.js';

export function getSiteOrigin(env = {}) {
  const vercelOrigin = env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '';
  const input = env.VITE_SITE_URL || siteConfig.siteUrl || env.CF_PAGES_URL || vercelOrigin;
  if (!input) return '';
  const url = new URL(input);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Site URL must use http or https.');
  return url.origin;
}

const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

export function seoPlugin(origin) {
  const image = origin ? new URL(siteConfig.socialImage, origin).href : siteConfig.socialImage;
  const meta = (key, value, property = false) => ({ tag: 'meta', attrs: { [property ? 'property' : 'name']: key, content: value }, injectTo: 'head' });
  return {
    name: 'magic-clips-static-seo',
    transformIndexHtml(html) {
      return {
        html: html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(siteConfig.pageTitle)}</title>`)
          .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(siteConfig.websiteDescription)}" />`),
        tags: [
          meta('robots', 'index, follow, max-image-preview:large'),
          meta('og:type', 'website', true),
          meta('og:site_name', siteConfig.brandName, true),
          meta('og:title', siteConfig.pageTitle, true),
          meta('og:description', siteConfig.websiteDescription, true),
          meta('og:image', image, true),
          meta('og:image:type', 'image/jpeg', true),
          meta('og:image:width', '1200', true),
          meta('og:image:height', '630', true),
          meta('og:image:alt', siteConfig.socialImageAlt, true),
          meta('og:locale', 'en_IN', true),
          meta('twitter:card', 'summary_large_image'),
          meta('twitter:title', siteConfig.pageTitle),
          meta('twitter:description', siteConfig.websiteDescription),
          meta('twitter:image', image),
          meta('twitter:image:alt', siteConfig.socialImageAlt),
          ...(origin ? [{ tag: 'link', attrs: { rel: 'canonical', href: `${origin}/` }, injectTo: 'head' }, meta('og:url', `${origin}/`, true)] : []),
        ],
      };
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ''}` });
      if (origin) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escapeHtml(origin)}/</loc></url></urlset>\n` });
    },
  };
}
