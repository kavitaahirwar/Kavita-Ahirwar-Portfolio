import { testingStacks } from '../data/architecture'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeading, SectionShell } from '../components/SectionHeading'

export function Testing() {
  return (
    <SectionShell
      id="testing"
      ariaLabelledby="testing-heading"
      className="bg-ink-soft"
    >
      <ScrollReveal>
        <SectionHeading
          eyebrow="Testing"
          title="Testing as part of the development workflow."
          description="Unit testing is integrated into delivery for both React/Next.js and Angular applications—without vanity coverage claims."
        />
      </ScrollReveal>

      <div className="grid gap-6 md:grid-cols-2">
        {testingStacks.map((stack, index) => (
          <ScrollReveal key={stack.title} delay={index * 0.08}>
            <article className="h-full rounded-3xl border border-line bg-surface p-6 md:p-8">
              <h3
                id={index === 0 ? 'testing-heading' : undefined}
                className="font-display text-2xl font-semibold text-snow"
              >
                {stack.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-fog md:text-base">
                {stack.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {stack.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-gold/30 bg-gold-glow px-4 py-2 text-sm text-gold-soft"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </SectionShell>
  )
}
