import { LoaderCircle } from 'lucide-react';

export default function LoadingIndicator({ label = 'Loading preview…' }) {
  return <div role="status" className="flex flex-col items-center justify-center gap-3 text-center text-sm text-violet"><LoaderCircle size={27} strokeWidth={1.5} className="animate-spin motion-reduce:animate-none" aria-hidden="true" /><span>{label}</span></div>;
}
