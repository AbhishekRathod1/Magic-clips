import { Heart, Instagram } from 'lucide-react';
import Container from '../ui/Container';
import BrandMark from './BrandMark';
import { siteConfig } from '../../config/siteConfig';

export default function Footer() {
  return <footer className="border-t border-line bg-lavender/50 pt-12">
    <Container>
      <div className="flex flex-col justify-between gap-8 sm:flex-row">
        <div><BrandMark /><p className="mt-4 text-sm leading-7 text-muted">{siteConfig.tagline}<br />A little imagination. A moment made yours.</p></div>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-start gap-x-7 gap-y-4 text-sm">
          <a className="nav-link" href="#creations">Creations</a>
          <a className="nav-link" href="#services">Services</a>
          <a className="nav-link" href="#about">About</a>
          <a className="nav-link" href="#contact">Let’s talk</a>
          <a className="nav-link" href={siteConfig.instagramProfileUrl} target="_blank" rel="noopener noreferrer" aria-label={`Follow @${siteConfig.instagramUsername} on Instagram`}><Instagram size={18} aria-hidden="true" /> Instagram</a>
        </nav>
      </div>
      <div className="mt-10 flex flex-col justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
        <p className="flex items-center gap-1.5">Made with imagination <Heart size={12} className="text-primary" aria-hidden="true" /></p>
      </div>
    </Container>
  </footer>;
}
