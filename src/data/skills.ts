import type { SkillCategory } from '../types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      'React.js',
      'Next.js',
      'Angular',
      'TypeScript',
      'JavaScript ES6+',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'state',
    title: 'State Management',
    skills: ['Redux', 'Context API', 'NgRx', 'RxJS'],
  },
  {
    id: 'ui',
    title: 'UI & Styling',
    skills: [
      'Tailwind CSS',
      'Material UI',
      'Angular Material',
      'Bootstrap',
      'PrimeNG',
      'SCSS',
    ],
  },
  {
    id: 'api',
    title: 'API & Backend Integration',
    skills: [
      'REST APIs',
      'Cookie Authentication',
      'Token Authentication',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
  },
  {
    id: 'performance',
    title: 'Performance',
    skills: [
      'Lazy Loading',
      'Code Splitting',
      'Bundle Optimization',
      'Lighthouse',
      'Core Web Vitals',
      'Image Optimization',
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    skills: ['Jest', 'ts-jest', 'babel-jest', 'Jasmine', 'Karma'],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: ['Git', 'GitHub', 'GitLab', 'Postman', 'Vite', 'npm', 'yarn'],
  },
  {
    id: 'ai',
    title: 'AI Development Tools',
    skills: ['Cursor AI', 'GitHub Copilot', 'Claude AI', 'ChatGPT', 'Gemini AI'],
  },
]
