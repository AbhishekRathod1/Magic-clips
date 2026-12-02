import { ScanLine, Sparkles, ZoomIn } from 'lucide-react';
import PortfolioImage from './PortfolioImage';
import OrderDesignButton from '../ui/OrderDesignButton';
import { usesDemoPhotos } from '../../data/photos';
import HoverCard from '../ui/HoverCard';

export default function PhotoCard({ photo, onPreview }) {
  return <HoverCard className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-[border-color,box-shadow] duration-300 hover:border-primary/25 hover:shadow-artwork">
    <button type="button" onClick={() => onPreview(photo)} aria-label={`View photo: ${photo.title}`} className={`relative block aspect-[8/9] w-full overflow-hidden ${photo.category === 'Background Removal' ? 'comparison-surface' : 'bg-lavender'}`}>
      <PortfolioImage src={photo.image} alt={photo.alt || photo.description || photo.title} width={photo.width} height={photo.height} className="h-full w-full object-contain" />
      {usesDemoPhotos && <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-violet">Sample concept</span>}
      {photo.featured && <span className="absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-violet/90 text-white" aria-label="Featured design"><Sparkles size={14} aria-hidden="true" /></span>}
      <span className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-white/95 text-violet shadow-soft transition-transform group-hover:scale-110" aria-hidden="true"><ZoomIn size={19} /></span>
      {photo.originalImage && <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-2 text-xs font-medium text-violet"><ScanLine size={14} aria-hidden="true" /> Before & after</span>}
    </button>
    <div className="flex flex-1 flex-col p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{photo.category}</p>
      <h3 className="mt-2 font-display text-2xl leading-tight tracking-tight">{photo.title}</h3>
      <p className="mb-6 mt-3 text-sm leading-7 text-muted">{photo.description}</p>
      <OrderDesignButton title={photo.title} category={photo.category} className="mt-auto w-full" />
    </div>
  </HoverCard>;
}
