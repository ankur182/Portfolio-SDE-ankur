import { motion } from 'framer-motion'
import { Asterisk } from 'lucide-react'

const lines = [
  { text: 'THINK BIG.', align: 'left' },
  { text: 'BUILD SMART.', align: 'right' },
  { text: 'STAY CURIOUS.', align: 'left' },
  { text: 'KEEP CREATING.', align: 'right' },
] as const

const EASE = [0.22, 1, 0.36, 1] as const

export function Philosophy() {
  return (
    <section
      className="relative overflow-hidden bg-neon py-24 text-charcoal md:py-32"
      aria-label="Personal philosophy"
    >
      <div className="grid-bg-light absolute inset-0 opacity-50" aria-hidden="true" />

      <motion.div
        aria-hidden="true"
        className="absolute right-[8%] top-[12%] text-charcoal/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      >
        <Asterisk size={64} strokeWidth={1.2} />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[14%] left-[7%] font-accent text-7xl text-charcoal/20"
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        ✦
      </motion.div>

      <div className="container-x relative z-10">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-charcoal/60">
          Personal Philosophy
        </p>

        <div className="mt-10 space-y-2 md:space-y-4">
          {lines.map((line, i) => (
            <motion.div
              key={line.text}
              className={`overflow-hidden ${
                line.align === 'right' ? 'text-right' : 'text-left'
              }`}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-80px' }}
              variants={{
                hidden: {},
                show: { transition: { delayChildren: i * 0.12 } },
              }}
            >
              <motion.p
                variants={{
                  hidden: { y: '110%' },
                  show: { y: '0%', transition: { duration: 0.8, ease: EASE } },
                }}
                className={`font-display font-bold uppercase leading-[0.95] tracking-tight ${
                  line.align === 'right' ? 'md:pr-16' : 'md:pl-16'
                } text-[clamp(2.4rem,9vw,7.5rem)]`}
              >
                {line.text}
              </motion.p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 max-w-xl font-display text-sm font-medium uppercase tracking-[0.2em] text-charcoal/70 md:ml-auto md:text-right"
        >
          Technology builds the product. Creativity builds the experience.
        </motion.p>
      </div>
    </section>
  )
}
