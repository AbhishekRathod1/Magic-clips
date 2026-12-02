import { siteConfig } from '../config/siteConfig';

export function getWhatsAppUrl(message = siteConfig.whatsappDefaultMessage) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getDesignOrderMessage(title, category = 'Creative Design') {
  return `Hi! I found your ${title} (${category}) on ${siteConfig.brandName}. I would like to order a personalized version. Please share the details.`;
}

export function getDesignOrderUrl(title, category) {
  return getWhatsAppUrl(getDesignOrderMessage(title, category));
}
