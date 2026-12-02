import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { portfolioImageVariants } from '../../data/portfolioImageVariants';

// Only registered, generated assets get a srcSet. A new image path works as-is.
export default function PortfolioImage({ src, alt, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw', className = '', loading = 'lazy', width = 1200, height = 1350, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const [loadedSrc, setLoadedSrc] = useState(null);
  const variants = portfolioImageVariants[src];

  if (!src || failedSrc === src) {
    return <div role="img" aria-label={`${alt}. Image unavailable.`} className={`flex flex-col items-center justify-center gap-3 bg-lavender p-6 text-center text-sm text-muted ${className}`}><ImageOff size={30} strokeWidth={1.3} aria-hidden="true" /><span>Preview coming soon</span></div>;
  }

  return <img
    src={src}
    srcSet={variants?.map(({ src: path, width }) => `${path} ${width}w`).join(', ')}
    sizes={variants ? sizes : undefined}
    alt={alt}
    width={width}
    height={height}
    loading={loading}
    decoding="async"
    draggable={false}
    className={`portfolio-image ${className}`}
    data-loading={loadedSrc !== src ? 'true' : 'false'}
    aria-busy={loadedSrc !== src}
    onLoad={() => setLoadedSrc(src)}
    onError={() => setFailedSrc(src)}
    {...props}
  />;
}
