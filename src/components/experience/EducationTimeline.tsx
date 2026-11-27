import { BookOpen, Calendar, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import type { EducationItem } from '@/types/experience';

interface EducationTimelineProps {
  items: EducationItem[];
}

export function EducationTimeline({ items }: EducationTimelineProps) {
  return (
    <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-2 sm:before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[var(--accent-blue)] before:via-[var(--accent-green)] before:to-transparent">
      {items.map((edu) => (
        <article
          key={edu.id}
          className="relative rounded-3xl glass-panel glass-panel-hover p-6 sm:p-7 space-y-5"
        >
          <span
            aria-hidden="true"
            className="absolute -left-[22px] sm:-left-[26px] top-7 h-3.5 w-3.5 rounded-full bg-[var(--accent-blue)] ring-4 ring-[var(--bg-primary)]"
          />

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 border border-sky-500/30 px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-blue)]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  {edu.status}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">{edu.degree}</h2>
              <p className="text-sm sm:text-base font-medium text-[var(--accent-green)]">
                {edu.institution}
              </p>
              <p className="text-sm text-[var(--text-secondary)]">
                Specialization: <span className="font-medium">{edu.specialization}</span>
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {edu.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {edu.location}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div className="space-y-2.5">
              <h3 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Relevant Coursework
              </h3>
              <div className="flex flex-wrap gap-2">
                {edu.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Academic Highlights
              </h3>
              <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc list-inside">
                {edu.achievements.map((ach) => (
                  <li key={ach}>{ach}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
