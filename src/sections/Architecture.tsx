import {
  architectureLayers,
  architecturePrinciples,
} from '../data/architecture'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeading, SectionShell } from '../components/SectionHeading'

export function Architecture() {
  return (
    <SectionShell
      id="architecture"
      ariaLabelledby="architecture-heading"
      className="bg-ink-soft"
    >
      <ScrollReveal>
        <SectionHeading
          eyebrow="Architecture"
          title="How I Build Frontend Applications"
          description="A clear layered approach from UI components down to backend integration, with Micro-Frontend patterns when products need them."
          titleId="architecture-heading"
        />
      </ScrollReveal>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <ScrollReveal>
          <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5 md:rounded-3xl md:p-6">
            <h3 className="font-display text-lg font-semibold text-snow md:text-xl">
              Application Layers
            </h3>
            <ol className="mt-5 space-y-0">
              {architectureLayers.map((layer, index) => (
                <li key={layer.title} className="relative">
                  <div className="flex items-start gap-3 rounded-xl border border-line bg-ink-soft/70 px-3 py-3 sm:gap-4 sm:rounded-2xl sm:px-4">
                    <span className="font-display text-sm font-semibold text-gold">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium text-snow">{layer.title}</p>
                      <p className="mt-1 text-sm text-fog">{layer.description}</p>
                    </div>
                  </div>
                  {index < architectureLayers.length - 1 ? (
                    <div
                      className="flex justify-center py-1.5 text-gold/70"
                      aria-hidden="true"
                    >
                      ↓
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5 md:rounded-3xl md:p-6">
            <h3 className="font-display text-lg font-semibold text-snow md:text-xl">
              Micro-Frontend Architecture
            </h3>
            <p className="mt-2 text-sm text-fog">
              Module Federation pattern used to compose independently delivered
              frontend applications.
            </p>

            <div className="mt-5 space-y-3">
              <div className="rounded-xl border border-gold/35 bg-gold-glow px-3 py-3 text-center sm:rounded-2xl sm:px-4 sm:py-4">
                <p className="font-medium text-gold-soft">Shell Application</p>
              </div>
              <div className="flex justify-center text-gold/70" aria-hidden="true">
                |
              </div>
              <div className="grid gap-2 sm:grid-cols-3 sm:gap-3">
                {['React App', 'Angular App', 'Shared UI'].map((label) => (
                  <div
                    key={label}
                    className="rounded-xl border border-line bg-ink-soft px-3 py-3 text-center text-sm text-snow sm:rounded-2xl"
                  >
                    {label}
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-8 text-gold/70" aria-hidden="true">
                <span>|</span>
                <span>|</span>
                <span>|</span>
              </div>
              <div className="rounded-xl border border-line-strong bg-ink px-3 py-3 text-center sm:rounded-2xl sm:px-4 sm:py-4">
                <p className="text-sm font-medium tracking-wide text-snow">
                  Module Federation
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {architecturePrinciples.map((item, index) => (
          <ScrollReveal key={item.title} delay={index * 0.03}>
            <article className="h-full rounded-xl border border-line bg-surface p-4 sm:rounded-2xl">
              <h4 className="font-medium text-snow">{item.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-fog">
                {item.description}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </SectionShell>
  )
}
