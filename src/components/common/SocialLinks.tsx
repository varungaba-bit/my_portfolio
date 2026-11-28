import { Code2, Github, Globe, Linkedin, Mail } from 'lucide-react';
import { socialLinks } from '@/data/socialLinks';
import type { SocialLink } from '@/types/profile';
import { cn, isSafeUrl } from '@/lib/utils';

const iconMap: Record<SocialLink['icon'], typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  globe: Globe,
  code: Code2,
};

interface SocialLinksProps {
  showLabels?: boolean;
  className?: string;
}

export function SocialLinks({ showLabels = false, className }: SocialLinksProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2.5', className)}>
      {socialLinks
        .filter((item) => isSafeUrl(item.href))
        .map((item) => {
        const Icon = iconMap[item.icon];
        const isExternal = item.href.startsWith('http');

        return (
          <a
            key={item.id}
            href={item.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            title={item.isPlaceholder ? `${item.label} (update URL in src/data/socialLinks.ts)` : item.label}
            className={cn(
              'inline-flex items-center gap-2 rounded-xl glass-panel px-3 py-2 text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--accent-green)] hover:border-[var(--accent-green)] transition-colors',
              !showLabels && 'px-2.5'
            )}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            {showLabels && <span>{item.label}</span>}
          </a>
        );
      })}
    </div>
  );
}
