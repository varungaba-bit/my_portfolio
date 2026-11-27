export interface AvailabilityConfig {
  show: boolean;
  label: string;
  status: 'open' | 'selective' | 'unavailable' | 'custom';
}

export interface ProfileData {
  name: string;
  initials: string;
  greeting: string;
  headline: string;
  supportingText: string;
  titles: string[];
  domains: string[];
  profileImage: string;
  profileImageAlt: string;
  email: string;
  location: string;
  resumePath: string;
  resumeFileName: string;
  availability: AvailabilityConfig;
  currentFocus: string[];
  seo: {
    siteTitle: string;
    siteDescription: string;
    siteUrl: string;
    ogImage: string;
  };
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  username: string;
  icon: 'github' | 'linkedin' | 'mail' | 'globe' | 'code';
  isPlaceholder?: boolean;
}

export interface AboutMilestone {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  type: 'education' | 'experience' | 'milestone';
  isPlaceholder?: boolean;
}

export interface AboutData {
  intro: string;
  journey: string[];
  technicalInterests: string[];
  careerObjectives: string;
  developmentPhilosophy: string[];
  personalInterests: string[];
  milestones: AboutMilestone[];
}
