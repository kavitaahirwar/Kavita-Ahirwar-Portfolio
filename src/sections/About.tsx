import { personal } from '../data/personal'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeading, SectionShell } from '../components/SectionHeading'

export function About() {
  return (
    <SectionShell id="about" ariaLabelledby="about-heading" className="bg-ink-soft">
      <ScrollReveal>
        <SectionHeading
          eyebrow="About"
          title="Building polished, production-ready frontend experiences."
          titleId="about-heading"
        />
      </ScrollReveal>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <ScrollReveal delay={0.05}>
          <div className="space-y-3 text-sm leading-relaxed text-fog md:space-y-4 md:text-base">
            {personal.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <ul className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {personal.stats.map((stat) => (
              <li
                key={stat.label}
                className="rounded-xl border border-line bg-surface px-3.5 py-3 sm:rounded-2xl sm:px-4 sm:py-3.5"
              >
                <p className="font-display text-base font-semibold text-snow sm:text-lg">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-fog sm:text-sm">{stat.value}</p>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </SectionShell>
  )
}
