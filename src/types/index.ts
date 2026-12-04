export interface NavLink {
  label: string
  href: string
}

export interface SkillCategory {
  id: string
  title: string
  skills: string[]
}

export interface ExperienceItem {
  company: string
  role: string
  period: string
  location?: string
  highlights: string[]
}

export interface Project {
  id: string
  name: string
  role: string
  period?: string
  featured: boolean
  description: string
  overview: string
  technologies: string[]
  features: string[]
  architecture: string[]
  responsibilities: string[]
  challenges: string[]
  solutions: string[]
  liveUrl?: string
  appUrl?: string
  isPrivate?: boolean
  accent: string
  visualLabel: string
}

export interface PerformanceItem {
  title: string
  description: string
  icon: string
}

export interface ContactInfo {
  email: string
  linkedIn: string
  phone: string
  location: string
}
