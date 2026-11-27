import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { BackToTop } from '@/components/common/BackToTop';
import { CommandPalette } from '@/components/common/CommandPalette';
import { CustomCursor } from '@/components/common/CustomCursor';
import { Footer } from '@/components/common/Footer';
import { Navbar } from '@/components/common/Navbar';
import { ScrollProgress } from '@/components/common/ScrollProgress';
import { useTheme } from '@/hooks/useTheme';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      {/* Lightweight CSS ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-pattern opacity-80" />
        <div className="animate-orb-drift absolute -top-28 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-[110px]" />
        <div className="animate-orb-drift absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-sky-500/8 blur-[120px]" />
      </div>

      <ScrollProgress />
      <CustomCursor />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <main
        id="main-content"
        key={location.pathname}
        className="flex-1 animate-route-fade mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-10"
      >
        {children}
      </main>

      <Footer />
      <BackToTop />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
