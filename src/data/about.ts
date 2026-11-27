import type { AboutData } from '@/types/profile';

/**
 * Edit your personal narrative, career goals, interests, and milestones here.
 */
export const aboutData: AboutData = {
  intro:
    'I am Adarsh Kumar — a Software Developer and AI Engineer who has completed a B.Tech. and is currently pursuing an M.Tech. Through multiple internships across diverse technical domains, I have explored how software engineering, machine learning, cloud infrastructure, and security come together to power modern products.',
  journey: [
    'My engineering journey started with a curiosity for how software systems work under the hood and evolved into building intelligent applications powered by Python, Machine Learning, and Generative AI.',
    'Across my B.Tech. foundation, hands-on internships in multiple domains, and ongoing M.Tech. studies, I have focused on bridging solid software engineering principles with emerging AI capabilities.',
    'Replace or expand these paragraphs in src/data/about.ts with your personal story, turning points, and areas you are most excited to work on next.',
  ],
  technicalInterests: [
    'Applied Artificial Intelligence & Machine Learning pipelines',
    'Generative AI, Large Language Models (LLMs), and retrieval workflows',
    'Python backend & API engineering',
    'Cloud-native deployment and scalable architecture',
    'Cybersecurity fundamentals and secure-by-design systems',
  ],
  careerObjectives:
    'Seeking software engineering, AI engineering, and applied machine learning opportunities where I can build reliable, intelligent, user-focused systems while continuing to grow alongside strong engineering teams.',
  developmentPhilosophy: [
    'Clarity over complexity — write maintainable, modular, well-typed code that teams can trust.',
    'Purposeful AI — apply ML and LLMs where they solve real user problems cleanly and reliably.',
    'Performance & security by default — treat responsiveness, accessibility, and input safety as core engineering requirements.',
    'Continuous iteration — stay curious, test assumptions, and keep learning across stacks.',
  ],
  personalInterests: [
    'Exploring emerging AI research & developer tooling (editable)',
    'Building experimental side projects and prototypes (editable)',
    'System design & clean UI craft (editable)',
    'Add your hobbies & personal interests in src/data/about.ts',
  ],
  milestones: [
    {
      id: 'milestone-mtech',
      period: 'Present (Placeholder Dates)',
      title: 'Pursuing M.Tech.',
      subtitle: '[Your M.Tech. Institution & Specialization]',
      description:
        'Deepening expertise in advanced computing, AI/ML concepts, and software systems engineering. Update institution, dates, and research focus in src/data/about.ts.',
      type: 'education',
      isPlaceholder: true,
    },
    {
      id: 'milestone-internships',
      period: 'Internship Experiences (Placeholder Dates)',
      title: 'Multiple Technical Internships',
      subtitle: 'Cross-domain Software & AI Exploration',
      description:
        'Completed multiple internships across different technical domains, gaining practical exposure to real-world engineering workflows. Add specific roles and companies in src/data/experience.ts.',
      type: 'experience',
      isPlaceholder: true,
    },
    {
      id: 'milestone-btech',
      period: 'Completed (Placeholder Dates)',
      title: 'Completed B.Tech.',
      subtitle: '[Your B.Tech. Institution & Branch]',
      description:
        'Built core foundations in programming, algorithms, software development, and computer science fundamentals. Update institution and academic highlights in src/data/education.ts.',
      type: 'education',
      isPlaceholder: true,
    },
  ],
};
