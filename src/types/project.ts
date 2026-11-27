export type ProjectCategory =
  | 'AI & ML'
  | 'Generative AI'
  | 'Python Development'
  | 'Cybersecurity'
  | 'Cloud Computing'
  | 'Web Development';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  architecture: string[];
  category: ProjectCategory;
  technologies: string[];
  keyFeatures: string[];
  image: string;
  imageAlt: string;
  screenshots: ProjectScreenshot[];
  githubUrl: string;
  liveDemoUrl?: string;
  featured: boolean;
  status: 'Placeholder' | 'In Progress' | 'Completed';
  isPlaceholder?: boolean;
}
