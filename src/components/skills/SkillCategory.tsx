import type { SkillCategory as SkillCategoryType } from '@/types/skills';
import { SkillCard } from './SkillCard';

interface SkillCategoryProps {
  category: SkillCategoryType;
}

export function SkillCategory({ category }: SkillCategoryProps) {
  return (
    <section aria-labelledby={`skill-cat-${category.id}`} className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <h2 id={`skill-cat-${category.id}`} className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {category.title}
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-1">{category.subtitle}</p>
        </div>
        <p className="font-mono text-[11px] text-[var(--text-muted)] sm:text-right max-w-xs">
          {category.extensibleNote}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {category.skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} accent={category.accent} />
        ))}
      </div>
    </section>
  );
}
