import { ArrowUp } from 'lucide-react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { cn } from '@/lib/utils';

export function BackToTop() {
  const { progress } = useScrollProgress();
  const visible = progress > 12;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={cn(
        'fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl glass-panel text-[var(--text-primary)] shadow-lg transition-all duration-200 hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      )}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
