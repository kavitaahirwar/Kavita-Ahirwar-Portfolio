import {
  Activity,
  Blocks,
  Gauge,
  Image,
  Layers,
  Package,
  Smartphone,
  Split,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { performanceItems } from '../data/architecture'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeading, SectionShell } from '../components/SectionHeading'

const iconMap: Record<string, LucideIcon> = {
  layers: Layers,
  split: Split,
  package: Package,
  gauge: Gauge,
  activity: Activity,
  image: Image,
  smartphone: Smartphone,
  blocks: Blocks,
}

export function Performance() {
  return (
    <SectionShell id="performance" ariaLabelledby="performance-heading">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Performance"
          title="Performance & Engineering"
          description="Engineering practices that keep applications fast, maintainable, and production-ready."
          titleId="performance-heading"
        />
      </ScrollReveal>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {performanceItems.map((item, index) => {
          const Icon = iconMap[item.icon] ?? Layers
          return (
            <ScrollReveal key={item.title} delay={index * 0.04}>
              <article className="group h-full rounded-2xl border border-line bg-surface p-4 transition duration-300 hover:-translate-y-0.5 hover:border-gold/35 hover:shadow-glow sm:p-5 md:rounded-3xl">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-ink-soft text-gold transition group-hover:border-gold/40">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-base font-semibold text-snow md:text-lg">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fog">
                  {item.description}
                </p>
              </article>
            </ScrollReveal>
          )
        })}
      </div>
    </SectionShell>
  )
}
