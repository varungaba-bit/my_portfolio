import { ArrowLeft, CheckCircle2, ExternalLink, Github, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '@/types/project';
import { Button } from '@/components/common/Button';
import { isSafeUrl } from '@/lib/utils';

interface ProjectDetailsViewProps {
  project: Project;
}

export function ProjectDetailsView({ project }: ProjectDetailsViewProps) {
  return (
    <article className="space-y-8">
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--accent-green)] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </div>

      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 font-mono text-xs text-[var(--accent-green)]">
            {project.category}
          </span>
          <span className="rounded-full glass-panel px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
            Status: {project.status}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)]">
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
          {project.overview}
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          {isSafeUrl(project.githubUrl) && (
            <Button href={project.githubUrl} target="_blank" rel="noopener noreferrer" variant="primary">
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View on GitHub</span>
            </Button>
          )}
          {isSafeUrl(project.liveDemoUrl) ? (
            <Button href={project.liveDemoUrl!} target="_blank" rel="noopener noreferrer" variant="secondary">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Open Live Demo</span>
            </Button>
          ) : (
            <span className="inline-flex items-center rounded-xl glass-panel px-4 py-2.5 font-mono text-xs text-[var(--text-muted)]">
              Live demo URL not configured yet (edit in src/data/projects.ts)
            </span>
          )}
        </div>
      </header>

      <div className="rounded-3xl overflow-hidden glass-panel border border-[var(--border-subtle)]">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="w-full max-h-[440px] object-cover"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-3xl glass-panel p-6 space-y-3">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">Problem Statement</h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {project.problemStatement}
          </p>
        </section>

        <section className="rounded-3xl glass-panel p-6 space-y-3">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">Proposed Solution</h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {project.proposedSolution}
          </p>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 rounded-3xl glass-panel p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[var(--accent-blue)]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[var(--text-primary)]">Architecture</h2>
          </div>
          <ol className="space-y-2.5">
            {project.architecture.map((step, idx) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-xl bg-[var(--bg-secondary)]/55 border border-[var(--border-subtle)] p-3 text-sm text-[var(--text-secondary)]"
              >
                <span className="font-mono text-xs text-[var(--accent-blue)] mt-0.5">
                  0{idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="lg:col-span-6 rounded-3xl glass-panel p-6 space-y-4">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">Key Features</h2>
          <ul className="space-y-2.5">
            {project.keyFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-green)] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-[var(--border-subtle)]">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
              Technologies Used
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {project.screenshots.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Screenshots &amp; Visuals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {project.screenshots.map((shot) => (
              <figure key={shot.caption} className="rounded-3xl glass-panel overflow-hidden">
                <img src={shot.src} alt={shot.alt} loading="lazy" className="w-full h-56 object-cover" />
                <figcaption className="px-4 py-3 text-xs text-[var(--text-muted)] font-mono">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
