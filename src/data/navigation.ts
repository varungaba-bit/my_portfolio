import type { NavItem } from '@/types/navigation';

export const navigationItems: NavItem[] = [
  { label: 'Home', path: '/', shortcut: 'G H', description: 'Landing overview & bento grid' },
  { label: 'About', path: '/about', shortcut: 'G A', description: 'Background, philosophy & milestones' },
  { label: 'Skills', path: '/skills', shortcut: 'G S', description: 'Technical stack & domain capabilities' },
  { label: 'Projects', path: '/projects', shortcut: 'G P', description: 'Interactive project showcase' },
  { label: 'Experience', path: '/experience', shortcut: 'G E', description: 'Internships & engineering timeline' },
  { label: 'Education', path: '/education', shortcut: 'G D', description: 'B.Tech. & M.Tech. academic path' },
  { label: 'Achievements', path: '/achievements', shortcut: 'G C', description: 'Certifications & milestones' },
  { label: 'Contact', path: '/contact', shortcut: 'G M', description: 'Reach out & social channels' },
];
