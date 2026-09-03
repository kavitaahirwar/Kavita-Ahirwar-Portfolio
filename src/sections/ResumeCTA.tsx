import { Download, FileText } from 'lucide-react'
import { personal } from '../data/personal'
import { Button } from '../components/Button'
import { ScrollReveal } from '../components/ScrollReveal'

export function ResumeCTA() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="section-pad relative overflow-hidden bg-ink-soft"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,165,75,0.12),transparent_55%)]" />
      <div className="container-shell relative">
        <ScrollReveal>
          <div className="rounded-[1.5rem] border border-gold/25 bg-surface px-5 py-8 text-center md:rounded-[2rem] md:px-10 md:py-10">
            <p className="eyebrow justify-center">Resume</p>
            <h2
              id="resume-heading"
              className="font-display mt-3 text-2xl font-semibold tracking-tight text-snow md:text-3xl"
            >
              Want to know more about my experience?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-fog md:text-base">
              Review the full resume for education, internship details, and a
              complete view of my frontend work.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button
                href={personal.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View Resume
              </Button>
              <Button href={personal.resumePath} download variant="secondary">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
