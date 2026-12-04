import { motion } from 'framer-motion'
import { ArrowUpRight, Eye, Lock } from 'lucide-react'
import type { Project } from '../types'
import { Button } from './Button'

interface ProjectCardProps {
  project: Project
  index: number
  onOpen: (project: Project) => void
  large?: boolean
}

export function ProjectCard({
  project,
  index,
  onOpen,
  large = false,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-surface transition duration-500 hover:border-gold/35 hover:shadow-glow md:rounded-3xl ${
        large ? 'md:col-span-2' : ''
      }`}
    >
      <div
        className="relative overflow-hidden border-b border-line"
        style={{
          background: `linear-gradient(145deg, rgba(232,165,75,0.16), transparent 55%), radial-gradient(circle at 80% 20%, ${project.accent}33, transparent 45%), #0d0d0d`,
        }}
      >
        <div className="grid-noise absolute inset-0 opacity-50" />
        <div className="relative flex flex-col gap-3 p-4 sm:p-5 md:gap-4 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <span className="rounded-full border border-line bg-ink/50 px-2.5 py-1 text-[0.7rem] font-medium text-gold-soft backdrop-blur sm:text-xs">
              {project.role}
            </span>
            {project.period ? (
              <span className="text-[0.7rem] text-fog sm:text-xs">
                {project.period}
              </span>
            ) : null}
          </div>
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight text-snow/15 md:text-4xl">
              {String(index + 1).padStart(2, '0')}
            </p>
            <p className="mt-1 text-xs text-fog sm:text-sm">{project.visualLabel}</p>
          </div>
        </div>
      </div>

      <div className="flex h-full flex-col p-4 sm:p-5 md:p-6">
        <h3 className="font-display text-xl font-semibold tracking-tight text-snow md:text-2xl">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-fog">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.slice(0, large ? 7 : 5).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-line bg-ink-soft px-2.5 py-1 text-xs text-snow/85"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.features.length ? (
          <ul className="mt-4 grid gap-1.5 text-sm text-fog sm:grid-cols-2">
            {project.features.slice(0, large ? 6 : 4).map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {feature}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2.5">
          {project.liveUrl ? (
            <Button
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              Visit Live Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : null}
          {project.appUrl ? (
            <Button
              href={project.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              Ionic App
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : null}
          {!project.liveUrl && !project.appUrl ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-fog">
              <Lock className="h-4 w-4" aria-hidden="true" />
              Private / Client Project
            </span>
          ) : null}
          <Button variant="secondary" onClick={() => onOpen(project)}>
            <Eye className="h-4 w-4" aria-hidden="true" />
            View Details
          </Button>
        </div>
      </div>
    </motion.article>
  )
}
