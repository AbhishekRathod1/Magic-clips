import { Sparkles } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export default function BrandMark() {
  const split = siteConfig.brandName.lastIndexOf('.');
  return <a href="#home" className="inline-flex items-center gap-2.5 rounded-lg text-lg font-bold tracking-tight" aria-label={`${siteConfig.brandName} home`}>
    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-white"><Sparkles size={20} aria-hidden="true" /></span>
    <span>{split > 0 ? <>{siteConfig.brandName.slice(0, split)}<span className="text-primary">{siteConfig.brandName.slice(split)}</span></> : siteConfig.brandName}</span>
  </a>;
}
