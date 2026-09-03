import { experiences, internship } from '../data/experience'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeading, SectionShell } from '../components/SectionHeading'

export function Experience() {
  return (
    <SectionShell
      id="experience"
      ariaLabelledby="experience-heading"
      className="bg-ink-soft"
    >
      <ScrollReveal>
        <SectionHeading
          eyebrow="Experience"
          title="Professional journey in frontend engineering."
          titleId="experience-heading"
        />
      </ScrollReveal>

      <div className="relative">
        <div
          className="absolute top-2 bottom-2 left-[11px] w-px bg-line md:left-[15px]"
          aria-hidden="true"
        />

        <ol className="space-y-6 md:space-y-8">
          {experiences.map((item, index) => (
            <ScrollReveal
              key={item.company}
              as="li"
              delay={index * 0.05}
              className="relative grid gap-3 pl-10 md:grid-cols-[200px_1fr] md:gap-8 md:pl-12"
            >
              <div className="absolute top-1 left-0 flex h-6 w-6 items-center justify-center rounded-full border border-gold/50 bg-ink md:h-8 md:w-8">
                <span className="h-2 w-2 rounded-full bg-gold" />
              </div>

              <div>
                <p className="text-sm font-medium text-gold-soft">{item.period}</p>
                {item.location ? (
                  <p className="mt-0.5 text-sm text-fog">{item.location}</p>
                ) : null}
              </div>

              <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5 md:rounded-3xl md:p-6">
                <h3 className="font-display text-lg font-semibold text-snow md:text-xl">
                  {item.role}
                </h3>
                <p className="mt-1.5 text-sm text-gold-soft md:text-base">
                  {item.company}
                </p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-3">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-sm leading-relaxed text-fog"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}

          <ScrollReveal
            as="li"
            delay={0.08}
            className="relative pl-10 md:pl-12"
          >
            <div className="absolute top-1 left-0 flex h-6 w-6 items-center justify-center rounded-full border border-line bg-ink md:h-8 md:w-8">
              <span className="h-2 w-2 rounded-full bg-fog" />
            </div>
            <div className="rounded-2xl border border-dashed border-line p-4 md:p-5">
              <p className="text-sm text-gold-soft">{internship.period}</p>
              <h3 className="font-display mt-1.5 text-base font-semibold text-snow md:text-lg">
                {internship.title}
              </h3>
              <p className="mt-1 text-sm text-fog">{internship.organization}</p>
            </div>
          </ScrollReveal>
        </ol>
      </div>
    </SectionShell>
  )
}
