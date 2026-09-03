import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'myticketpartner',
    name: 'MyTicketPartner (MTP)',
    role: 'Next.js Developer',
    period: 'Feb 2024 – Present',
    featured: true,
    description:
      'SEO-optimized event ticketing platform built using Next.js with server-side rendering, static generation, dynamic routing, authentication, REST API integration, event management, payment processing and ticket validation workflows.',
    overview:
      'My Ticket Partner is a digital platform for purchasing and managing event tickets, while enabling organizers to create and host events. Built as a scalable, SEO-friendly web application with optimized performance, organization creation, event management, and secure ticket transactions.',
    technologies: [
      'Next.js',
      'TypeScript',
      'REST APIs',
      'Cookie Authentication',
      'SSR',
      'SSG',
      'Dynamic Routing',
    ],
    features: [
      'Event management',
      'Organization management',
      'Authentication',
      'Payment processing',
      'Ticket validation',
      'SSR',
      'SSG',
      'Dynamic routing',
      'Responsive UI',
    ],
    architecture: [
      'Next.js App Router / pages with SSR and SSG',
      'Dynamic routing for events and organizations',
      'Cookie and token-based authentication flows',
      'REST API integration layer',
      'Reusable UI component system',
      'SEO with dynamic sitemap and organization-specific theming',
    ],
    responsibilities: [
      'Led frontend development using Next.js with SSR and dynamic routing.',
      'Integrated REST APIs securely using cookie and token-based authentication.',
      'Built reusable UI components and ensured responsive design across devices.',
      'Implemented features for organization creation, event management, and secure ticket transactions.',
      'Implemented SEO best practices including dynamic sitemap generation and organization-specific theming.',
      'Collaborated with backend developers to ensure smooth API consumption and data flow.',
    ],
    challenges: [
      'Delivering SEO-friendly pages while supporting dynamic event and organization content.',
      'Securing ticket and payment workflows with reliable authentication.',
      'Keeping UI consistent across multi-organization theming and responsive layouts.',
    ],
    solutions: [
      'Used SSR and SSG strategically for crawlability and performance.',
      'Implemented cookie/token authentication for secure API access.',
      'Built reusable components and organization-specific theming patterns.',
    ],
    liveUrl: 'https://myticketpartner.com/',
    accent: '#E8A54B',
    visualLabel: 'Event Ticketing · SSR / SSG',
  },
  {
    id: 'tarlen',
    name: 'Tarlen Car Share',
    role: 'React / Next.js / Angular / Ionic',
    period: 'May 2023 – December 2024',
    featured: true,
    description:
      'Hybrid car rental platform where hosts can list vehicles and guests can search, book and manage trips across web and mobile applications.',
    overview:
      'A hybrid car rental platform built using Angular, Ionic, React, and Module Federation, enabling hosts to list vehicles and guests to search, book, and manage trips across web and mobile. Also includes an SEO-optimized Next.js marketing website with server-side rendering.',
    technologies: [
      'React',
      'Next.js',
      'Angular',
      'Ionic',
      'Module Federation',
      'Firebase',
    ],
    features: [
      'Host vehicle listings',
      'Guest search and booking',
      'Trip management',
      'Role-based authentication',
      'Web and mobile delivery',
      'SEO-optimized marketing site',
      'Micro-Frontend / Module Federation',
    ],
    architecture: [
      'Micro-Frontend architecture with Module Federation',
      'Angular + Ionic hybrid application shell',
      'Shared UI across federated modules',
      'Firebase-backed authentication',
      'Next.js marketing website with SSR focus',
    ],
    responsibilities: [
      'Collaborated with senior developers to design, develop, and optimize application features.',
      'Implemented new features to enhance functionality and improve user experience.',
      'Integrated APIs for seamless data communication and backend connectivity.',
      'Identified and resolved bugs to ensure application stability and performance.',
      'Developed the SEO-optimized marketing website using Next.js.',
    ],
    challenges: [
      'Coordinating features across web and mobile surfaces in a hybrid stack.',
      'Scaling UI through Module Federation without fragmenting shared patterns.',
      'Delivering a secure booking experience with role-based access.',
    ],
    solutions: [
      'Used Module Federation to separate and share application modules cleanly.',
      'Implemented Firebase role-based authentication for hosts and guests.',
      'Built a Next.js marketing site for SEO and acquisition.',
    ],
    liveUrl: 'https://tarlen.co.za/',
    accent: '#F0B35A',
    visualLabel: 'Micro-Frontend · Module Federation',
  },
  {
    id: 'ccm',
    name: 'Chronic Care Management (CCM)',
    role: 'Angular Developer',
    period: 'January 2023 – April 2023',
    featured: false,
    description:
      'Healthcare domain product focused on oversight, education, and continuous monitoring for patients managing long-term medical conditions.',
    overview:
      'Chronic Care Management supports patients with long-term conditions by enabling healthcare professionals to monitor, educate, and guide care. The product helps patients understand their condition, adhere to treatment plans, and improve quality of life.',
    technologies: ['Angular', 'TypeScript', 'RxJS', 'REST APIs'],
    features: [
      'Chronic care monitoring workflows',
      'Patient-focused care support',
      'Feature development on Angular',
      'REST API integration',
      'Bug fixes and stability improvements',
    ],
    architecture: [
      'Angular feature modules',
      'Component-driven UI',
      'REST API integration for backend sync',
    ],
    responsibilities: [
      'Collaborated with senior developers to design, develop, and optimize application features.',
      'Implemented new features to enhance functionality and improve user experience.',
      'Integrated APIs for seamless data communication and backend connectivity.',
      'Identified and resolved bugs to ensure application stability and performance.',
    ],
    challenges: [
      'Supporting complex healthcare workflows with clear and maintainable UI.',
      'Integrating reliably with backend services for care data.',
    ],
    solutions: [
      'Built and refined Angular features with reusable patterns.',
      'Integrated REST APIs carefully and resolved stability issues through debugging.',
    ],
    isPrivate: true,
    accent: '#C4893A',
    visualLabel: 'Healthcare · Angular',
  },
  {
    id: 'drink-the-drink',
    name: 'Drink The Drink',
    role: 'Junior Angular Developer',
    period: 'Oct 2023 – January 2024',
    featured: false,
    description:
      'Angular-based event booking and gathering application with a responsive UI for listing events, inviting friends, and enabling others to join.',
    overview:
      'An Angular event booking and gathering application with an intuitive, interactive design for event listing, invitations, and joining flows.',
    technologies: ['Angular', 'TypeScript', 'REST APIs', 'Responsive UI'],
    features: [
      'Event listings',
      'Friend invitations',
      'Join event flows',
      'Responsive UI',
      'REST API integration',
    ],
    architecture: [
      'Angular SPA structure',
      'Component-based event flows',
      'REST API data exchange',
    ],
    responsibilities: [
      'Collaborated with senior developers to design, develop, and optimize application features.',
      'Implemented new features to enhance event creation, invitations, and user interactions.',
      'Integrated APIs for seamless data exchange and real-time event updates.',
      'Identified and resolved bugs to ensure application stability and smooth functionality.',
      'Developed a fully responsive UI to provide an optimal user experience across devices.',
    ],
    challenges: [
      'Keeping invitation and event flows intuitive on smaller screens.',
      'Maintaining stability while adding interactive event features.',
    ],
    solutions: [
      'Prioritized responsive UI patterns across devices.',
      'Iterated on features with API integration and targeted bug fixes.',
    ],
    isPrivate: true,
    accent: '#D4A574',
    visualLabel: 'Events · Angular SPA',
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const otherProjects = projects.filter((p) => !p.featured)
