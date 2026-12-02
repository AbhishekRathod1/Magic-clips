import { m, useReducedMotion } from 'framer-motion';

const variants = {
  primary: 'bg-primary text-white hover:bg-violet shadow-button',
  secondary: 'border border-line bg-white text-ink hover:border-primary hover:bg-lavender',
};

export default function Button({ href, variant = 'primary', className = '', children, ...props }) {
  const Tag = href ? m.a : m.button;
  const reducedMotion = useReducedMotion();
  return <Tag {...(!href ? { type: 'button' } : { href })} whileHover={reducedMotion ? undefined : { y: -2 }} whileTap={reducedMotion ? undefined : { scale: 0.98 }} transition={{ duration: 0.18, ease: 'easeOut' }} className={`inline-flex min-h-12 max-w-full items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center text-sm font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`} {...props}>{children}</Tag>;
}
