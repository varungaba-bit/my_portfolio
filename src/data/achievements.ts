import type { AchievementItem } from '@/types/experience';

/**
 * CENTRALIZED CERTIFICATIONS & ACHIEVEMENTS DATA (EDITABLE PLACEHOLDERS)
 * Add your real certifications, hackathons, workshops, training programs, and awards here.
 */
export const achievementsData: AchievementItem[] = [
  {
    id: 'ach-cert-1',
    title: '[Certification Title — e.g. AI / ML / Cloud Certification]',
    category: 'Certification',
    issuer: '[Issuing Organization — Placeholder]',
    date: '[Month Year — Placeholder]',
    description:
      'Editable placeholder for a verified technical certification. Add your issuer, completion date, and verification link in src/data/achievements.ts.',
    verificationUrl: '',
    tags: ['AI & ML', 'Editable Placeholder'],
    isPlaceholder: true,
  },
  {
    id: 'ach-hackathon-1',
    title: '[Hackathon / Technical Event — Placeholder]',
    category: 'Hackathon',
    issuer: '[Organizer / Host — Placeholder]',
    date: '[Month Year — Placeholder]',
    description:
      'Editable placeholder for hackathon participation, problem-solving sprints, or technical competitions.',
    verificationUrl: '',
    tags: ['Problem Solving', 'Editable Placeholder'],
    isPlaceholder: true,
  },
  {
    id: 'ach-workshop-1',
    title: '[Workshop / Training Program — Placeholder]',
    category: 'Workshop',
    issuer: '[Institution / Platform — Placeholder]',
    date: '[Month Year — Placeholder]',
    description:
      'Editable placeholder for hands-on workshops, bootcamps, or specialized training programs in Python, Generative AI, Cloud, or Cybersecurity.',
    verificationUrl: '',
    tags: ['Training', 'Editable Placeholder'],
    isPlaceholder: true,
  },
  {
    id: 'ach-award-1',
    title: '[Technical Achievement / Award — Placeholder]',
    category: 'Award',
    issuer: '[Institution / Organization — Placeholder]',
    date: '[Month Year — Placeholder]',
    description:
      'Editable placeholder for academic honors, scholarships, or technical recognition.',
    verificationUrl: '',
    tags: ['Recognition', 'Editable Placeholder'],
    isPlaceholder: true,
  },
];
