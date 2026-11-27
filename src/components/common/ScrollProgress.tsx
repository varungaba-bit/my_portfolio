import { useScrollProgress } from '@/hooks/useScrollProgress';

export function ScrollProgress() {
  const { progress } = useScrollProgress();

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#22ff88] via-[#38bdf8] to-[#8b5cf6] transition-transform duration-75"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}
