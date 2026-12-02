import { Fingerprint, Heart, Sparkles, WandSparkles } from 'lucide-react';
import Container from '../ui/Container';
import InstagramButton from '../ui/InstagramButton';
import Reveal from '../ui/Reveal';
import PortfolioImage from '../photos/PortfolioImage';
import { siteConfig } from '../../config/siteConfig';

const highlights = [
  { icon: WandSparkles, title: 'Imagination meets thoughtful design', text: 'AI-powered possibilities, shaped by a creative eye and a love for visual storytelling.' },
  { icon: Fingerprint, title: 'Personal to your moment', text: 'Your names, memories and personality guide the colours, mood and little details.' },
  { icon: Heart, title: 'Care in every finishing touch', text: 'Considered compositions and personal touches make each creation feel special.' },
];

export default function About() {
  return <section id="about" className="section-space" aria-labelledby="about-title">
    <Container className="grid items-center gap-12 lg:grid-cols-[0.95fr_1fr] lg:gap-16">
      <Reveal>
        <figure>
          <div className="keepsake-board relative mx-auto aspect-square w-full max-w-xl overflow-hidden rounded-[2rem] bg-lavender">
            <div className="absolute left-[10%] top-[11%] w-[49%] -rotate-[10deg] overflow-hidden rounded-xl border-[6px] border-white bg-white shadow-artwork"><PortfolioImage src="/images/portfolio/wedding.webp" alt="Illustrative floral wedding invitation" sizes="(min-width: 1024px) 260px, 45vw" className="aspect-[8/9] w-full object-cover" /></div>
            <div className="absolute bottom-[12%] right-[7%] w-[41%] rotate-[9deg] overflow-hidden rounded-xl border-[6px] border-white bg-white shadow-artwork"><PortfolioImage src="/images/portfolio/portrait.webp" alt="Illustrative botanical portrait transformation" sizes="(min-width: 1024px) 220px, 40vw" className="aspect-[8/9] w-full object-cover" /></div>
            <Sparkles size={28} strokeWidth={1} className="absolute right-[14%] top-[14%] text-primary/70" aria-hidden="true" />
            <div className="absolute bottom-[10%] left-[7%] max-w-[49%] -rotate-[3deg] rounded-2xl border border-line bg-white/95 px-4 py-4 shadow-soft sm:px-5 sm:py-5"><Heart size={20} strokeWidth={1.3} className="mb-2 text-primary" aria-hidden="true" /><p className="font-display text-xl leading-tight text-violet sm:text-2xl">Your story,<br /><em>our starting point.</em></p></div>
          </div>
          <figcaption className="mt-4 text-center text-xs leading-6 text-muted">A glimpse of our creative direction · Illustrative samples</figcaption>
        </figure>
      </Reveal>
      <Reveal>
        <p className="eyebrow">A LITTLE ABOUT {siteConfig.brandName.toUpperCase()}</p>
        <h2 id="about-title" className="section-title">A Little Creativity.<br /><em className="font-normal text-primary">A Lot of Magic.</em></h2>
        <p className="mt-6 text-base leading-8 text-muted">{siteConfig.brandName} is a creative digital brand focused on transforming special moments into memorable visual experiences. From personalized AI invitation videos to beautifully designed posters and creative photo edits, every creation is designed to make your celebrations feel more special.</p>
        <div id="why-us" className="mt-8 space-y-5 scroll-mt-24">
          {highlights.map(({ icon: Icon, title, text }) => <div key={title} className="flex items-start gap-3.5"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-lavender text-primary"><Icon size={20} strokeWidth={1.4} aria-hidden="true" /></span><div><h3 className="text-sm font-semibold text-ink">{title}</h3><p className="mt-1.5 text-sm leading-6 text-muted">{text}</p></div></div>)}
        </div>
        <InstagramButton showUsername variant="secondary" className="mt-8" />
      </Reveal>
    </Container>
  </section>;
}
