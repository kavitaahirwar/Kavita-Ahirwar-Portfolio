import { useState } from 'react'
import { featuredProjects, otherProjects } from '../data/projects'
import type { Project } from '../types'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeading, SectionShell } from '../components/SectionHeading'

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <SectionShell id="projects" ariaLabelledby="projects-heading">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Projects"
          title="Featured work that reflects production frontend craft."
          description="Selected projects spanning event platforms, hybrid applications, healthcare claims, chronic care, and Angular SPAs."
          titleId="projects-heading"
        />
      </ScrollReveal>

      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpen={setSelected}
            large={index === 0}
          />
        ))}
      </div>

      {otherProjects.length ? (
        <div className="mt-10">
          <ScrollReveal>
            <h3 className="font-display text-xl font-semibold text-snow md:text-2xl">
              Other Projects
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm text-fog md:text-base">
              Additional product work from my professional experience.
            </p>
          </ScrollReveal>

          <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-5">
            {otherProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index + featuredProjects.length}
                onOpen={setSelected}
              />
            ))}
          </div>
        </div>
      ) : null}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </SectionShell>
  )
}
