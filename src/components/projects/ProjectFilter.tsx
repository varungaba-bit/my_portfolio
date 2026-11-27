import { Search, X } from 'lucide-react';
import { PROJECT_CATEGORIES } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface ProjectFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function ProjectFilter({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: ProjectFilterProps) {
  return (
    <div className="space-y-4 mb-8">
      <div className="relative max-w-md">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search projects by title, stack, or keyword..."
          aria-label="Search projects"
          className="w-full rounded-xl glass-panel pl-10 pr-9 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-green)] focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear project search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
        {PROJECT_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onCategoryChange(category)}
              className={cn(
                'rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors border',
                active
                  ? 'bg-emerald-500/15 border-[var(--accent-green)] text-[var(--accent-green)]'
                  : 'glass-panel border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
