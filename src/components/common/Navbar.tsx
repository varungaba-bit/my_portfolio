import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Command, Menu, X } from 'lucide-react';
import { navigationItems } from '@/data/navigation';
import { profileData } from '@/data/profile';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import type { Theme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

export function Navbar({ theme, onToggleTheme, onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isScrolled } = useScrollProgress();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        isScrolled
          ? 'bg-[var(--bg-elevated)] backdrop-blur-xl border-b border-[var(--border-subtle)] shadow-sm'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16"
      >
        <Link
          to="/"
          className="group flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#22ff88]/20 via-[#38bdf8]/20 to-[#8b5cf6]/25 border border-[var(--border-glow)] font-mono text-xs text-[var(--accent-green)] group-hover:scale-105 transition-transform">
            {profileData.initials}
          </span>
          <span>{profileData.name}</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'relative px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'text-[var(--accent-green)] bg-emerald-500/10'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-slate-500/10'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette (Ctrl+K or Cmd+K)"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl glass-panel px-2.5 py-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--accent-purple)] transition-colors"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-xl glass-panel text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] backdrop-blur-xl px-4 py-4 space-y-1.5"
        >
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'text-[var(--accent-green)] bg-emerald-500/10'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-slate-500/10'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCommandPalette();
            }}
            className="w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-slate-500/10"
          >
            <span>Quick Search / Commands</span>
            <span className="font-mono text-xs">⌘K</span>
          </button>
        </div>
      )}
    </header>
  );
}
