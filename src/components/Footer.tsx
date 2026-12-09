import { Mail } from 'lucide-react'
import { contact, personal } from '../data/personal'
import { LinkedInIcon } from './LinkedInIcon'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-ink-soft">
      <div className="container-shell flex flex-col gap-4 py-7 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-snow">
            {personal.name}
          </p>
          <p className="mt-1 text-sm text-fog">
            Full Stack & Frontend Developer · React.js · Next.js · Angular
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={contact.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-fog transition hover:text-gold"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 text-sm text-fog transition hover:text-gold"
            aria-label={`Email ${contact.email}`}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email
          </a>
        </div>

        <p className="text-sm text-fog">
          © {year} {personal.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
