import { useId, useState } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import PortfolioImage from './PortfolioImage';

export default function BeforeAfterSlider({ originalImage, image, title, className = '', sizes }) {
  const [position, setPosition] = useState(50);
  const labelId = useId();
  const hintId = useId();

  return <figure className={className}>
    <div className="comparison-surface relative isolate aspect-[8/9] overflow-hidden rounded-2xl border border-line focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-4">
      <PortfolioImage src={originalImage} alt={`Original: ${title}`} sizes={sizes} className="absolute inset-0 h-full w-full object-contain" />
      <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        <div className="comparison-surface absolute inset-0" />
        <PortfolioImage src={image} alt={`Edited: ${title}`} sizes={sizes} className="absolute inset-0 h-full w-full object-contain" />
      </div>
      <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex justify-between gap-4" aria-hidden="true"><span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-violet">Original</span><span className="rounded-full bg-violet/95 px-3 py-1.5 text-xs font-medium text-white">Edited</span></div>
      <div className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_8px_#24202d40]" style={{ left: `${position}%` }} aria-hidden="true"><span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-violet shadow-soft"><ChevronsLeftRight size={23} /></span></div>
      <input
        type="range"
        min="0"
        max="100"
        step="1"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-labelledby={labelId}
        aria-describedby={hintId}
        aria-valuetext={`${position}% original image, ${100 - position}% edited image`}
        className="comparison-range absolute inset-0 z-20 m-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
    <figcaption className="mt-4 text-center">
      <p id={labelId} className="text-sm font-medium text-ink">Compare original and edited: {title}</p>
      <p id={hintId} className="mt-1 text-xs leading-6 text-muted">Drag to reveal the difference. Use arrow keys when focused.</p>
    </figcaption>
  </figure>;
}
