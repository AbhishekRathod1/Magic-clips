// All editable brand and contact information lives here.
const DEMO_WHATSAPP_NUMBER = '15555550100';
const settings = {
  brandName: 'magic_clips.ai',
  tagline: 'Your Moments. Our Magic.',
  instagramUsername: 'magic_clips.ai',
  instagramProfileUrl: 'https://www.instagram.com/magic_clips.ai/',
  // Set your international number here, or use the optional .env override.
  whatsappNumber: import.meta.env?.VITE_WHATSAPP_NUMBER || DEMO_WHATSAPP_NUMBER,
  whatsappDefaultMessage: "Hi! I'd love to create something personalized. Please share the details.",
  websiteDescription: 'Personalized AI invitation videos, beautiful posters and creative photo transformations. Your Moments. Our Magic.',
  // Set your public origin when known, e.g. https://your-domain.com.
  // Cloudflare's build URL is used automatically when this is empty.
  siteUrl: '',
  socialImage: '/images/social-share.jpg',
  socialImageAlt: 'magic_clips.ai — Your Moments. Our Magic. AI invitations and creative photo editing.',
};

const normalizedNumber = String(settings.whatsappNumber).trim().replace(/[\s()+-]/g, '');
const validNumber = /^[1-9]\d{6,14}$/.test(normalizedNumber);

export const siteConfig = {
  ...settings,
  pageTitle: `${settings.brandName} | AI Videos, Invitations & Creative Photo Editing`,
  instagramUsername: settings.instagramUsername.replace(/^@/, ''),
  whatsappNumber: validNumber ? normalizedNumber : DEMO_WHATSAPP_NUMBER,
  isWhatsAppPlaceholder: !validNumber || normalizedNumber === DEMO_WHATSAPP_NUMBER,
};
