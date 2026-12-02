import { Play, Sparkles } from 'lucide-react';
import OrderDesignButton from '../ui/OrderDesignButton';
import { isDemoVideo } from '../../data/videos';
import PortfolioImage from '../photos/PortfolioImage';
import HoverCard from '../ui/HoverCard';
import InstagramReelLink from '../ui/InstagramReelLink';

export default function VideoCard({ video, onPlay }) {
  const demo = isDemoVideo(video);
  return (
    <HoverCard className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-[border-color,box-shadow] duration-300 hover:border-primary/25 hover:shadow-artwork">
      <button
        type="button"
        onClick={() => onPlay(video)}
        aria-label={`Play video: ${video.title}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-lavender"
      >
        <PortfolioImage
          src={video.thumbnail || '/images/portfolio/wedding.webp'}
          alt={video.alt || `${video.category} video thumbnail: ${video.title}`}
          width="720"
          height="540"
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.025]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-violet/15 to-transparent" aria-hidden="true" />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-violet">{demo ? 'Sample concept' : video.category}</span>
        {video.featured && <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-violet/90 px-3 py-1.5 text-xs font-medium text-white"><Sparkles size={12} aria-hidden="true" /> Featured</span>}
        <span className="play-button absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"><Play size={23} fill="currentColor" aria-hidden="true" /></span>
        <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-violet">{demo ? 'Play demo preview' : 'Watch creation'}</span>
      </button>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{video.category}</p>
        <h3 className="mt-2 font-display text-2xl leading-tight tracking-tight">{video.title}</h3>
        <p className="mb-6 mt-3 text-sm leading-7 text-muted">{video.description}</p>
        <OrderDesignButton title={video.title} category={video.category} className="mt-auto w-full" />
        {video.instagramUrl && <div className="mt-4 border-t border-line pt-3"><InstagramReelLink href={video.instagramUrl} title={video.title} className="w-full" /></div>}
      </div>
    </HoverCard>
  );
}
