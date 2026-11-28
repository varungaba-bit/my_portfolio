import { ArrowRight } from 'lucide-react';
import { skillCategories } from '@/data/skills';
import { Button } from '@/components/common/Button';
import { SectionHeading } from '@/components/common/SectionHeading';

export function SkillsPreview() {
  return (
    <section aria-labelledby="skills-preview-heading" className="py-10 sm:py-14">
      <SectionHeading
        headingId="skills-preview-heading"
        eyebrow="Capabilities"
        title="Core Technical Stack"
        description="Organized across programming, AI/ML, backend engineering, cybersecurity, and cloud."
        action={
          <Button to="/skills" variant="outline" size="sm">
            <span>Full Skill Matrix</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillCategories.map((category) => (
          <div key={category.id} className="rounded-3xl glass-panel p-5 space-y-3">
            <h3 className="text-base font-bold text-[var(--text-primary)]">{category.title}</h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{category.subtitle}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {category.skills
                .filter((s) => !s.isPlaceholderNote)
                .map((skill) => (
                  <span
                    key={skill.id}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {skill.name}
                  </span>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
