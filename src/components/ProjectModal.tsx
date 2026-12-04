import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Lock, X } from 'lucide-react'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import type { Project } from '../types'
import { Button } from './Button'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            aria-label="Close project details"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-line bg-surface sm:rounded-3xl"
          >
            <div
              className="relative shrink-0 border-b border-line px-5 py-5 sm:px-8"
              style={{
                background: `linear-gradient(120deg, ${project.accent}22, transparent 60%)`,
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft">
                    {project.period
                      ? `${project.role} · ${project.period}`
                      : project.role}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-display mt-2 text-2xl font-semibold tracking-tight text-snow sm:text-3xl"
                  >
                    {project.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-snow hover:bg-ink"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="space-y-8 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
              <ModalBlock title="Overview">
                <p className="text-sm leading-relaxed text-fog sm:text-base">
                  {project.overview}
                </p>
              </ModalBlock>

              <ModalBlock title="Technologies">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-ink-soft px-3 py-1 text-xs text-snow"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </ModalBlock>

              <ModalBlock title="Architecture">
                <ul className="space-y-2 text-sm text-fog">
                  {project.architecture.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </ModalBlock>

              <ModalBlock title="Responsibilities">
                <ul className="space-y-2 text-sm text-fog">
                  {project.responsibilities.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </ModalBlock>

              <ModalBlock title="Key Features">
                <div className="flex flex-wrap gap-2">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full border border-gold/25 bg-gold-glow px-3 py-1 text-xs text-gold-soft"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </ModalBlock>

              <div className="grid gap-6 sm:grid-cols-2">
                <ModalBlock title="Challenges">
                  <ul className="space-y-2 text-sm text-fog">
                    {project.challenges.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </ModalBlock>
                <ModalBlock title="Solutions">
                  <ul className="space-y-2 text-sm text-fog">
                    {project.solutions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </ModalBlock>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5 border-t border-line bg-ink-soft/80 px-5 py-4 sm:px-8">
              {project.liveUrl ? (
                <Button
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full sm:w-auto"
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
                  className="w-full sm:w-auto"
                >
                  Ionic App
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              ) : null}
              {!project.liveUrl && !project.appUrl ? (
                <span className="inline-flex items-center gap-2 text-sm text-fog">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  Private / Client Project
                </span>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function ModalBlock({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold tracking-wide text-snow">{title}</h4>
      <div className="mt-3">{children}</div>
    </div>
  )
}
