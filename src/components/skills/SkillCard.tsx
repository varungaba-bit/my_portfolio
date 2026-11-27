import {
  Brain,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Lock,
  MessageSquare,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Webhook,
} from 'lucide-react';
import type { SkillIconName, SkillItem } from '@/types/skills';
import { cn } from '@/lib/utils';

const iconRegistry: Record<SkillIconName, typeof Code2> = {
  code: Code2,
  brain: Brain,
  sparkles: Sparkles,
  cpu: Cpu,
  messageSquare: MessageSquare,
  server: Server,
  webhook: Webhook,
  layers: Layers,
  shield: Shield,
  lock: Lock,
  cloud: Cloud,
  terminal: Terminal,
};

interface SkillCardProps {
  skill: SkillItem;
  accent: 'green' | 'purple' | 'blue';
}

const accentStyles = {
  green: 'text-[var(--accent-green)] bg-emerald-500/10 border-emerald-500/25',
  purple: 'text-[var(--accent-purple)] bg-violet-500/10 border-violet-500/25',
  blue: 'text-[var(--accent-blue)] bg-sky-500/10 border-sky-500/25',
};

export function SkillCard({ skill, accent }: SkillCardProps) {
  const Icon = iconRegistry[skill.icon] ?? Code2;

  return (
    <div
      className={cn(
        'rounded-2xl glass-panel glass-panel-hover p-5 space-y-3',
        skill.isPlaceholderNote && 'border-dashed opacity-90'
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={cn(
            'inline-flex h-10 w-10 items-center justify-center rounded-xl border',
            accentStyles[accent]
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        {skill.tags && skill.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 justify-end">
            {skill.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] border border-[var(--border-subtle)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <h3 className="font-display text-base font-bold text-[var(--text-primary)]">{skill.name}</h3>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">{skill.description}</p>
      </div>
    </div>
  );
}
