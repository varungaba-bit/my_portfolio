import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { SeoHead } from '@/components/common/SeoHead';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested route does not exist."
        path="/404"
      />

      <section className="min-h-[60vh] flex items-center justify-center">
        <div className="max-w-lg w-full rounded-3xl glass-panel p-8 sm:p-10 text-center space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-purple)]">
            Error 404 // Route Not Found
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gradient-accent">Lost in Space</h1>
          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            The page you requested doesn&apos;t exist or may have moved. Head back to the main portfolio or browse projects.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button to="/" variant="primary" size="md">
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </Button>
            <Button to="/projects" variant="outline" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>View Projects</span>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
