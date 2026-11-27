import type { ExperienceItem } from '@/types/experience';

/**
 * CENTRALIZED EXPERIENCE DATA (EDITABLE PLACEHOLDERS)
 * Add your real internship company names, roles, dates, responsibilities, and certificate links here.
 * No fake companies, dates, or metrics are invented.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-internship-1',
    company: '[Internship Company 1 — Placeholder]',
    position: '[Role / Title — e.g. AI / Software Engineering Intern]',
    employmentType: 'Internship',
    duration: '[Start Month Year — End Month Year]',
    location: '[Location / Remote]',
    domain: 'Artificial Intelligence & Software Development',
    summary:
      'Placeholder entry for one of your internships across technical domains. Update this block with the real organization name, timeline, and work you delivered.',
    responsibilities: [
      'Replace with your actual responsibilities and engineering deliverables.',
      'Document workflows, models, or backend services you contributed to.',
      'Highlight collaboration with mentors or engineering teams.',
    ],
    technologies: ['Python', 'Machine Learning', 'Software Engineering'],
    achievements: [
      '[Add concrete outcomes or learning highlights without fabricating metrics]',
    ],
    certificateUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'exp-internship-2',
    company: '[Internship Company 2 — Placeholder]',
    position: '[Role / Title — e.g. Python / Cloud / Security Intern]',
    employmentType: 'Internship',
    duration: '[Start Month Year — End Month Year]',
    location: '[Location / Remote]',
    domain: 'Backend, Cloud & Security Exploration',
    summary:
      'Placeholder entry supporting your multiple internships across different technical domains. Duplicate or edit entries inside src/data/experience.ts as needed.',
    responsibilities: [
      'Replace with real tasks completed during this internship.',
      'Include tools, APIs, cloud resources, or security practices explored.',
    ],
    technologies: ['Python', 'API Development', 'Cloud Computing', 'Cybersecurity'],
    achievements: [
      '[Add verified internship accomplishments or deliverables here]',
    ],
    certificateUrl: '',
    isPlaceholder: true,
  },
];
