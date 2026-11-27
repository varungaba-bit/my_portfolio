import type { EducationItem } from '@/types/experience';

/**
 * CENTRALIZED EDUCATION DATA
 * Reflects B.Tech. (Completed) and M.Tech. (Currently Pursuing).
 * Update institution names, specializations, dates, coursework, and academic achievements here.
 */
export const educationData: EducationItem[] = [
  {
    id: 'edu-mtech',
    degree: 'Master of Technology (M.Tech.)',
    status: 'Currently Pursuing',
    institution: '[Your M.Tech. University / Institute Name — Placeholder]',
    specialization: '[Your M.Tech. Specialization — e.g. AI / Computer Science]',
    duration: '[Start Year — Expected Graduation Year]',
    location: '[City, Country]',
    coursework: [
      'Advanced Machine Learning & AI Systems (editable)',
      'Deep Learning & Generative Models (editable)',
      'Distributed & Cloud Computing (editable)',
      'Information & Network Security (editable)',
    ],
    achievements: [
      '[Add thesis topic, research seminars, or academic milestones here]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'edu-btech',
    degree: 'Bachelor of Technology (B.Tech.)',
    status: 'Completed',
    institution: '[Your B.Tech. University / Institute Name — Placeholder]',
    specialization: '[Your B.Tech. Branch / Specialization — e.g. Computer Science & Engineering]',
    duration: '[Start Year — Completion Year]',
    location: '[City, Country]',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems & Computer Networks',
      'Database Management Systems',
      'Software Engineering & Python Programming',
    ],
    achievements: [
      '[Add capstone project, CGPA if desired, or academic highlights here]',
    ],
    isPlaceholder: true,
  },
];
