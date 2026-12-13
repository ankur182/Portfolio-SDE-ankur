import { Building2, Lock, Plus } from 'lucide-react'
import { projects } from '../../data/projects'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-ink py-24 md:py-32"
    >
      <div className="grid-bg absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="container-x relative z-10">
        <SectionHeading
          index="04"
          kicker="Featured Projects"
          title="WORK THAT SPEAKS THROUGH CODE."
          highlight={['CODE.']}
          description="Enterprise work I've shipped in production — plus room for everything that comes next."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <Reveal
              key={project.id}
              className={`group overflow-hidden rounded-3xl border border-white/10 bg-graphite transition-all duration-500 hover:-translate-y-1.5 hover:border-neon/50 ${
                project.featured ? 'lg:col-span-2' : ''
              }`}
            >
              <div
                className={`grid gap-0 ${project.featured ? 'lg:grid-cols-[1.1fr_0.9fr]' : ''}`}
              >
                <div className="p-7 md:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-neon px-3.5 py-1.5 font-display text-[10px] font-bold uppercase tracking-widest text-charcoal">
                      <Building2 size={12} aria-hidden="true" />
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="rounded-full border border-white/15 px-3.5 py-1.5 font-display text-[10px] uppercase tracking-widest text-mute">
                        Primary Project
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-bold uppercase tracking-tight text-white md:text-4xl">
                    {project.name}
                  </h3>

                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-mute md:text-base">
                    {project.description}
                  </p>

                  <div className="mt-7">
                    <h4 className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-neon">
                      My Contribution
                    </h4>
                    <ul className="mt-4 space-y-2.5">
                      {project.contribution.map((item) => (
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

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/15 px-3.5 py-1.5 font-display text-xs tracking-wide text-mute transition-all duration-300 hover:border-neon hover:text-neon"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-7 inline-flex items-center gap-2 text-xs text-white/35">
                    <Lock size={13} aria-hidden="true" />
                    Proprietary enterprise application — internal details kept
                    confidential.
                  </p>
                </div>

                {project.featured && (
                  <div
                    className="relative hidden min-h-[320px] border-l border-white/10 bg-charcoal grid-bg p-8 lg:block"
                    aria-hidden="true"
                  >
                    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-graphite/80 p-5 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                        <span className="h-2.5 w-2.5 rounded-full bg-neon" />
                        <span className="ml-3 font-mono text-[10px] text-white/30">
                          mycreditapp
                        </span>
                      </div>
                      <div className="mt-4 grid flex-1 grid-cols-[64px_1fr] gap-4">
                        <div className="space-y-2.5">
                          {[0, 1, 2, 3].map((n) => (
                            <div
                              key={n}
                              className={`h-6 rounded-md ${n === 0 ? 'bg-neon/70' : 'bg-white/10'}`}
                            />
                          ))}
                        </div>
                        <div className="space-y-3">
                          <div className="h-8 w-2/3 rounded-lg bg-white/10" />
                          <div className="grid grid-cols-3 gap-3">
                            <div className="h-16 rounded-lg border border-white/10 bg-white/5" />
                            <div className="h-16 rounded-lg border border-white/10 bg-white/5" />
                            <div className="h-16 rounded-lg border border-neon/30 bg-neon/10" />
                          </div>
                          <div className="h-4 w-full rounded bg-white/10" />
                          <div className="h-4 w-5/6 rounded bg-white/10" />
                          <div className="h-4 w-4/6 rounded bg-white/10" />
                          <div className="mt-4 h-9 w-32 rounded-full bg-neon/80" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          ))}

          <Reveal
            delay={0.15}
            className="flex min-h-[240px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 p-8 text-center transition-colors duration-300 hover:border-neon/50"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 text-neon transition-transform duration-300 hover:rotate-90">
              <Plus size={24} aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-tight text-white">
              More projects soon
            </h3>
            <p className="mt-2 max-w-xs text-sm text-mute">
              New work is always in progress — this space will grow as I ship
              more.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
