export const THEME_STORAGE_KEY = 'ak-portfolio-theme';

export const SITE_URL =
  import.meta.env.VITE_SITE_URL?.trim() || 'https://your-portfolio-domain.example.com';

export const CONTACT_API_URL = import.meta.env.VITE_CONTACT_API_URL?.trim() || '';

export const PROJECT_CATEGORIES = [
  'All',
  'AI & ML',
  'Generative AI',
  'Python Development',
  'Cybersecurity',
  'Cloud Computing',
  'Web Development',
] as const;
