import type { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
}

export function RevealSection({ children, className }: RevealSectionProps) {
  const { ref, isVisible } = useInView(0.1);

  return (
    <div ref={ref} className={cn('reveal-section', isVisible && 'is-visible', className)}>
      {children}
    </div>
  );
}
