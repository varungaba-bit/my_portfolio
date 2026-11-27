import type { ProfileData } from '@/types/profile';
import profilePlaceholder from '@/assets/images/profile-placeholder.svg';

/**
 * CENTRAL PROFILE CONFIGURATION
 * Update your personal identity, availability, contact email, and resume path here.
 * All pages automatically consume these values.
 */
export const profileData: ProfileData = {
  name: 'Adarsh Kumar',
  initials: 'AK',
  greeting: "Hey, I'm Adarsh Kumar.",
  headline: 'Building Intelligent Systems. Engineering Digital Experiences.',
  supportingText:
    "I'm a Software Developer and AI Engineer passionate about building intelligent applications, exploring emerging technologies, and transforming ideas into real-world solutions.",
  titles: [
    'Software Developer',
    'AI Engineer',
    'Machine Learning Enthusiast',
    'Generative AI Developer',
    'Technology Enthusiast',
  ],
  domains: [
    'Python Development',
    'Machine Learning',
    'Artificial Intelligence',
    'Generative AI',
    'Large Language Models (LLMs)',
    'Cybersecurity',
    'Cloud Computing',
    'Software Development',
  ],
  // Replace profilePlaceholder with your photo in src/assets/images/ or a /public path
  profileImage: profilePlaceholder,
  profileImageAlt: 'Adarsh Kumar — editable profile portrait placeholder',
  email: 'adarsh.kumar@example.com',
  location: 'India (Update your city/location)',
  resumePath: '/resume.pdf',
  resumeFileName: 'Adarsh_Kumar_Resume.pdf',
  availability: {
    show: true,
    // Edit status & label freely — never assumes availability automatically
    label: 'Update availability status in src/data/profile.ts',
    status: 'custom',
  },
  currentFocus: [
    'Pursuing M.Tech. studies and deeper research in AI & intelligent systems',
    'Engineering applied Generative AI & Large Language Model workflows',
    'Exploring resilient backend architectures, cloud computing, and security fundamentals',
    'Actively seeking impactful software engineering and AI career opportunities',
  ],
  seo: {
    siteTitle: 'Adarsh Kumar — Software Developer & AI Engineer',
    siteDescription:
      'Portfolio of Adarsh Kumar — Software Developer, AI Engineer, Machine Learning & Generative AI Developer. Completed B.Tech., currently pursuing M.Tech.',
    siteUrl: import.meta.env.VITE_SITE_URL || 'https://your-portfolio-domain.example.com',
    ogImage: '/og-image.png',
  },
};
