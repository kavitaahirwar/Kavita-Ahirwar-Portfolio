import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import type { ComponentType, FormEvent } from 'react'
import { contact } from '../data/personal'
import { Button } from '../components/Button'
import { LinkedInIcon } from '../components/LinkedInIcon'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeading, SectionShell } from '../components/SectionHeading'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'someone'}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <SectionShell id="contact" ariaLabelledby="contact-heading">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Great"
          description="I'm open to frontend and full stack opportunities where I can contribute to building scalable, performant and user-focused web applications."
          titleId="contact-heading"
        />
      </ScrollReveal>

      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
        <ScrollReveal>
          <div className="min-w-0 space-y-3">
            <ContactRow
              icon={Mail}
              label="Email"
              value={contact.email}
              href={`mailto:${contact.email}`}
            />
            <ContactRow
              icon={LinkedInIcon}
              label="LinkedIn"
              value="linkedin.com/in/kavita-ahirwar-909aa6210"
              href={contact.linkedIn}
              external
            />
            <ContactRow
              icon={MapPin}
              label="Location"
              value={contact.location}
            />
            <ContactRow icon={Phone} label="Phone" value={contact.phone} />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="min-w-0 rounded-2xl border border-line bg-surface p-4 sm:p-5 md:rounded-3xl md:p-6"
            noValidate
          >
            <p className="text-sm text-fog">
              This form opens your email client with your message ready to send.
              Prefer a direct email? Use the address above on mobile, or on the
              left on desktop.
            </p>

            <div className="mt-4 grid gap-3">
              <label className="block">
                <span className="mb-2 block text-sm text-snow">Name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full rounded-2xl border border-line bg-ink-soft px-4 py-3 text-snow outline-none transition placeholder:text-fog/60 focus:border-gold/50"
                  placeholder="Your name"
                  required
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-snow">Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-2xl border border-line bg-ink-soft px-4 py-3 text-snow outline-none transition placeholder:text-fog/60 focus:border-gold/50"
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-snow">Message</span>
                <textarea
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="w-full resize-y rounded-2xl border border-line bg-ink-soft px-4 py-3 text-snow outline-none transition placeholder:text-fog/60 focus:border-gold/50"
                  placeholder="Tell me about the role or project..."
                  required
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="submit" variant="primary">
                <Send className="h-4 w-4" aria-hidden="true" />
                Send Message
              </Button>
              <Button href={`mailto:${contact.email}`} variant="secondary">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email me
              </Button>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </SectionShell>
  )
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: ComponentType<{ className?: string }>
  label: string
  value: string
  href?: string
  external?: boolean
}) {
  const content = (
    <>
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-ink-soft text-gold sm:h-11 sm:w-11 sm:rounded-2xl">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.65rem] uppercase tracking-[0.14em] text-fog sm:text-xs">
          {label}
        </span>
        <span className="mt-1 block text-sm break-words text-snow">{value}</span>
      </span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-surface px-3 py-3 transition hover:border-gold/35 sm:gap-4 sm:rounded-2xl sm:px-4 sm:py-3.5"
      >
        {content}
      </a>
    )
  }

  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-surface px-3 py-3 sm:gap-4 sm:rounded-2xl sm:px-4 sm:py-3.5">
      {content}
    </div>
  )
}
