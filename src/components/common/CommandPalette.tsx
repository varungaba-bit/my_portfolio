import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Copy, Download, Moon, Search, Sun, X } from 'lucide-react';
import { navigationItems } from '@/data/navigation';
import { projectsData } from '@/data/projects';
import { profileData } from '@/data/profile';
import type { Theme } from '@/hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export function CommandPalette({ open, onClose, theme, onToggleTheme }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return navigationItems;
    return navigationItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q))
    );
  }, [query]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projectsData.slice(0, 3);
    return projectsData.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  if (!open) return null;

  const goTo = (path: string) => {
    navigate(path);
    onClose();
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 backdrop-blur-sm px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl glass-panel shadow-2xl overflow-hidden border border-[var(--border-subtle)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, projects, or actions..."
            aria-label="Command palette search"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-3 space-y-4">
          <div>
            <p className="px-2 pb-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Quick Actions
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  onToggleTheme();
                  onClose();
                }}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-[var(--text-secondary)] hover:bg-emerald-500/10 hover:text-[var(--accent-green)] border border-[var(--border-subtle)] transition-colors"
              >
                {theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>Toggle Theme</span>
              </button>
              <button
                type="button"
                onClick={copyEmail}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-[var(--text-secondary)] hover:bg-emerald-500/10 hover:text-[var(--accent-green)] border border-[var(--border-subtle)] transition-colors"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[var(--accent-green)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
              </button>
              <a
                href={profileData.resumePath}
                download={profileData.resumeFileName}
                onClick={onClose}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-[var(--text-secondary)] hover:bg-emerald-500/10 hover:text-[var(--accent-green)] border border-[var(--border-subtle)] transition-colors"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {filteredPages.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Pages
              </p>
              <div className="space-y-1">
                {filteredPages.map((item) => (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => goTo(item.path)}
                    className="w-full flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[var(--text-primary)] hover:bg-emerald-500/10 transition-colors"
                  >
                    <div>
                      <span className="font-medium">{item.label}</span>
                      {item.description && (
                        <span className="ml-2 text-xs text-[var(--text-muted)] hidden sm:inline">
                          — {item.description}
                        </span>
                      )}
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Projects
              </p>
              <div className="space-y-1">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => goTo(`/projects/${project.slug}`)}
                    className="w-full flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[var(--text-primary)] hover:bg-violet-500/10 transition-colors"
                  >
                    <div className="truncate pr-3">
                      <span className="font-medium">{project.title}</span>
                      <span className="ml-2 font-mono text-[11px] text-[var(--accent-purple)]">
                        {project.category}
                      </span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredPages.length === 0 && filteredProjects.length === 0 && (
            <p className="py-6 text-center text-sm text-[var(--text-muted)]">
              No matching routes or projects found for "{query}".
            </p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-4 py-2 text-[11px] font-mono text-[var(--text-muted)]">
          <span>Navigate portfolio quickly</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
