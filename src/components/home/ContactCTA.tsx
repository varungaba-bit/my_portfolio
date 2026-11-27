import { ArrowRight, Mail } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { ResumeButton } from '@/components/common/ResumeButton';

export function ContactCTA() {
  return (
    <section aria-labelledby="cta-heading" className="py-10 sm:py-14">
      <div className="relative overflow-hidden rounded-3xl glass-panel p-8 sm:p-10 border border-[var(--border-glow)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl"
        />
        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-green)]">
              Let&apos;s Collaborate
            </p>
            <h2 id="cta-heading" className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Interested in building intelligent software together?
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Explore my engineering background, download my resume, or reach out directly to discuss software engineering and AI opportunities.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button to="/contact" variant="primary" size="md">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Get In Touch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <ResumeButton variant="outline" size="md" />
          </div>
        </div>
      </div>
    </section>
  );
}
