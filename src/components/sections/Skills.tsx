import { Database, LayoutTemplate, Server, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { skillCategories } from '../../data/skills'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const icons: Record<string, LucideIcon> = {
  backend: Server,
  frontend: LayoutTemplate,
  database: Database,
  engineering: Wrench,
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-cream py-24 text-charcoal md:py-32"
    >
      <div className="grid-bg-light absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container-x relative z-10">
        <SectionHeading
          index="03"
          kicker="Technical Skills"
          title="TOOLS I USE TO TURN IDEAS INTO REALITY."
          highlight={['IDEAS.', 'REALITY.']}
          theme="light"
          description="A curated set of technologies and engineering practices I work with every day — no artificial proficiency bars, just real tools for real products."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category, i) => {
            const Icon = icons[category.id] ?? Server
            return (
              <Reveal
                key={category.id}
                delay={i * 0.08}
                className="group rounded-3xl border border-charcoal/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-neon hover:shadow-[0_20px_60px_-30px_rgba(9,13,11,0.35)] md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-charcoal text-neon transition-colors duration-300 group-hover:bg-neon group-hover:text-charcoal">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="font-accent text-3xl leading-none text-charcoal/15 transition-colors group-hover:text-neon">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold uppercase tracking-tight text-charcoal">
                  {category.title}
                </h3>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="cursor-default rounded-full border border-charcoal/15 bg-cream px-4 py-2 text-sm font-medium text-charcoal/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-neon hover:bg-neon hover:text-charcoal"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
