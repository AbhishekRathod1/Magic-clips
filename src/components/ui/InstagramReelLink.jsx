import { Instagram } from 'lucide-react';

export default function InstagramReelLink({ href, title, className = '' }) {
  if (!href) return null;
  return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on Instagram`} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-violet transition-colors hover:bg-lavender ${className}`}><Instagram size={17} aria-hidden="true" />View on Instagram</a>;
}
