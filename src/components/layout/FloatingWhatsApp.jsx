import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../../lib/contact';

export default function FloatingWhatsApp() {
  return <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp (opens in a new tab)" title="Chat on WhatsApp" className="floating-whatsapp fixed z-40 flex size-14 items-center justify-center rounded-full border border-white/80 bg-violet text-white shadow-artwork transition duration-200 hover:-translate-y-1 hover:bg-primary sm:h-14 sm:w-auto sm:gap-2.5 sm:px-5">
    <MessageCircle size={23} strokeWidth={1.7} className="shrink-0" aria-hidden="true" />
    <span className="hidden text-sm font-semibold sm:inline">Let’s chat</span>
  </a>;
}
