import { useState } from 'react';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import CreationCard from '../creations/CreationCard';
import EmptyState from '../ui/EmptyState';
import { creations } from '../../data/creations';

const filters = [{ label: 'All creations', value: 'all' }, { label: 'Videos', value: 'video' }, { label: 'Photos & designs', value: 'photo' }];

export default function FeaturedCreations({ onPreview }) {
  const [filter, setFilter] = useState('all');
  const visible = creations.filter((creation) => filter === 'all' || creation.type === filter);
  return <section id="creations" className="section-space" aria-labelledby="creations-title"><Container>
    <Reveal><div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end"><SectionHeading id="creations-title" eyebrow="FEATURED CREATIONS" title="A little inspiration." accent="A lot of magic." description="From the first hello to happily ever after, every moment deserves its own beautiful story." /><p className="max-w-[240px] text-sm leading-6 text-muted">Selected video and photo designs from our portfolio.</p></div></Reveal>
    <div className="mb-9 mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter creations">{filters.map(({ label, value }) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={`min-h-11 rounded-full border px-5 py-2.5 text-sm transition-colors ${filter === value ? 'border-primary bg-primary text-white' : 'border-line bg-white text-muted hover:border-primary hover:text-violet'}`}>{label}</button>)}</div>
    <p className="sr-only" role="status">Showing {visible.length} {filter === 'all' ? 'creations' : filter === 'video' ? 'videos' : 'photos and designs'}</p>
    {visible.length ? <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{visible.map((creation, index) => <Reveal key={creation.id} delay={(index % 3) * 0.06} className="h-full"><CreationCard creation={creation} onPreview={onPreview} /></Reveal>)}</div> : <EmptyState onReset={() => setFilter('all')} />}
  </Container></section>;
}
