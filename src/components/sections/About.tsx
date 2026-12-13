import { ArrowRight, GraduationCap, MapPin } from 'lucide-react'
import { Fragment, type ReactNode } from 'react'
import { education, profile } from '../../data/profile'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const stats = [
  { value: '1+', label: 'Year of Experience' },
  { value: '8.38', label: 'B.Tech CGPA · DTU' },
  { value: '3+', label: 'Core Technologies' },
]

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-cream py-24 text-charcoal md:py-32"
    >
      <div className="grid-bg-light absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container-x relative z-10">
        <SectionHeading
          index="01"
          kicker="About Me"
          title="MORE THAN JUST CODE."
          highlight={['CODE.']}
          theme="light"
        />

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal className="space-y-5">
              {profile.aboutParagraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-charcoal/70 md:text-lg"
                >
                  {para}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.2} className="mt-10">
              <blockquote className="border-l-4 border-neon bg-white/70 px-6 py-5">
                <p className="font-display text-xl font-semibold leading-snug text-charcoal md:text-2xl">
                  “{profile.philosophy}”
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={0.3} className="mt-10">
              <div className="rounded-3xl border border-charcoal/10 bg-white p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-neon text-charcoal">
                    <GraduationCap size={20} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-charcoal/50">
                    Education
                  </h3>
                </div>
                <p className="mt-5 font-display text-lg font-bold text-charcoal">
                  {education.degree}
                </p>
                <p className="mt-1 text-sm text-charcoal/60">
                  {education.branch} · {education.university}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-xs font-medium text-charcoal/70">
                    <MapPin size={12} aria-hidden="true" />
                    {education.location}
                  </span>
                  <span className="rounded-full bg-cream px-3 py-1.5 text-xs font-medium text-charcoal/70">
                    {education.duration}
                  </span>
                  <span className="rounded-full bg-neon px-3 py-1.5 text-xs font-semibold text-charcoal">
                    CGPA {education.cgpa}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-charcoal/10 pt-5">
                  {education.nodes.map((label, i) => (
                    <Fragment key={label}>
                      {i > 0 && (
                        <ArrowRight
                          size={16}
                          className="text-charcoal/35"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`rounded-full border px-3.5 py-1.5 font-display text-xs font-semibold uppercase tracking-wider ${
                          i === education.nodes.length - 1
                            ? 'border-neon bg-neon text-charcoal'
                            : 'border-charcoal/15 bg-cream text-charcoal'
                        }`}
                      >
                        {label}
                      </span>
                    </Fragment>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <Reveal delay={0.15} className="relative mx-auto max-w-md lg:max-w-none">
              <div
                className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] border-2 border-neon/70"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] bg-graphite aspect-square">
                <img
                  src="/ankur-portrait.png"
                  alt="Ankur Gautam, Full Stack Software Developer"
                  loading="lazy"
                  width={600}
                  height={572}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="font-display text-lg font-bold text-white">
                    {profile.name}
                  </p>
                  <p className="text-sm text-neon">
                    Full Stack Developer · Content Creator
                  </p>
                </div>
              </div>

              <FloatingBadge className="absolute -right-3 top-8 hidden sm:block">
                Mumbai, India
              </FloatingBadge>
              <FloatingBadge className="absolute -left-4 bottom-24 hidden sm:block">
                B.Tech · DTU
              </FloatingBadge>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={0.1 * i}
              className="rounded-3xl border border-charcoal/10 bg-white px-7 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-neon"
            >
              <p className="font-accent text-5xl leading-none text-charcoal">
                {stat.value}
              </p>
              <p className="mt-3 font-display text-xs font-medium uppercase tracking-[0.2em] text-charcoal/50">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function FloatingBadge({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={`rounded-full border border-charcoal/10 bg-neon px-4 py-2 font-display text-xs font-semibold uppercase tracking-widest text-charcoal shadow-lg ${className}`}
    >
      {children}
    </span>
  )
}
