import { useMemo, useState } from 'react';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SeoHead } from '@/components/common/SeoHead';
import { achievementsData } from '@/data/achievements';
import { cn, isSafeUrl } from '@/lib/utils';

const achievementFilters = [
  'All',
  'Certification',
  'Technical Achievement',
  'Hackathon',
  'Workshop',
  'Training Program',
  'Award',
] as const;

export default function Achievements() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const items = useMemo(() => {
    if (selectedCategory === 'All') return achievementsData;
    return achievementsData.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <SeoHead
        title="Certifications & Achievements"
        description="Certifications, hackathons, workshops, training programs, and technical achievements."
        path="/achievements"
      />

      <div className="space-y-8">
        <SectionHeading
          eyebrow="Credentials &amp; Milestones"
          title="Certifications &amp; Achievements"
          description="Editable entries for certifications, hackathons, workshops, training programs, and awards. Manage all items in src/data/achievements.ts."
        />

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter achievements by category">
          {achievementFilters.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors',
                  active
                    ? 'bg-violet-500/15 border-[var(--accent-purple)] text-[var(--accent-purple)]'
                    : 'glass-panel border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl glass-panel p-10 text-center space-y-2">
            <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
              No entries in &ldquo;{selectedCategory}&rdquo; yet
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              Add entries for this category inside src/data/achievements.ts.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {items.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl glass-panel glass-panel-hover p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent-green)]">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-[var(--text-primary)]">{item.title}</h2>
                    <p className="text-sm font-medium text-[var(--accent-purple)]">{item.issuer}</p>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {isSafeUrl(item.verificationUrl) ? (
                    <a
                      href={item.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-blue)] hover:underline"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      Verification URL optional
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
