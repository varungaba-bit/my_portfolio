import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '@/types/project';
import { isSafeUrl } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group rounded-3xl glass-panel glass-panel-hover overflow-hidden flex flex-col">
      <Link to={`/projects/${project.slug}`} className="relative block aspect-[16/9] overflow-hidden bg-[var(--bg-secondary)]">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/70 px-2.5 py-1 font-mono text-[11px] text-slate-200">
            {project.category}
          </span>
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/40 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Featured
            </span>
          )}
        </div>
      </Link>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-start justify-between gap-2 group-hover:text-[var(--accent-green)] transition-colors"
          >
            <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-green)]">
              {project.title}
            </h3>
            <ArrowUpRight className="h-4 w-4 shrink-0 mt-1 opacity-70" aria-hidden="true" />
          </Link>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)] text-xs">
            <Link
              to={`/projects/${project.slug}`}
              className="font-semibold text-[var(--accent-green)] hover:underline"
            >
              Case Study →
            </Link>
            <div className="flex items-center gap-3">
              {isSafeUrl(project.githubUrl) && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Code</span>
                </a>
              )}
              {isSafeUrl(project.liveDemoUrl) && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent-blue)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
