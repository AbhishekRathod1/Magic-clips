import { MessageCircle } from 'lucide-react';
import Button from './Button';
import { getDesignOrderUrl, getWhatsAppUrl } from '../../lib/contact';

export default function WhatsAppButton({ title, category, message, children = 'Chat on WhatsApp', ...props }) {
  return <Button {...props} href={title ? getDesignOrderUrl(title, category) : getWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer">
    <MessageCircle size={18} className="shrink-0" aria-hidden="true" />{children}
  </Button>;
}
