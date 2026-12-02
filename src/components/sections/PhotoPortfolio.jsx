import { useState } from 'react';
import { Image, SlidersHorizontal } from 'lucide-react';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import EmptyState from '../ui/EmptyState';
import SectionHeading from '../ui/SectionHeading';
import CategoryFilters from '../ui/CategoryFilters';
import OrderDesignButton from '../ui/OrderDesignButton';
import PhotoCard from '../photos/PhotoCard';
import PhotoModal from '../photos/PhotoModal';
import BeforeAfterSlider from '../photos/BeforeAfterSlider';
import { photos, photoCategories, usesDemoPhotos } from '../../data/photos';
import { siteConfig } from '../../config/siteConfig';
import usePortfolioCategory from '../../hooks/usePortfolioCategory';

export default function PhotoPortfolio() {
  const [category, setCategory] = usePortfolioCategory('photo', photoCategories);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const visiblePhotos = photos.filter((photo) => category === 'All' || photo.category === category);
  const comparison = photos.find((photo) => photo.featured && photo.originalImage) || photos.find((photo) => photo.originalImage);

  return <section id="photo-portfolio" tabIndex={-1} className="section-space" aria-labelledby="photo-portfolio-title">
    <Container>
      <Reveal><div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading id="photo-portfolio-title" eyebrow="THE PHOTO EDITING PORTFOLIO" title="A familiar moment." accent="A fresh perspective." description="Thoughtful edits, expressive posters and imaginative transformations. Find a little inspiration for your next creation." />
        <div className="flex max-w-[240px] items-start gap-3 text-sm leading-6 text-muted"><Image size={21} className="mt-1 shrink-0 text-primary" aria-hidden="true" /><p>From a simple photo<br />to something beautifully yours.</p></div>
      </div></Reveal>
      {usesDemoPhotos && <p className="mt-7 max-w-3xl text-sm leading-7 text-muted">Illustrative placeholders shown, including the comparison examples. These are design concepts, not client work.</p>}
      <CategoryFilters categories={photoCategories} selected={category} onChange={setCategory} label="Filter photos by category" className="mb-7 mt-8" />
      <p role="status" className="mb-6 text-sm text-muted">{visiblePhotos.length} {visiblePhotos.length === 1 ? 'design' : 'designs'}{category === 'All' ? ' to spark your imagination' : ` · ${category}`}</p>
      {visiblePhotos.length > 0 ? <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePhotos.map((photo, index) => <Reveal key={photo.id} delay={(index % 3) * 0.04} className="h-full"><PhotoCard photo={photo} onPreview={setSelectedPhoto} /></Reveal>)}
      </div> : <EmptyState type="photos" onReset={() => setCategory('All')} />}
      {comparison && <div className="mt-16 grid items-center gap-10 rounded-[2rem] border border-primary/10 bg-lavender p-5 sm:p-9 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:p-12">
        <Reveal><p className="eyebrow flex items-center gap-2"><SlidersHorizontal size={15} aria-hidden="true" /> THE LITTLE DETAILS, REIMAGINED</p><h3 className="section-title">A little edit.<br /><em className="font-normal text-primary">A whole new feeling.</em></h3><p className="mt-5 max-w-md text-base leading-8 text-muted">Slide between the original and the finished design. See how colour, composition and a little imagination can tell a completely different story.</p><p className="mb-7 mt-4 text-sm text-violet">{comparison.title}</p><OrderDesignButton title={comparison.title} category={comparison.category} /><p className="mt-4 text-xs leading-6 text-muted">{usesDemoPhotos ? 'Illustrative before-and-after example.' : 'Original and edited versions of the same creation.'}</p></Reveal>
        <Reveal><BeforeAfterSlider key={comparison.id} originalImage={comparison.originalImage} image={comparison.image} title={comparison.title} sizes="(min-width: 1024px) 480px, (min-width: 640px) 600px, 90vw" /></Reveal>
      </div>}
      {siteConfig.isWhatsAppPlaceholder && <p className="mt-7 text-center text-xs leading-6 text-muted">WhatsApp orders currently use a temporary demo number. Our business contact will be added soon.</p>}
    </Container>
    <PhotoModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
  </section>;
}
