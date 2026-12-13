import { motion, useScroll, useTransform } from 'framer-motion'
import { Building2, MapPin, Target, Trophy } from 'lucide-react'
import { useRef } from 'react'
import { experience } from '../../data/experience'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-charcoal py-24 md:py-32"
    >
      <div className="grid-bg absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="container-x relative z-10">
        <SectionHeading
          index="02"
          kicker="Professional Experience"
          title="FROM LEARNING TO BUILDING AT SCALE."
          highlight={['SCALE.']}
          description="My journey from intern to full-stack ownership at BNP Paribas — growing from learning the ropes to shipping enterprise features."
        />

        <div ref={containerRef} className="relative pl-8 md:pl-14">
          <div
            className="absolute left-1 top-2 h-[calc(100%-1rem)] w-px bg-white/10 md:left-3"
            aria-hidden="true"
          />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-1 top-2 w-px bg-neon md:left-3"
            aria-hidden="true"
          />

          {experience.map((entry) => (
            <div key={entry.company} className="relative">
              <span
                className="absolute -left-8 top-2 h-2.5 w-2.5 rounded-full bg-neon ring-4 ring-neon/20 md:-left-14 md:h-3.5 md:w-3.5"
                aria-hidden="true"
              />

              <Reveal className="rounded-3xl border border-white/10 bg-graphite/80 p-6 transition-colors duration-500 hover:border-neon/40 md:p-9">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neon text-charcoal">
                      <Building2 size={22} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
                        {entry.company}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-mute">
                        <MapPin size={13} aria-hidden="true" />
                        {entry.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 space-y-5 border-l border-white/10 pl-5 md:pl-7">
                  {entry.roles.map((role) => (
                    <div key={role.title}>
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="font-display text-lg font-semibold text-white md:text-xl">
                          {role.title}
                        </h4>
                        {role.current && (
                          <span className="rounded-full bg-neon px-3 py-1 font-display text-[10px] font-bold uppercase tracking-widest text-charcoal">
                            Current
                          </span>
                        )}
                        <span className="font-display text-xs uppercase tracking-[0.2em] text-mute">
                          {role.duration}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-mute md:text-base">
                        {role.summary}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-2">
                  <div>
                    <h5 className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-neon">
                      <Target size={14} aria-hidden="true" />
                      Responsibilities
                    </h5>
                    <ul className="mt-4 space-y-3">
                      {entry.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-mute"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neon"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-neon">
                      <Trophy size={14} aria-hidden="true" />
                      Key Achievements
                    </h5>
                    <ul className="mt-4 space-y-3">
                      {entry.achievements.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-mute"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neon"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6">
                  {entry.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 px-3.5 py-1.5 font-display text-xs tracking-wide text-mute transition-all duration-300 hover:border-neon hover:text-neon"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
