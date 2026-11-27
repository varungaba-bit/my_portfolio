import type { Project } from '@/types/project';
import { ProjectCard } from './ProjectCard';

interface ProjectGridProps {
  projects: Project[];
  onResetFilters?: () => void;
}

export function ProjectGrid({ projects, onResetFilters }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div className="rounded-3xl glass-panel p-10 text-center space-y-3">
        <p className="text-lg font-display font-semibold text-[var(--text-primary)]">
          No matching projects found
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          Try adjusting your search query or switching to another category filter.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-2 inline-flex items-center rounded-xl border border-[var(--border-glow)] px-4 py-2 text-xs font-semibold text-[var(--accent-green)] hover:bg-emerald-500/10"
          >
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
