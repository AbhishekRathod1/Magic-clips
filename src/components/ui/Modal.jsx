import { useEffect, useLayoutEffect, useRef } from 'react';
import { m, useAnimationControls, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, titleId, descriptionId, eyebrow, className = '', children }) {
  const dialog = useRef(null);
  const previousFocus = useRef(null);
  const previousOverflow = useRef('');
  const lastHeight = useRef(0);
  const heading = useRef({ title, eyebrow });
  const controls = useAnimationControls();
  const reducedMotion = useReducedMotion();
  if (open) heading.current = { title, eyebrow };

  function restore() {
    dialog.current?.close();
    if (dialog.current) dialog.current.style.minHeight = '';
    if (previousFocus.current) {
      document.body.style.overflow = previousOverflow.current;
      if (previousFocus.current.isConnected) previousFocus.current.focus({ preventScroll: true });
      previousFocus.current = null;
    }
  }

  useLayoutEffect(() => {
    const element = dialog.current;
    let cancelled = false;
    let observer;
    const hidden = { opacity: 0, scale: reducedMotion ? 1 : 0.985, y: reducedMotion ? 0 : 8 };
    if (open) {
      if (!element.open) {
        previousFocus.current = document.activeElement;
        previousOverflow.current = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        element.showModal();
      }
      element.style.minHeight = '';
      controls.set(hidden);
      controls.start({ opacity: 1, scale: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.2, ease: 'easeOut' } });
      observer = new ResizeObserver(() => { lastHeight.current = element.getBoundingClientRect().height; });
      observer.observe(element);
    } else if (element.open) {
      // Media children unmount immediately, stopping playback before the short fade.
      element.style.minHeight = `${lastHeight.current}px`;
      controls.start({ ...hidden, transition: { duration: reducedMotion ? 0 : 0.14 } }).then(() => { if (!cancelled) restore(); });
    }
    return () => { cancelled = true; observer?.disconnect(); };
  }, [open, controls, reducedMotion]);

  useEffect(() => () => restore(), []);

  return <m.dialog ref={dialog} animate={controls} initial={{ opacity: 0 }} aria-labelledby={titleId} aria-describedby={open ? descriptionId : undefined} className={`media-dialog ${className}`} onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="relative rounded-3xl bg-white">
      <div className="modal-heading flex items-center justify-between gap-4 rounded-t-3xl border-b border-line p-4 sm:p-5">
        <div className="min-w-0">{heading.current.eyebrow && <p className="eyebrow !mb-1 !text-[0.65rem]">{heading.current.eyebrow}</p>}<h2 id={titleId} className="font-display text-xl sm:text-2xl">{heading.current.title}</h2></div>
        <button type="button" autoFocus onClick={onClose} aria-label="Close preview" className="grid size-11 shrink-0 place-items-center rounded-full bg-lavender text-violet transition-colors hover:bg-pink"><X size={21} aria-hidden="true" /></button>
      </div>
      {open && children}
    </div>
  </m.dialog>;
}
