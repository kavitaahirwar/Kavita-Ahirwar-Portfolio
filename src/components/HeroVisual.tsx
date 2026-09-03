import { motion, useReducedMotion } from 'framer-motion'

const nodes = [
  { label: 'React', x: 18, y: 22 },
  { label: 'Next.js', x: 68, y: 18 },
  { label: 'Angular', x: 72, y: 62 },
  { label: 'TypeScript', x: 22, y: 68 },
  { label: 'SSR', x: 46, y: 42 },
]

export function HeroVisual() {
  const reduceMotion = useReducedMotion()

  return (
    <div
      className="relative mx-auto aspect-square w-full overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(232,165,75,0.18),transparent_62%)]" />
      <div className="absolute inset-[8%] rounded-[1.5rem] border border-line bg-surface/60 shadow-glow backdrop-blur-sm md:rounded-[2rem]" />
      <div className="absolute inset-[14%] overflow-hidden rounded-[1.25rem] border border-line-strong bg-ink-soft md:rounded-[1.6rem]">
        <div className="grid-noise absolute inset-0 opacity-60" />
        <div className="absolute inset-x-0 top-0 flex items-center gap-2 border-b border-line px-3 py-2.5 sm:px-4 sm:py-3">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57] sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e] sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-[#28c840] sm:h-2.5 sm:w-2.5" />
          <span className="ml-2 truncate text-[0.65rem] text-fog sm:ml-3 sm:text-xs">
            frontend.architecture.ts
          </span>
        </div>

        <pre className="relative z-10 px-3 pt-12 text-[0.62rem] leading-5 text-fog sm:px-5 sm:pt-14 sm:text-[0.72rem] sm:leading-6 md:text-sm">
          <code>
            <span className="text-gold-soft">const</span> stack = {'{'}
            {'\n'}
            {'  '}frameworks: [
            <span className="text-snow">"React"</span>,{' '}
            <span className="text-snow">"Next.js"</span>,{' '}
            <span className="text-snow">"Angular"</span>],
            {'\n'}
            {'  '}language: <span className="text-snow">"TypeScript"</span>,
            {'\n'}
            {'  '}focus: <span className="text-snow">"scalable UI"</span>,
            {'\n'}
            {'  '}approach: <span className="text-snow">"performance-first"</span>
            {'\n'}
            {'}'};
          </code>
        </pre>

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          fill="none"
        >
          <motion.circle
            cx="50"
            cy="50"
            r="28"
            stroke="rgba(232,165,75,0.25)"
            strokeWidth="0.4"
            strokeDasharray="2 3"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 28, repeat: Infinity, ease: 'linear' }
            }
            style={{ originX: '50px', originY: '50px' }}
          />
          {nodes.map((node, index) => (
            <motion.g
              key={node.label}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.08, duration: 0.4 }}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r="5.5"
                fill="rgba(17,17,17,0.9)"
                stroke="rgba(232,165,75,0.55)"
                strokeWidth="0.5"
              />
              <text
                x={node.x}
                y={node.y + 0.8}
                textAnchor="middle"
                className="fill-snow"
                style={{ fontSize: '2.4px', fontWeight: 600 }}
              >
                {node.label}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>
    </div>
  )
}
