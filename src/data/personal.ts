import type { ContactInfo, NavLink } from '../types'

export const personal = {
  name: 'Kavita Ahirwar',
  title: 'Full Stack & Frontend Developer',
  subtitle: 'Full Stack & Frontend Developer | React.js | Next.js | Angular',
  experienceLabel: 'around 4 years',
  heroDescription:
    'Full Stack and Frontend Developer with around 4 years of experience building scalable, high-performance web applications using React.js, Next.js, Angular, TypeScript, and modern frontend technologies.',
  about: [
    'I am a Full Stack and Frontend Developer with around 4 years of professional experience building scalable and high-performance web applications using React.js, Next.js, Angular, TypeScript, and modern frontend technologies.',
    'I specialize in reusable component architecture, state management, REST API integration, authentication, Micro-Frontend architecture, performance optimization, and responsive UI development.',
    'I have worked closely with designers, backend engineers, QA teams, and product stakeholders in Agile/Scrum environments to deliver production-ready applications.',
  ],
  stats: [
    { label: '4+ Years', value: 'Experience' },
    { label: 'React.js', value: 'Core Stack' },
    { label: 'Next.js', value: 'SSR / SSG' },
    { label: 'Angular', value: 'Enterprise UI' },
    { label: 'Micro-Frontend', value: 'Architecture' },
  ],
  highlightTech: ['React', 'Next.js', 'Angular', 'TypeScript'],
  resumePath: '/Kavita_Ahirwar_FE_Resume.pdf',
  seo: {
    title: 'Kavita Ahirwar | Full Stack & Frontend Developer | React.js | Next.js | Angular',
    description:
      'Kavita Ahirwar is a Full Stack and Frontend Developer with around 4 years of experience specializing in React.js, Next.js, Angular, TypeScript and scalable web applications.',
    siteUrl: 'https://kavita-ahirwar.vercel.app',
  },
}

export const contact: ContactInfo = {
  email: 'kavitasunehare@gmail.com',
  linkedIn: 'https://linkedin.com/in/kavita-ahirwar-909aa6210/',
  phone: '+91 8269395756',
  location: 'Indore, Madhya Pradesh, India',
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Contact', href: '#contact' },
]
