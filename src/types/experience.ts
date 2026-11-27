export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  employmentType: 'Internship' | 'Full-time' | 'Part-time' | 'Research';
  duration: string;
  location: string;
  domain: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  certificateUrl?: string;
  isPlaceholder?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  status: 'Completed' | 'Currently Pursuing';
  institution: string;
  specialization: string;
  duration: string;
  location: string;
  coursework: string[];
  achievements: string[];
  isPlaceholder?: boolean;
}

export type AchievementCategory =
  | 'Certification'
  | 'Technical Achievement'
  | 'Hackathon'
  | 'Workshop'
  | 'Training Program'
  | 'Award';

export interface AchievementItem {
  id: string;
  title: string;
  category: AchievementCategory;
  issuer: string;
  date: string;
  description: string;
  verificationUrl?: string;
  tags: string[];
  isPlaceholder?: boolean;
}
