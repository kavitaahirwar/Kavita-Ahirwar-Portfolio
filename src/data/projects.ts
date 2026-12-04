import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'myticketpartner',
    name: 'My Ticket Partner (MTP)',
    role: 'Next.js Developer',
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
    liveUrl: 'http://myticketpartner.com/',
    accent: '#E8A54B',
    visualLabel: 'Event Ticketing · SSR / SSG',
  },
  {
    id: 'tarlen',
    name: 'Tarlen Car Share',
    role: 'React / Next.js / Angular / Ionic',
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
    appUrl: 'https://play.google.com/store/apps/details?id=com.tarlenapp',
    accent: '#F0B35A',
    visualLabel: 'Micro-Frontend · Module Federation',
  },
  {
    id: 'cigna',
    name: 'Cigna Claim Companion',
    role: 'Angular Developer',
    featured: true,
    description:
      'Enterprise healthcare claims verification platform built with Angular 18, where claim data is validated, mismatches are flagged, and reviewers confirm AI-driven findings.',
    overview:
      'Cigna Claim Companion is an enterprise healthcare claims verification application. Frontend work covers claim verification and system validation workflows inside an Nx monorepo, with REST integrations for claim data and review screens that surface AI-driven validation flags for human review.',
    technologies: [
      'Angular 18',
      'TypeScript',
      'RxJS',
      'Nx',
      'REST APIs',
    ],
    features: [
      'Claim verification workflows',
      'System validation workflows',
      'AI-driven validation flags',
      'Data mismatch highlighting',
      'Human review support',
      'REST API integration',
    ],
    architecture: [
      'Nx monorepo with shared libraries',
      'prepay-t4 library for claim verification',
      'Angular 18 feature modules',
      'RxJS-based API and workflow state',
      'REST integrations with Proclaim, XNET OCR, and T4 services',
    ],
    responsibilities: [
      'Developed and maintained frontend features for an enterprise healthcare claims verification application using Angular 18 and TypeScript.',
      'Worked within an Nx monorepo, contributing to the prepay-t4 library and implementing claim verification and system validation workflows.',
      'Integrated REST APIs involving Proclaim, XNET OCR, and T4 services to manage claim-related data between frontend and backend.',
      'Implemented frontend validation workflows that display AI-driven validation flags, highlight data mismatches, and support human review.',
    ],
    challenges: [
      'Presenting complex claim mismatches clearly enough for reviewers to act on them.',
      'Coordinating data from multiple claim services inside one verification flow.',
      'Keeping shared claim logic consistent across an Nx monorepo.',
    ],
    solutions: [
      'Built validation screens that surface AI flags and highlight mismatched fields for human review.',
      'Integrated Proclaim, XNET OCR, and T4 services through a shared REST layer.',
      'Placed claim verification logic in the prepay-t4 library so workflows stay reusable.',
    ],
    isPrivate: true,
    accent: '#B8894A',
    visualLabel: 'Healthcare Claims · Angular 18',
  },
  {
    id: 'ccm',
    name: 'Chronic Care Management (CCM)',
    role: 'Angular Developer',
    featured: false,
    description:
      'Angular chronic-care monitoring platform with patient vitals tracking, care-plan dashboards, and clinician data-entry workflows.',
    overview:
      'Chronic Care Management supports patients with long-term conditions through vitals tracking and care-plan dashboards. Clinicians and patients enter data through Reactive Forms, while REST APIs keep the portal in sync with backend services.',
    technologies: ['Angular', 'TypeScript', 'Reactive Forms', 'REST APIs'],
    features: [
      'Patient vitals tracking',
      'Care-plan dashboards',
      'Clinician and patient data entry',
      'Custom form validators',
      'REST API synchronization',
    ],
    architecture: [
      'Angular feature modules for care monitoring',
      'Reactive Forms with custom validators',
      'REST API integration for patient data sync',
    ],
    responsibilities: [
      'Built Angular modules for a chronic-care monitoring platform, including patient vitals tracking and care-plan dashboards.',
      'Implemented Reactive Forms with custom validators for clinician and patient data-entry workflows.',
      'Integrated REST APIs to keep patient data synchronized between the portal and backend services.',
      'Resolved cross-device rendering issues found during UAT, improving form stability across browsers.',
    ],
    challenges: [
      'Keeping clinician and patient data-entry forms reliable across browsers and devices.',
      'Synchronizing patient vitals and care-plan data with backend services.',
    ],
    solutions: [
      'Used Reactive Forms with custom validators for structured clinical data entry.',
      'Fixed cross-device rendering issues found in UAT so forms stayed stable across browsers.',
    ],
    liveUrl: 'https://healthccmp.reinvision.com/',
    accent: '#C4893A',
    visualLabel: 'Healthcare · Angular',
  },
  {
    id: 'drink-the-drink',
    name: 'Drink The Drink',
    role: 'Junior Angular Developer',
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
