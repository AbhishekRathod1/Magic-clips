import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Container from '../ui/Container';
import InstagramButton from '../ui/InstagramButton';
import BrandMark from './BrandMark';

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Videos', href: '#video-portfolio' },
  { label: 'Photos', href: '#photo-portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const toggle = useRef(null);
  const header = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(`#${visible[0].target.id}`);
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
    navigation.forEach(({ href }) => { const section = document.querySelector(href); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function keydown(event) {
      if (!open) return;
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
      if (event.key === 'Tab') {
        const controls = [...header.current.querySelectorAll('a[href], button:not([disabled])')].filter((node) => node.offsetParent !== null);
        const first = controls[0]; const last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    }
    function resize() { if (window.innerWidth >= 1024) setOpen(false); }
    function outside(event) { if (open && !header.current?.contains(event.target)) setOpen(false); }
    window.addEventListener('keydown', keydown);
    window.addEventListener('resize', resize);
    document.addEventListener('pointerdown', outside);
    return () => { window.removeEventListener('keydown', keydown); window.removeEventListener('resize', resize); document.removeEventListener('pointerdown', outside); };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  return <header ref={header} className="sticky top-0 z-50 border-b border-line/80 bg-white/95">
    <AnimatePresence>{open && <m.div key="menu-backdrop" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.2 }} onPointerDown={() => setOpen(false)} className="menu-backdrop fixed inset-x-0 bottom-0 top-[72px] z-10 bg-ink/15 backdrop-blur-[2px] lg:hidden" />}</AnimatePresence>
    <Container className="relative z-20 flex h-[72px] items-center justify-between gap-4 lg:h-20">
      <BrandMark />
      <nav aria-label="Main navigation" className="hidden items-center gap-3 text-sm lg:flex xl:gap-5">
        {navigation.map(({ label, href }) => <a key={href} href={href} aria-current={active === href ? 'location' : undefined} className={`nav-link relative min-h-11 px-0.5 ${active === href ? '!text-violet' : ''}`}><span>{label}</span>{active === href && <m.span className="absolute inset-x-0 bottom-1 h-0.5 rounded-full bg-primary" transition={{ duration: reducedMotion ? 0 : 0.2 }} />}</a>)}
        <InstagramButton className="!min-h-11 !gap-2 !px-4 !text-xs xl:!text-sm" />
      </nav>
      <m.button ref={toggle} type="button" whileTap={reducedMotion ? undefined : { scale: 0.94 }} className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-white text-violet lg:hidden" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}</m.button>
    </Container>
    <div id="mobile-navigation" aria-hidden={!open} inert={!open ? true : undefined}>
      <AnimatePresence initial={false}>{open && <m.nav key="mobile-menu" aria-label="Mobile navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeInOut' }} className="absolute inset-x-0 top-full z-20 overflow-hidden border-b border-line bg-white shadow-soft lg:hidden">
        <div className="max-h-[calc(100dvh-72px)] overflow-y-auto px-5 pb-7 pt-3 sm:px-10"><div className="mx-auto flex max-w-xl flex-col gap-1">
          {navigation.map(({ label, href }) => <a key={href} href={href} aria-current={active === href ? 'location' : undefined} onClick={() => { setActive(href); setOpen(false); }} className={`flex min-h-12 items-center rounded-xl px-4 text-base transition-colors hover:bg-lavender ${active === href ? 'bg-lavender font-semibold text-violet' : 'text-ink'}`}>{label}</a>)}
          <InstagramButton className="mt-4 w-full" onClick={() => setOpen(false)} />
        </div></div>
      </m.nav>}</AnimatePresence>
    </div>
  </header>;
}
