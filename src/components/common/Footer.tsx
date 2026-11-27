import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { navigationItems } from '@/data/navigation';
import { profileData } from '@/data/profile';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold text-[var(--text-primary)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 border border-[var(--border-glow)] font-mono text-xs text-[var(--accent-green)]">
                {profileData.initials}
              </span>
              <span>{profileData.name}</span>
            </Link>
            <p className="text-sm text-[var(--text-muted)] max-w-sm leading-relaxed">
              {profileData.headline}
            </p>
            <SocialLinks />
          </div>

          <div className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {navigationItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent-green)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 flex md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-xl glass-panel px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-green)] hover:border-[var(--accent-green)] transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>
            © {year} {profileData.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
          <p className="font-mono">Press ⌘K / Ctrl+K for quick navigation</p>
        </div>
      </div>
    </footer>
  );
}
