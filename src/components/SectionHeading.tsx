import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  titleId?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  titleId,
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-6 md:mb-8 ${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      <p className={`eyebrow ${align === 'center' ? 'justify-center' : ''}`}>
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="font-display mt-2.5 text-[1.65rem] leading-tight tracking-tight text-snow sm:text-3xl md:text-[2.1rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-2.5 text-sm leading-relaxed text-fog md:text-base">
          {description}
        </p>
      ) : null}
    </div>
  )
}

interface SectionShellProps {
  id: string
  children: ReactNode
  className?: string
  ariaLabelledby?: string
}

export function SectionShell({
  id,
  children,
  className = '',
  ariaLabelledby,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`section-pad relative overflow-x-clip ${className}`}
    >
      <div className="container-shell">{children}</div>
    </section>
  )
}
