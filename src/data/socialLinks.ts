import type { SocialLink } from '@/types/profile';

/**
 * Update your real profile URLs and handles here.
 */
export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/your-github-username',
    username: '@your-github-username',
    icon: 'github',
    isPlaceholder: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/your-linkedin-handle',
    username: 'in/your-linkedin-handle',
    icon: 'linkedin',
    isPlaceholder: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:adarsh.kumar@example.com',
    username: 'adarsh.kumar@example.com',
    icon: 'mail',
    isPlaceholder: true,
  },
];
