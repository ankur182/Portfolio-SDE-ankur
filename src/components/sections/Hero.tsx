import { motion } from 'framer-motion'
import { ArrowDown, Instagram, Linkedin, Youtube } from 'lucide-react'
import { profile } from '../../data/profile'
import { socials } from '../../data/socials'
import { Button } from '../ui/Button'

const icons = {
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
}

const orbitTags = [
  { label: 'Java', angle: -90 },
  { label: 'Spring Boot', angle: -30 },
  { label: 'Angular', angle: 30 },
  { label: 'Oracle DB', angle: 90 },
  { label: 'Content Creator', angle: 150 },
  { label: 'YouTuber', angle: 210 },
]

const ORBIT_RADIUS = 'clamp(108px, 12vw, 158px)'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-charcoal pb-24 pt-28 md:pt-32"
    >
      <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-neon/10 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -left-24 h-[380px] w-[380px] rounded-full bg-white/5 blur-[110px]"
        aria-hidden="true"
      />

      <motion.div
        aria-hidden="true"
        className="absolute right-[8%] top-[18%] hidden h-24 w-24 rotate-12 rounded-2xl border border-neon/40 lg:block"
        animate={{ y: [0, -18, 0], rotate: [12, 24, 12] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[22%] left-[6%] hidden h-16 w-16 rounded-full border border-white/20 lg:block"
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[14%] right-[22%] hidden font-accent text-6xl text-neon/30 lg:block"
        animate={{ y: [0, -12, 0], rotate: [-8, 8, -8] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        ✦
      </motion.div>

      <div className="container-x relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
          </span>
          <span className="font-display text-[11px] uppercase tracking-[0.25em] text-mute">
            {profile.location} · Full Stack Developer
          </span>
        </motion.div>

        <h1 className="max-w-5xl font-display text-[clamp(2.5rem,6vw,5.5rem)] font-bold uppercase leading-[0.97] tracking-tight text-white">
          {profile.heroLines.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.85,
                  delay: 0.15 + i * 0.13,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-hidden="true"
              >
                {line.parts.map((part, j) => (
                  <span
                    key={j}
                    className={part.highlight ? 'text-neon' : undefined}
                  >
                    {part.text}
                  </span>
                ))}
              </motion.span>
            </span>
          ))}
          <span className="sr-only">
            Building digital experiences. Engineering ideas. Creating impact.
          </span>
        </h1>

        <div className="mt-9 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="max-w-xl text-base leading-relaxed text-mute md:text-lg"
            >
              {profile.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button href="#projects">Explore My Work</Button>
              <Button href="#contact" variant="outline">
                Let&apos;s Connect
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.05 }}
              className="mt-10 flex items-center gap-5"
            >
              <span className="h-px w-12 bg-white/20" aria-hidden="true" />
              {socials.map((social) => {
                const Icon = icons[social.id]
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} — ${social.handle}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-mute transition-all duration-300 hover:-translate-y-1 hover:border-neon hover:text-neon"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                )
              })}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-square w-full max-w-sm lg:mx-0 lg:justify-self-end lg:max-w-md"
          >
            <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 bg-graphite/70 grid-bg" />
            <div
              className="absolute inset-6 rounded-full border border-dashed border-white/15 animate-spin-slow"
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-accent text-[clamp(5.5rem,12vw,10rem)] leading-none text-neon drop-shadow-[0_0_40px_rgba(198,255,53,0.25)]">
                AG
              </span>
            </div>

            <div
              className="absolute inset-0 animate-orbit"
              aria-hidden="true"
            >
              {orbitTags.map((tag) => (
                <div
                  key={tag.label}
                  className="absolute left-1/2 top-1/2 h-0 w-0"
                  style={{
                    transform: `rotate(${tag.angle}deg) translateX(${ORBIT_RADIUS})`,
                  }}
                >
                  <div
                    className="absolute left-0 top-0 h-0 w-0"
                    style={{ transform: `rotate(${-tag.angle}deg)` }}
                  >
                    <span
                      className="absolute left-0 top-0 animate-counter-orbit whitespace-nowrap rounded-full border border-white/15 bg-charcoal/90 px-3.5 py-1.5 font-display text-[10px] uppercase tracking-widest text-mute backdrop-blur"
                      style={{ transform: 'translate(-50%, -50%)' }}
                    >
                      {tag.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="group absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
          aria-label="Scroll to about section"
        >
          <span className="font-display text-[10px] uppercase tracking-[0.35em] text-mute transition-colors group-hover:text-neon">
            Scroll
          </span>
          <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
            <motion.span
              className="h-2 w-1 rounded-full bg-neon"
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
          <ArrowDown
            size={12}
            className="text-mute transition-colors group-hover:text-neon"
            aria-hidden="true"
          />
        </motion.a>
      </div>
    </section>
  )
}
