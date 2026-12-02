import { Instagram } from 'lucide-react';
import Button from './Button';
import { siteConfig } from '../../config/siteConfig';

export default function InstagramButton({ showUsername = false, ...props }) {
  return <Button {...props} href={siteConfig.instagramProfileUrl} target="_blank" rel="noopener noreferrer">
    <Instagram size={18} className="shrink-0" aria-hidden="true" />
    {showUsername ? `Follow @${siteConfig.instagramUsername}` : 'Follow on Instagram'}
  </Button>;
}
