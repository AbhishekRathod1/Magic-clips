import { Image, Play } from 'lucide-react';
import PortfolioImage from '../photos/PortfolioImage';
import HoverCard from '../ui/HoverCard';
import { formatDuration } from '../../lib/media';

export default function CreationCard({ creation, onPreview }) {
  const isVideo = creation.type === 'video';
  return <HoverCard className="group h-full">
    <button type="button" onClick={() => onPreview(creation)} aria-label={`${isVideo ? 'Play video' : 'View design'}: ${creation.title}`} className="relative block aspect-[4/4.5] w-full overflow-hidden rounded-[1.4rem] border border-black/5 text-left" style={{ backgroundColor: creation.color }}>
      <PortfolioImage src={creation.poster} alt={creation.alt || creation.description || creation.title} width={creation.width || 720} height={creation.height || 810} className="h-full w-full object-contain" />
      {creation.isDemo && <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-xs font-medium text-ink">Sample concept</span>}
      {(isVideo || creation.isDemo) && <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-medium text-ink">{isVideo ? <Play size={13} fill="currentColor" aria-hidden="true" /> : <Image size={14} aria-hidden="true" />}{isVideo ? `Video · ${formatDuration(creation.duration)}` : 'Photo design'}</span>}
      {isVideo && <span className="play-button absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"><Play size={23} fill="currentColor" aria-hidden="true" /></span>}
    </button>
    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-primary">{creation.category}</p>
    <h3 className="mt-2 font-display text-2xl tracking-tight text-ink">{creation.title}</h3>
  </HoverCard>;
}
