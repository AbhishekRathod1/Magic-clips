import { m, useReducedMotion } from 'framer-motion';

export default function HoverCard({ children, className = '' }) {
  const reducedMotion = useReducedMotion();
  return <m.article className={className} whileHover={reducedMotion ? undefined : { y: -4 }} transition={{ duration: 0.22, ease: 'easeOut' }}>{children}</m.article>;
}
