import { Reveal } from './Reveal'
import { RevealText } from './RevealText'

interface SectionHeadingProps {
  index: string
  kicker: string
  title: string
  highlight?: string[]
  theme?: 'dark' | 'light'
  description?: string
}

export function SectionHeading({
  index,
  kicker,
  title,
  highlight,
  theme = 'dark',
  description,
}: SectionHeadingProps) {
  const isDark = theme === 'dark'

  return (
    <div className="mb-12 md:mb-16">
      <Reveal className="flex items-center gap-4">
        <span
          className={`font-accent text-2xl leading-none ${
            isDark ? 'text-neon' : 'text-charcoal'
          }`}
        >
          {index}
        </span>
        <span
          className={`h-px w-10 ${isDark ? 'bg-neon' : 'bg-charcoal/30'}`}
          aria-hidden="true"
        />
        <span
          className={`font-display text-xs font-medium uppercase tracking-[0.3em] ${
            isDark ? 'text-mute' : 'text-charcoal/50'
          }`}
        >
          {kicker}
        </span>
      </Reveal>

      <RevealText
        as="h2"
        text={title}
        highlight={highlight}
        delay={0.1}
        className={`heading-xl mt-6 max-w-4xl ${isDark ? 'text-white' : 'text-charcoal'}`}
        highlightClassName={isDark ? 'text-neon' : 'text-charcoal/40'}
      />

      {description && (
        <Reveal
          delay={0.25}
          className={`mt-6 max-w-2xl text-base leading-relaxed md:text-lg ${
            isDark ? 'text-mute' : 'text-charcoal/65'
          }`}
        >
          <p>{description}</p>
        </Reveal>
      )}
    </div>
  )
}
