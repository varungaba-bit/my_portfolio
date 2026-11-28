import { Award, Briefcase, Calendar, ExternalLink, MapPin } from 'lucide-react';
import type { ExperienceItem } from '@/types/experience';
import { isSafeUrl } from '@/lib/utils';

interface ExperienceTimelineProps {
  items: ExperienceItem[];
}

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-2 sm:before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[var(--accent-green)] before:via-[var(--accent-purple)] before:to-transparent">
      {items.map((item) => (
        <article
          key={item.id}
          className="relative rounded-3xl glass-panel glass-panel-hover p-6 sm:p-7 space-y-5"
        >
          <span
            aria-hidden="true"
            className="absolute -left-[22px] sm:-left-[26px] top-7 h-3.5 w-3.5 rounded-full bg-[var(--accent-green)] ring-4 ring-[var(--bg-primary)]"
          />

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-purple)]">
                  <Briefcase className="h-3 w-3" aria-hidden="true" />
                  {item.employmentType}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">{item.domain}</span>
              </div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">{item.position}</h2>
              <p className="text-sm sm:text-base font-medium text-[var(--accent-green)]">
                {item.company}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {item.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {item.location}
              </span>
            </div>
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.summary}</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Responsibilities
              </h3>
              <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc list-inside">
                {item.responsibilities.map((resp) => (
                  <li key={resp}>{resp}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Key Highlights &amp; Outcomes
              </h3>
              <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                {item.achievements.map((ach) => (
                  <li key={ach} className="flex items-start gap-2">
                    <Award className="h-4 w-4 text-[var(--accent-green)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap gap-1.5">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {isSafeUrl(item.certificateUrl) ? (
              <a
                href={item.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-blue)] hover:underline"
              >
                <span>View Certificate</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                Certificate link optional (src/data/experience.ts)
              </span>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
