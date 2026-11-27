import type { Project } from '@/types/project';
import projectImg1 from '@/assets/images/project-placeholder-1.svg';
import projectImg2 from '@/assets/images/project-placeholder-2.svg';
import projectImg3 from '@/assets/images/project-placeholder-3.svg';

/**
 * CENTRALIZED PROJECTS DATA (EDITABLE PLACEHOLDERS)
 * Replace these template projects with your real projects, repositories, demos, and screenshots.
 * No fabricated metrics are included.
 */
export const projectsData: Project[] = [
  {
    id: 'proj-genai-assistant',
    slug: 'generative-ai-knowledge-assistant',
    title: '[Placeholder] Generative AI Knowledge Assistant',
    shortDescription:
      'Editable template project showcasing an LLM-powered document Q&A and workflow assistant built with Python and modern web interfaces.',
    overview:
      'This is an editable placeholder project entry demonstrating how your Generative AI and LLM work will be presented. Replace the title, summary, architecture notes, and links in src/data/projects.ts with your actual project details.',
    problemStatement:
      'Teams and learners often struggle to query large collections of technical documentation quickly without losing context or source traceability.',
    proposedSolution:
      'Design a retrieval-augmented generation (RAG) workflow that indexes structured documents, retrieves relevant passages, and synthesizes grounded answers with citations.',
    architecture: [
      'Document ingestion & chunking pipeline in Python',
      'Semantic vector indexing & similarity retrieval layer',
      'Prompt orchestration with structured LLM response formatting',
      'Clean frontend interface for interactive querying and source inspection',
    ],
    category: 'Generative AI',
    technologies: ['Python', 'LLMs', 'Generative AI', 'NLP', 'API Development'],
    keyFeatures: [
      'Context-aware question answering over custom documents',
      'Modular retriever and prompt pipeline design',
      'Clear source snippet attribution in responses',
      'Replace with your real implemented features',
    ],
    image: projectImg1,
    imageAlt: 'Placeholder diagram representing an AI & LLM workflow',
    screenshots: [
      {
        src: projectImg1,
        alt: 'Placeholder architecture visual for Generative AI project',
        caption: 'Replace with actual application screenshot or architecture diagram.',
      },
    ],
    githubUrl: 'https://github.com/your-github-username/project-placeholder-1',
    liveDemoUrl: '',
    featured: true,
    status: 'Placeholder',
    isPlaceholder: true,
  },
  {
    id: 'proj-ml-classifier',
    slug: 'machine-learning-analytics-pipeline',
    title: '[Placeholder] Applied Machine Learning Pipeline',
    shortDescription:
      'Editable template project for an end-to-end Python machine learning training, evaluation, and inference API workflow.',
    overview:
      'An editable showcase template structured for your Machine Learning or Deep Learning projects. Update this entry with the dataset, modeling approach, and repository link from your real work.',
    problemStatement:
      'Experimental ML notebooks often lack reproducible preprocessing, validation, and clean serving interfaces for downstream applications.',
    proposedSolution:
      'Package data preprocessing, model training, and inference behind a structured Python codebase and typed REST API.',
    architecture: [
      'Reproducible data cleaning & feature pipeline',
      'Model training and cross-validation module',
      'Validated inference endpoint with structured JSON responses',
    ],
    category: 'AI & ML',
    technologies: ['Python', 'Machine Learning', 'Deep Learning', 'Backend Development'],
    keyFeatures: [
      'Modular training & inference separation',
      'Input schema validation prior to prediction',
      'Clean logging and reproducible configuration',
    ],
    image: projectImg1,
    imageAlt: 'Placeholder neural pipeline visualization for Machine Learning project',
    screenshots: [
      {
        src: projectImg1,
        alt: 'Machine learning pipeline placeholder screenshot',
        caption: 'Add model pipeline or dashboard screenshots here.',
      },
    ],
    githubUrl: 'https://github.com/your-github-username/project-placeholder-2',
    liveDemoUrl: '',
    featured: true,
    status: 'Placeholder',
    isPlaceholder: true,
  },
  {
    id: 'proj-python-security',
    slug: 'python-security-audit-utility',
    title: '[Placeholder] Python Security & Hygiene Utility',
    shortDescription:
      'Editable template project highlighting Python automation and cybersecurity fundamentals for configuration and endpoint checks.',
    overview:
      'An editable placeholder entry designed for your Cybersecurity or Python Development work. Customize this entry with the exact tools, checks, and scripts you have built.',
    problemStatement:
      'Developers need fast, repeatable checks to catch common misconfigurations, weak headers, or unsafe defaults early in development.',
    proposedSolution:
      'Create a lightweight Python CLI and reporting module that inspects target configurations and outputs actionable security findings.',
    architecture: [
      'Modular check runner implemented in Python',
      'Rule-based inspection for security headers and configuration hygiene',
      'Structured JSON/Markdown report exporter',
    ],
    category: 'Cybersecurity',
    technologies: ['Python', 'Cybersecurity', 'Security Concepts', 'API Development'],
    keyFeatures: [
      'Extensible rule checks with clear remediation notes',
      'Zero-bloat CLI execution workflow',
      'Structured output for easy review',
    ],
    image: projectImg2,
    imageAlt: 'Placeholder terminal visualization for Python & Security project',
    screenshots: [
      {
        src: projectImg2,
        alt: 'Security CLI placeholder preview',
        caption: 'Replace with terminal output or report screenshot.',
      },
    ],
    githubUrl: 'https://github.com/your-github-username/project-placeholder-3',
    liveDemoUrl: '',
    featured: true,
    status: 'Placeholder',
    isPlaceholder: true,
  },
  {
    id: 'proj-cloud-api',
    slug: 'cloud-ready-python-service',
    title: '[Placeholder] Cloud-Ready Python Backend Service',
    shortDescription:
      'Editable template project for a containerized Python backend service configured for cloud deployment and observability.',
    overview:
      'An editable placeholder demonstrating how Cloud Computing and Python Development projects appear in your portfolio.',
    problemStatement:
      'Moving local backend services to cloud environments requires predictable configuration, health endpoints, and environment-driven secrets.',
    proposedSolution:
      'Structure an API service with strict environment validation, health probes, and cloud deployment configuration.',
    architecture: [
      'Environment-variable-driven configuration loader',
      'REST API service with health and readiness endpoints',
      'Cloud deployment manifest and documentation',
    ],
    category: 'Cloud Computing',
    technologies: ['Cloud Computing', 'Python', 'Backend Development', 'API Development'],
    keyFeatures: [
      'Environment-based configuration with safe defaults',
      'Clean separation of routes, services, and validation',
      'Ready for cloud container or PaaS deployment',
    ],
    image: projectImg3,
    imageAlt: 'Placeholder architecture diagram for Cloud & Web project',
    screenshots: [
      {
        src: projectImg3,
        alt: 'Cloud architecture placeholder',
        caption: 'Add cloud architecture or deployment screenshots here.',
      },
    ],
    githubUrl: 'https://github.com/your-github-username/project-placeholder-4',
    liveDemoUrl: '',
    featured: false,
    status: 'Placeholder',
    isPlaceholder: true,
  },
  {
    id: 'proj-python-automation',
    slug: 'python-developer-automation-toolkit',
    title: '[Placeholder] Python Developer Automation Toolkit',
    shortDescription:
      'Editable template project for Python scripting, data processing utilities, and developer productivity workflows.',
    overview:
      'Use this placeholder to highlight pure Python engineering projects, CLI utilities, or backend automation scripts.',
    problemStatement:
      'Repetitive file processing, data validation, and workflow tasks slow down day-to-day engineering.',
    proposedSolution:
      'Build a well-tested Python package with clean CLI commands and reusable utility modules.',
    architecture: [
      'Typed Python modules with clear separation of concerns',
      'CLI entrypoint with helpful error messages',
      'Automated validation and unit test structure',
    ],
    category: 'Python Development',
    technologies: ['Python', 'Software Engineering', 'API Development'],
    keyFeatures: [
      'Clean modular Python codebase',
      'Helpful validation and error handling',
      'Easy to extend with additional subcommands',
    ],
    image: projectImg2,
    imageAlt: 'Placeholder visual for Python Development project',
    screenshots: [
      {
        src: projectImg2,
        alt: 'Python toolkit placeholder',
        caption: 'Replace with real project screenshots.',
      },
    ],
    githubUrl: 'https://github.com/your-github-username/project-placeholder-5',
    liveDemoUrl: '',
    featured: false,
    status: 'Placeholder',
    isPlaceholder: true,
  },
  {
    id: 'proj-web-platform',
    slug: 'modern-react-typescript-web-app',
    title: '[Placeholder] Full-Stack TypeScript Web Application',
    shortDescription:
      'Editable template project showcasing responsive React, TypeScript, Tailwind CSS, and API integration.',
    overview:
      'Use this placeholder slot for web development work, interactive dashboards, or full-stack applications.',
    problemStatement:
      'Users expect fast, accessible, dark-mode-ready web interfaces without bloated client bundles.',
    proposedSolution:
      'Architect a modular React + TypeScript application with route-based code splitting, schema validation, and responsive design.',
    architecture: [
      'Component-driven React + TypeScript UI',
      'Centralized data & state management',
      'Validated API communication layer',
    ],
    category: 'Web Development',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Software Engineering'],
    keyFeatures: [
      'Responsive bento-inspired layout',
      'Accessible keyboard navigation & theme support',
      'Strict TypeScript interfaces across modules',
    ],
    image: projectImg3,
    imageAlt: 'Placeholder visual for Web Development project',
    screenshots: [
      {
        src: projectImg3,
        alt: 'Web development placeholder screenshot',
        caption: 'Replace with live web app screenshots.',
      },
    ],
    githubUrl: 'https://github.com/your-github-username/project-placeholder-6',
    liveDemoUrl: '',
    featured: false,
    status: 'Placeholder',
    isPlaceholder: true,
  },
];
