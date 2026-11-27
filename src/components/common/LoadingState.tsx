export function LoadingState({ label = 'Loading view...' }: { label?: string }) {
  return (
    <div
      className="min-h-[55vh] flex flex-col items-center justify-center gap-4 px-4"
      role="status"
      aria-live="polite"
    >
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-slate-700/30" />
        <div className="absolute inset-0 rounded-full border-2 border-t-[var(--accent-green)] border-r-transparent border-b-transparent border-l-transparent animate-spin" />
      </div>
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
        {label}
      </p>
    </div>
  );
}
