import { motion, useReducedMotion } from 'framer-motion'
import { Download, Mail } from 'lucide-react'
import { contact, personal } from '../data/personal'
import { Button } from '../components/Button'
import { HeroVisual } from '../components/HeroVisual'
import { LinkedInIcon } from '../components/LinkedInIcon'

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip pt-24 pb-10 md:pt-28 md:pb-14 lg:min-h-[min(100svh,820px)] lg:pb-16"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(232,165,75,0.14),transparent_42%),radial-gradient(ellipse_at_bottom_right,rgba(196,137,58,0.1),transparent_40%),linear-gradient(180deg,#050505_0%,#0a0a0a_100%)]" />
        <div className="grid-noise absolute inset-0 opacity-40" />
      </div>

      <div className="container-shell relative grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">
        <div className="min-w-0">
          <motion.p
            className="eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            Available for frontend and full stack opportunities
          </motion.p>

          <motion.h1
            id="hero-heading"
            className="font-display mt-3 text-[clamp(2.15rem,7vw,4.25rem)] leading-[0.98] font-semibold tracking-tight text-snow"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.04 }}
          >
            {personal.name}
          </motion.h1>

          <motion.p
            className="mt-3 text-sm font-medium text-gold-soft sm:text-base md:text-lg"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            {personal.subtitle}
          </motion.p>

          <motion.p
            className="mt-3 max-w-xl text-sm leading-relaxed text-fog md:text-base"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
          >
            {personal.heroDescription}
          </motion.p>

          <motion.div
            className="mt-5 flex flex-wrap gap-2"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.18 }}
          >
            {personal.highlightTech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-gold/30 bg-gold-glow px-3 py-1 text-xs text-gold-soft sm:text-sm"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          <motion.div
            className="mt-6 flex flex-wrap gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22 }}
          >
            <Button href="#projects" variant="primary">
              View My Work
            </Button>
            <Button href={personal.resumePath} download variant="secondary">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </Button>
          </motion.div>

          <motion.div
            className="mt-5 flex flex-wrap items-center gap-4"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.28 }}
          >
            <a
              href={contact.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-fog transition hover:text-gold"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 text-sm text-fog transition hover:text-gold"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mx-auto w-full max-w-[320px] min-w-0 sm:max-w-[380px] md:max-w-none md:justify-self-end"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  )
}
