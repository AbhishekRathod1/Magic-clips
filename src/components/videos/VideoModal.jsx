import { useEffect, useId, useRef, useState } from 'react';
import Modal from '../ui/Modal';
import OrderDesignButton from '../ui/OrderDesignButton';
import InstagramReelLink from '../ui/InstagramReelLink';
import LoadingIndicator from '../ui/LoadingIndicator';
import Button from '../ui/Button';

function LocalVideoPlayer({ video }) {
  const player = useRef(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const initialPlayAttempted = useRef(false);

  useEffect(() => {
    const element = player.current;
    // React StrictMode runs cleanup during development before mounting again.
    // Pause here; React removes the media element when the modal actually closes.
    return () => { element?.pause(); };
  }, []);

  function play() {
    const promise = player.current?.play();
    promise?.then(() => setAutoplayBlocked(false)).catch(() => setAutoplayBlocked(true));
  }

  function retry() {
    setFailed(false);
    setLoading(true);
    initialPlayAttempted.current = false;
    player.current?.load();
    play();
  }

  return <div className="relative bg-black" aria-busy={loading && !failed}>
    <video
      ref={player}
      src={video.src}
      poster={video.thumbnail}
      width={video.width || 848}
      height={video.height || 478}
      aria-label={video.title}
      className={`max-h-[65dvh] w-full object-contain ${failed ? 'hidden' : ''}`}
      controls
      playsInline
      autoPlay
      preload="metadata"
      onLoadedData={() => setLoading(false)}
      onCanPlay={() => {
        setLoading(false);
        if (!initialPlayAttempted.current) { initialPlayAttempted.current = true; play(); }
      }}
      onWaiting={() => setLoading(true)}
      onPlaying={() => { setLoading(false); setAutoplayBlocked(false); }}
      onError={() => { setLoading(false); setFailed(true); }}
    >Your browser does not support video playback.</video>
    {loading && !failed && <div className="pointer-events-none absolute left-4 top-4 rounded-2xl bg-white/95 px-4 py-3"><LoadingIndicator label="Loading video…" /></div>}
    {autoplayBlocked && !failed && <div className="absolute inset-x-0 top-4 flex justify-center"><Button onClick={play}>Play video</Button></div>}
    {failed && <div className="flex min-h-60 flex-col items-center justify-center gap-4 bg-lavender p-6 text-center"><p role="status" className="text-sm text-muted">The video could not load. Please try again.</p><Button onClick={retry}>Retry video</Button><InstagramReelLink href={video.instagramUrl} title={video.title} /></div>}
  </div>;
}

export default function VideoModal({ video, onClose }) {
  const id = useId();
  return <Modal open={Boolean(video)} onClose={onClose} title={video?.title} titleId={`${id}-title`} descriptionId={`${id}-description`} eyebrow={video?.category} className="video-dialog">
    {video && <>
      <LocalVideoPlayer key={video.id} video={video} />
      <div className="space-y-4 p-5 sm:p-6">
        <p id={`${id}-description`} className="text-sm leading-7 text-muted">{video.description}</p>
        <OrderDesignButton title={video.title} category={video.category} className="w-full sm:w-auto" />
        {video.instagramUrl && <div className="border-t border-line pt-3"><InstagramReelLink href={video.instagramUrl} title={video.title} className="w-full sm:w-auto" /></div>}
      </div>
    </>}
  </Modal>;
}
