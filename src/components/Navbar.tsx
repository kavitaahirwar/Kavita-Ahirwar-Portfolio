import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks, personal } from '../data/personal'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrolled } from '../hooks/useScrolled'
import { Button } from './Button'

const sectionIds = navLinks.map((link) => link.href.replace('#', ''))

export function Navbar() {
  const scrolled = useScrolled()
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line bg-ink/85 py-2.5 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent py-3.5'
      }`}
    >
      <nav
        className="container-shell flex items-center justify-between gap-4"
        aria-label="Primary"
      >
        <a
          href="#home"
          className="font-display text-lg font-semibold tracking-tight text-snow md:text-xl"
        >
          {personal.name}
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '')
            const isActive = active === id
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  isActive
                    ? 'text-gold'
                    : 'text-fog hover:text-snow'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </div>

        <div className="hidden lg:block">
          <Button
            href={personal.resumePath}
            download
            variant="secondary"
            className="!px-4 !py-2"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-snow lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full border-b border-line bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-shell flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-3 py-3 text-base text-snow hover:bg-surface"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button
                href={personal.resumePath}
                download
                variant="primary"
                className="mt-3"
                onClick={() => setOpen(false)}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
