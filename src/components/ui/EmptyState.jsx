import { Sparkles } from 'lucide-react';
import Button from './Button';

export default function EmptyState({ type = 'creations', onReset }) {
  return <div className="rounded-3xl border border-line bg-lavender/70 px-6 py-14 text-center"><Sparkles size={27} strokeWidth={1.3} className="mx-auto mb-4 text-primary" aria-hidden="true" /><h3 className="font-display text-2xl text-violet">Something beautiful is taking shape.</h3><p className="mx-auto mb-6 mt-3 max-w-sm text-sm leading-7 text-muted">No samples in this category yet. Explore the rest of our collection for a little inspiration.</p><Button variant="secondary" onClick={onReset}>View all {type}</Button></div>;
}
