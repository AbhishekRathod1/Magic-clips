import { useState } from 'react';
import { Film, MessageCircle } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import EmptyState from '../ui/EmptyState';
import CategoryFilters from '../ui/CategoryFilters';
import VideoCard from '../videos/VideoCard';
import VideoModal from '../videos/VideoModal';
import { videos, videoCategories } from '../../data/videos';
import { siteConfig } from '../../config/siteConfig';
import usePortfolioCategory from '../../hooks/usePortfolioCategory';

export default function VideoPortfolio() {
  const [category, setCategory] = usePortfolioCategory('video', videoCategories);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const visibleVideos = videos.filter((video) => category === 'All' || video.category === category);

  return <section id="video-portfolio" tabIndex={-1} className="section-space border-y border-primary/10 bg-lavender/70" aria-labelledby="video-portfolio-title">
    <Container>
      <Reveal>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading id="video-portfolio-title" eyebrow="THE VIDEO PORTFOLIO" title="Your story." accent="A little more cinematic." description="Invitations, announcements and heartfelt wishes. Find a design you love, then let’s make it unmistakably yours." />
          <div className="flex max-w-[240px] items-start gap-3 text-sm leading-6 text-muted"><span className="mt-1 text-primary"><Film size={20} aria-hidden="true" /></span><p>Find your moment.<br />Press play. Imagine the possibilities.</p></div>
        </div>
      </Reveal>
      <p className="mt-7 max-w-3xl text-sm leading-7 text-muted">Watch our creations here, or follow the Instagram link below a video to see its reel.</p>
      <CategoryFilters categories={videoCategories} selected={category} onChange={setCategory} label="Filter videos by category" className="mb-8 mt-8" />
      <p role="status" className="mb-5 text-sm text-muted">{visibleVideos.length} {visibleVideos.length === 1 ? 'creation' : 'creations'}{category !== 'All' ? ` · ${category}` : ' to inspire your next moment'}</p>
      {visibleVideos.length > 0 ? <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleVideos.map((video, index) => <Reveal key={video.id} delay={(index % 3) * 0.04} className="h-full"><VideoCard video={video} onPlay={setSelectedVideo} /></Reveal>)}
      </div> : <EmptyState type="videos" onReset={() => setCategory('All')} />}
      <div className="mt-8 flex items-start justify-center gap-2 text-center text-xs leading-6 text-muted"><MessageCircle size={15} className="mt-1 shrink-0 text-primary" aria-hidden="true" /><p>{!siteConfig.isWhatsAppPlaceholder ? 'Love a design? Order a personalized version directly on WhatsApp.' : 'WhatsApp ordering is in demo mode with a placeholder number. Our business contact will be added soon.'}</p></div>
    </Container>
    <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
  </section>;
}
