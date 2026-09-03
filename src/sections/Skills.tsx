import { useState } from 'react'
import { skillCategories } from '../data/skills'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeading, SectionShell } from '../components/SectionHeading'

export function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0]?.id ?? '')
  const active =
    skillCategories.find((category) => category.id === activeId) ??
    skillCategories[0]

  return (
    <SectionShell id="skills" ariaLabelledby="skills-heading">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Skills"
          title="A practical frontend toolkit for modern product work."
          description="Technologies I use to design, build, and ship scalable web applications."
          titleId="skills-heading"
        />
      </ScrollReveal>

      <div className="grid gap-5 lg:grid-cols-[240px_1fr] lg:gap-8">
        <ScrollReveal delay={0.05}>
          <div
            role="tablist"
            aria-label="Skill categories"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {skillCategories.map((category) => {
              const selected = category.id === active.id
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  id={`skill-tab-${category.id}`}
                  aria-controls={`skill-panel-${category.id}`}
                  onClick={() => setActiveId(category.id)}
                  className={`shrink-0 rounded-full border px-3.5 py-2 text-left text-sm transition lg:rounded-xl ${
                    selected
                      ? 'border-gold/40 bg-gold-glow text-gold-soft'
                      : 'border-line bg-surface text-fog hover:text-snow'
                  }`}
                >
                  {category.title}
                </button>
              )
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} key={active.id}>
          <div
            role="tabpanel"
            id={`skill-panel-${active.id}`}
            aria-labelledby={`skill-tab-${active.id}`}
            className="rounded-2xl border border-line bg-surface p-4 sm:p-5 md:rounded-3xl md:p-6"
          >
            <h3 className="font-display text-xl font-semibold text-snow md:text-2xl">
              {active.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {active.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-line bg-ink-soft px-3 py-1.5 text-sm text-snow transition hover:border-gold/40 hover:text-gold-soft"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </SectionShell>
  )
}
