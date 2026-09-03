export const architectureLayers = [
  {
    title: 'UI / Components',
    description: 'Reusable, accessible interface building blocks',
  },
  {
    title: 'State Management',
    description: 'Predictable client state with Redux, Context, NgRx, or RxJS',
  },
  {
    title: 'API / Services',
    description: 'Abstracted service layer for REST communication',
  },
  {
    title: 'Authentication',
    description: 'Cookie and token-based secure access flows',
  },
  {
    title: 'Backend APIs',
    description: 'Contract-driven integration with server endpoints',
  },
  {
    title: 'Database',
    description: 'Persistent data owned by backend services',
  },
]

export const architecturePrinciples = [
  {
    title: 'Reusable components',
    description:
      'Shared UI primitives and feature components that stay consistent across screens.',
  },
  {
    title: 'Feature-based architecture',
    description:
      'Organize code by domain features for clearer ownership and scalability.',
  },
  {
    title: 'State management',
    description:
      'Choose the right model—Redux, Context API, NgRx, or RxJS—based on complexity.',
  },
  {
    title: 'API abstraction',
    description:
      'Isolate network calls behind services so UI stays focused on presentation.',
  },
  {
    title: 'Authentication',
    description:
      'Implement cookie and token strategies with protected routes and secure storage patterns.',
  },
  {
    title: 'Error handling',
    description:
      'Surface failures clearly and recover gracefully without breaking the user flow.',
  },
  {
    title: 'Performance optimization',
    description:
      'Lazy loading, route-level code splitting, and Lighthouse-informed improvements.',
  },
  {
    title: 'Testing',
    description:
      'Unit tests with Jest for React/Next.js and Jasmine/Karma for Angular as part of delivery.',
  },
]

export const microFrontendNodes = [
  { id: 'shell', label: 'Shell Application', level: 0 },
  { id: 'react', label: 'React App', level: 1 },
  { id: 'angular', label: 'Angular App', level: 1 },
  { id: 'shared', label: 'Shared UI', level: 1 },
]

export const performanceItems = [
  {
    title: 'Lazy loading',
    description:
      'Load routes and heavy modules on demand to keep initial bundles lean.',
    icon: 'layers',
  },
  {
    title: 'Route-level code splitting',
    description:
      'Split application code by route so users only download what they need.',
    icon: 'split',
  },
  {
    title: 'Bundle optimization',
    description:
      'Reduce unused JavaScript and keep production builds focused and efficient.',
    icon: 'package',
  },
  {
    title: 'Lighthouse',
    description:
      'Use Lighthouse audits to identify and address frontend performance issues.',
    icon: 'gauge',
  },
  {
    title: 'Core Web Vitals',
    description:
      'Design and implement with loading, interactivity, and visual stability in mind.',
    icon: 'activity',
  },
  {
    title: 'Image optimization',
    description:
      'Serve appropriately sized assets and modern formats where the stack allows.',
    icon: 'image',
  },
  {
    title: 'Responsive design',
    description:
      'Ship interfaces that remain usable from compact phones to wide desktops.',
    icon: 'smartphone',
  },
  {
    title: 'Reusable components',
    description:
      'Consistent components reduce duplication and help maintain performance patterns.',
    icon: 'blocks',
  },
]

export const testingStacks = [
  {
    title: 'React / Next.js',
    tools: ['Jest', 'ts-jest', 'babel-jest'],
    description:
      'Unit testing for components and utilities as part of the React and Next.js workflow.',
  },
  {
    title: 'Angular',
    tools: ['Jasmine', 'Karma'],
    description:
      'Angular unit testing with Jasmine and Karma to validate feature behavior.',
  },
]

export const aiTools = [
  'Cursor AI',
  'GitHub Copilot',
  'Claude AI',
  'ChatGPT',
  'Gemini AI',
]

export const aiDescription =
  'I use AI-assisted development tools to accelerate implementation, explore solutions, refactor code, improve documentation, debug issues, and increase development productivity while maintaining engineering quality and reviewing generated code carefully.'
