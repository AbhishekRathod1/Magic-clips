import { useEffect, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 600);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  function backToTop() {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    const heading = document.getElementById('hero-title');
    heading?.focus({ preventScroll: true });
  }
  return <AnimatePresence>{visible && <m.button key="back-to-top" type="button" aria-label="Back to top" title="Back to top" onClick={backToTop} initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reducedMotion ? 0 : 8 }} transition={{ duration: reducedMotion ? 0 : 0.18 }} className="back-to-top fixed z-30 grid size-11 place-items-center rounded-full border border-line bg-white/95 text-violet shadow-soft backdrop-blur-sm hover:border-primary hover:bg-lavender"><ChevronUp size={22} aria-hidden="true" /></m.button>}</AnimatePresence>;
}
