import type { SkillCategory } from '@/types/skills';

/**
 * CENTRALIZED SKILLS DATA
 * No fake skill percentages or proficiency bars are included.
 * Add new languages, frameworks, tools, or cloud platforms directly below.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used for software engineering, scripting, and AI workflows.',
    accent: 'green',
    extensibleNote: 'Easily add TypeScript, C++, Java, SQL, or additional languages in src/data/skills.ts.',
    skills: [
      {
        id: 'python',
        name: 'Python',
        description:
          'Primary language for AI/ML experiments, automation, backend services, and API engineering.',
        icon: 'code',
        tags: ['Core Language', 'AI / Backend'],
      },
      {
        id: 'more-languages',
        name: 'Additional Languages (Editable)',
        description:
          'Slot ready for additional languages from your coursework and internships (e.g., TypeScript, JavaScript, C++, SQL).',
        icon: 'terminal',
        tags: ['Editable Slot'],
        isPlaceholderNote: true,
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Designing intelligent workflows, model pipelines, and generative AI applications.',
    accent: 'purple',
    extensibleNote: 'Add specific libraries like PyTorch, scikit-learn, LangChain, or Hugging Face as desired.',
    skills: [
      {
        id: 'machine-learning',
        name: 'Machine Learning',
        description: 'Supervised/unsupervised modeling, evaluation workflows, and data preprocessing.',
        icon: 'brain',
      },
      {
        id: 'deep-learning',
        name: 'Deep Learning',
        description: 'Neural architectures, representation learning, and model experimentation.',
        icon: 'cpu',
      },
      {
        id: 'generative-ai',
        name: 'Generative AI',
        description: 'Building practical generative applications, prompt workflows, and AI-assisted tools.',
        icon: 'sparkles',
      },
      {
        id: 'llms',
        name: 'Large Language Models (LLMs)',
        description: 'LLM orchestration, structured outputs, context engineering, and RAG concepts.',
        icon: 'messageSquare',
      },
      {
        id: 'nlp',
        name: 'Natural Language Processing (NLP)',
        description: 'Text processing, embeddings, semantic search, and language understanding tasks.',
        icon: 'layers',
      },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Engineering clean backends, APIs, and maintainable full-stack applications.',
    accent: 'blue',
    extensibleNote: 'Add frameworks (FastAPI, Flask, React, Node.js, etc.) inside src/data/skills.ts.',
    skills: [
      {
        id: 'backend-dev',
        name: 'Backend Development',
        description: 'Structured application logic, data validation, and service modularization.',
        icon: 'server',
      },
      {
        id: 'api-dev',
        name: 'API Development',
        description: 'RESTful interface design, request validation, error handling, and integration.',
        icon: 'webhook',
      },
      {
        id: 'software-engineering',
        name: 'Software Engineering',
        description: 'Clean architecture, version control, modular design, and maintainable TypeScript/Python code.',
        icon: 'layers',
      },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    subtitle: 'Applying defensive thinking and secure software practices across applications.',
    accent: 'green',
    extensibleNote: 'Add specific security tools, labs, or frameworks you have worked with.',
    skills: [
      {
        id: 'cybersecurity-fundamentals',
        name: 'Cybersecurity Fundamentals',
        description: 'Core principles of confidentiality, integrity, availability, and threat awareness.',
        icon: 'shield',
      },
      {
        id: 'security-concepts',
        name: 'Security Concepts',
        description: 'Input validation, safe secrets handling, least-privilege design, and secure API hygiene.',
        icon: 'lock',
      },
      {
        id: 'security-tools-slot',
        name: 'Specific Tools & Labs (Editable)',
        description: 'Placeholder slot to list specific security tools or testing environments you use.',
        icon: 'terminal',
        tags: ['Editable Slot'],
        isPlaceholderNote: true,
      },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Deploying, configuring, and scaling applications in modern cloud environments.',
    accent: 'blue',
    extensibleNote: 'Add cloud providers (AWS, GCP, Azure), Docker, CI/CD, or tooling in src/data/skills.ts.',
    skills: [
      {
        id: 'cloud-computing',
        name: 'Cloud Computing',
        description: 'Understanding cloud service models, environment-based configuration, and deployment readiness.',
        icon: 'cloud',
      },
      {
        id: 'cloud-tools-slot',
        name: 'Platforms & Tooling (Editable)',
        description: 'Placeholder slot for specific cloud platforms, containers, and automation tools.',
        icon: 'terminal',
        tags: ['Editable Slot'],
        isPlaceholderNote: true,
      },
    ],
  },
];
