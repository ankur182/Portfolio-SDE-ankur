import { motion } from 'framer-motion'
import type { ElementType } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const

interface RevealTextProps {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  stagger?: number
  highlight?: string[]
  highlightClassName?: string
}

function isHighlighted(word: string, highlight?: string[]) {
  if (!highlight) return false
  const normalized = word.toUpperCase().replace(/[^\w]/g, '')
  return highlight.some(
    (h) => h.toUpperCase().replace(/[^\w]/g, '') === normalized,
  )
}

export function RevealText({
  text,
  as: Tag = 'span',
  className = '',
  delay = 0,
  stagger = 0.055,
  highlight,
  highlightClassName = 'text-neon',
}: RevealTextProps) {
  const words = text.split(' ')

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        className="inline"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{
          hidden: {},
          show: {
            transition: { staggerChildren: stagger, delayChildren: delay },
          },
        }}
        aria-hidden="true"
      >
        {words.map((word, i) => {
          const highlighted = isHighlighted(word, highlight)
          return (
            <span
              key={`${word}-${i}`}
              className="inline-block overflow-hidden align-bottom"
            >
              <motion.span
                className={`inline-block will-change-transform ${
                  highlighted ? highlightClassName : ''
                }`}
                variants={{
                  hidden: { y: '115%' },
                  show: {
                    y: '0%',
                    transition: { duration: 0.75, ease: EASE },
                  },
                }}
              >
                {word}
                {i < words.length - 1 ? '\u00A0' : ''}
              </motion.span>
            </span>
          )
        })}
      </motion.span>
    </Tag>
  )
}
