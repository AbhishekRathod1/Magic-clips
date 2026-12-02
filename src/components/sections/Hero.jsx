import { Heart, Play, Sparkles, WandSparkles } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import PortfolioImage from '../photos/PortfolioImage';
import { creations } from '../../data/creations';

export default function Hero({ onPreview }) {
  return <section id="home" aria-labelledby="hero-title" className="hero-surface overflow-hidden">
    <Container className="grid items-center gap-12 pb-12 pt-14 sm:pt-20 lg:min-h-[740px] lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-20 lg:pt-16">
      <Reveal className="relative z-10">
        <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-xs font-medium tracking-wide text-violet"><Sparkles size={15} aria-hidden="true" /> LITTLE MOMENTS. LIMITLESS IMAGINATION.</p>
        <h1 id="hero-title" tabIndex={-1} className="font-display text-[clamp(3.3rem,6.7vw,6.2rem)] leading-[1.08] tracking-[-0.055em] text-ink lg:text-[clamp(3.3rem,5.3vw,5.1rem)]">Your Moments.<br /><em className="font-normal text-primary">Our Magic.</em></h1>
        <p className="mt-7 max-w-lg text-base leading-8 text-muted sm:text-lg">Turning your favourite memories into extraordinary AI-powered videos, personalized invitations and creative designs.</p>
        <div className="mt-9 flex flex-wrap gap-3"><Button href="#creations">Explore Creations</Button><Button variant="secondary" href="#contact">Let’s Create Together</Button></div>
        <div className="mt-9 flex items-center gap-3 text-sm text-muted"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-pink/60 text-violet"><Heart size={15} strokeWidth={1.5} aria-hidden="true" /></span>Made personal. Made memorable. Made for you.</div>
      </Reveal>
      <Reveal className="showcase relative mx-auto w-full max-w-lg px-6 pb-12 pt-7 sm:px-10" delay={0.12}>
        <div className="showcase-glow" aria-hidden="true" />
        <div className="absolute left-1 top-14 z-10 -rotate-12 rounded-2xl border border-white bg-white/90 p-3 text-primary shadow-soft float-decoration" aria-hidden="true"><WandSparkles size={25} strokeWidth={1.3} /></div>
        <div className="relative rotate-[4deg] rounded-[1.6rem] border-[7px] border-white bg-white shadow-artwork transition-transform duration-500 hover:rotate-0">
          <button type="button" onClick={() => onPreview(creations[0])} aria-label={`Play featured video: ${creations[0].title}`} className="group relative block aspect-[4/4.6] w-full overflow-hidden rounded-[1.15rem] bg-pink">
            <PortfolioImage src={creations[0].poster} alt={creations[0].alt || creations[0].description} sizes="(min-width: 1024px) 440px, (min-width: 640px) 420px, 85vw" width={creations[0].width} height={creations[0].height} loading="eager" fetchPriority="high" className="h-full w-full object-contain" />
            <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-medium text-violet">FEATURED VIDEO · {creations[0].category.toUpperCase()}</span>
            <span className="play-button absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"><Play size={26} fill="currentColor" aria-hidden="true" /></span>
          </button>
        </div>
        <div className="absolute -right-1 bottom-10 z-10 flex -rotate-[4deg] items-center gap-3 rounded-2xl border border-line/70 bg-white px-4 py-3 shadow-soft sm:-right-2"><span className="grid size-10 place-items-center rounded-xl bg-lavender text-primary"><Sparkles size={21} strokeWidth={1.5} aria-hidden="true" /></span><div><p className="text-sm font-semibold text-ink">Ordinary moments.</p><p className="text-sm text-primary">Extraordinary memories.</p></div></div>
        <Sparkles className="absolute bottom-8 left-9 text-primary/60" size={31} strokeWidth={1} aria-hidden="true" />
        <Heart className="absolute right-1 top-4 text-primary/50" size={28} strokeWidth={1} aria-hidden="true" />
      </Reveal>
    </Container>
    <div className="border-y border-primary/10 bg-white/60"><Container className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 py-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-violet/80 sm:justify-between sm:text-xs">{['Invitations with personality', 'Memories reimagined', 'Designed around you'].map((text) => <span key={text} className="flex items-center gap-3"><Sparkles size={13} aria-hidden="true" />{text}</span>)}</Container></div>
  </section>;
}
