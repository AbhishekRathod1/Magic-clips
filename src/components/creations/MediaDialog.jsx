import { useEffect, useState } from 'react';
import Modal from '../ui/Modal';
import PortfolioImage from '../photos/PortfolioImage';
import OrderDesignButton from '../ui/OrderDesignButton';

export default function MediaDialog({ creation, onClose }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(false); }, [creation]);

  return <Modal
    open={Boolean(creation)}
    onClose={onClose}
    title={creation?.title}
    titleId="preview-title"
    descriptionId="preview-description"
    eyebrow={creation ? (creation.isDemo ? `Sample ${creation.type} concept` : creation.category) : ''}
  >
    {creation && <>
      <div className="flex items-center justify-center bg-lavender">
        {creation.type === 'video' && !failed
          ? <video key={creation.id} className="max-h-[65dvh] w-full object-contain" controls playsInline preload="metadata" poster={creation.poster} onError={() => setFailed(true)}>
              <source src={creation.src} type="video/webm" />
              <track kind="captions" src="/media/sample-captions.vtt" srcLang="en" label="English" />
            </video>
          : <PortfolioImage src={creation.poster} alt={creation.alt || creation.description} width={creation.width} height={creation.height} loading="eager" className="max-h-[65dvh] w-full object-contain" />}
      </div>
      <p id="preview-description" className="px-5 py-4 text-sm leading-6 text-muted">
        {failed ? 'This browser could not play the sample video. Its preview is shown instead. ' : ''}
        {creation.description} {creation.isDemo && 'Illustrative sample, not client work.'}
      </p>
      {!creation.isDemo && <div className="px-5 pb-5"><OrderDesignButton title={creation.title} category={creation.category} className="w-full sm:w-auto" /></div>}
    </>}
  </Modal>;
}
