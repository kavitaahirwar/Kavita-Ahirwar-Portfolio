import { aiDescription, aiTools } from '../data/architecture'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeading, SectionShell } from '../components/SectionHeading'

export function AISection() {
  return (
    <SectionShell id="ai" ariaLabelledby="ai-heading">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <ScrollReveal>
          <SectionHeading
            eyebrow="AI-Assisted Development"
            title="Modern tooling, careful engineering judgment."
          />
          <p
            id="ai-heading"
            className="max-w-2xl text-base leading-relaxed text-fog md:text-lg"
          >
            {aiDescription}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="rounded-3xl border border-line bg-surface p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-soft">
              Tools I actively use
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {aiTools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-2xl border border-line bg-ink-soft px-4 py-3 text-sm text-snow"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </SectionShell>
  )
}
