import { Baby, Cake, Heart, HeartHandshake, Image, ImagePlus, PartyPopper, WandSparkles } from 'lucide-react';
import Button from '../ui/Button';
import PortfolioImage from '../photos/PortfolioImage';
import WhatsAppButton from '../ui/WhatsAppButton';
import HoverCard from '../ui/HoverCard';
import { getPortfolioHref, navigateToPortfolio } from '../../lib/portfolioNavigation';

const icons = {
  birthday: Cake,
  wedding: Heart,
  anniversary: HeartHandshake,
  baby: Baby,
  greeting: PartyPopper,
  poster: Image,
  editing: ImagePlus,
  transformation: WandSparkles,
};

export default function ServiceCard({ service }) {
  const Icon = icons[service.icon] || WandSparkles;

  return <HoverCard className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line/80 bg-white transition-[border-color,box-shadow] duration-300 hover:border-primary/25 hover:shadow-soft">
    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden p-5" style={{ backgroundColor: service.surface }}>
      <div className="absolute -right-8 -top-12 size-40 rounded-full border border-white/50" aria-hidden="true" />
      <PortfolioImage src={service.image} alt={`Illustrative sample for ${service.title}`} sizes="(min-width: 1280px) 230px, (min-width: 640px) 400px, 90vw" className="absolute top-5 w-[66%] rotate-[7deg] rounded-lg border-[4px] border-white object-cover shadow-artwork transition-transform duration-500 group-hover:rotate-[3deg] group-hover:scale-[1.025]" />
      <span className="absolute bottom-4 left-4 grid size-10 place-items-center rounded-xl border border-white/80 bg-white/95 text-violet shadow-soft"><Icon size={20} strokeWidth={1.4} aria-hidden="true" /></span>
      <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-violet">Sample concept</span>
    </div>
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <h3 className="font-display text-[1.4rem] leading-tight tracking-tight">{service.title}</h3>
      <p className="mb-6 mt-3 text-sm leading-7 text-muted">{service.description}</p>
      <div className="mt-auto flex flex-col gap-2.5">
        <Button href={getPortfolioHref(service.portfolio, service.category)} onClick={(event) => navigateToPortfolio(event, service.portfolio, service.category)} variant="secondary" className="w-full !px-3" aria-label={`Explore Samples: ${service.title}`}>Explore Samples</Button>
        <WhatsAppButton title={service.title} category={service.category} className="w-full !gap-2 !px-3" aria-label={`Contact on WhatsApp about ${service.title}`}>Contact (WhatsApp)</WhatsAppButton>
      </div>
    </div>
  </HoverCard>;
}
