import { useState } from 'react';
import Modal from '../ui/Modal';
import OrderDesignButton from '../ui/OrderDesignButton';
import PortfolioImage from './PortfolioImage';
import BeforeAfterSlider from './BeforeAfterSlider';
import { usesDemoPhotos } from '../../data/photos';

function PhotoPreview({ photo }) {
  const [compare, setCompare] = useState(false);

  return <>
    {photo.originalImage && <div className="flex flex-wrap justify-center gap-2 border-b border-line px-5 py-3" role="group" aria-label="Photo preview mode">
      {[{ label: 'Edited image', value: false }, { label: 'Before & after', value: true }].map(({ label, value }) => <button key={label} type="button" aria-pressed={compare === value} onClick={() => setCompare(value)} className={`min-h-11 rounded-full px-4 py-2 text-sm font-medium transition-colors ${compare === value ? 'bg-primary text-white' : 'bg-lavender text-violet hover:bg-pink/50'}`}>{label}</button>)}
    </div>}
    <div className="comparison-surface px-3 py-5 sm:px-6">
      {compare && photo.originalImage
        ? <BeforeAfterSlider key={photo.id} originalImage={photo.originalImage} image={photo.image} title={photo.title} className="mx-auto max-w-[520px]" sizes="(min-width: 640px) 520px, 90vw" />
        : <PortfolioImage src={photo.image} alt={photo.alt || photo.description || photo.title} width={photo.width} height={photo.height} sizes="(min-width: 1024px) 900px, 94vw" loading="eager" className="mx-auto max-h-[65dvh] w-full rounded-lg object-contain" />}
    </div>
    <div className="space-y-4 border-t border-line p-5 sm:p-6">
      <p id="photo-preview-description" className="text-sm leading-7 text-muted">{photo.description}</p>
      {usesDemoPhotos && <p className="text-xs leading-6 text-muted">Illustrative sample, not client work. Your own photos and designs will replace these placeholders.</p>}
      <OrderDesignButton title={photo.title} category={photo.category} className="w-full sm:w-auto" />
    </div>
  </>;
}

export default function PhotoModal({ photo, onClose }) {
  return <Modal open={Boolean(photo)} onClose={onClose} title={photo?.title} titleId="photo-preview-title" descriptionId="photo-preview-description" eyebrow={photo?.category} className="photo-dialog">
    {photo && <PhotoPreview key={photo.id} photo={photo} />}
  </Modal>;
}
