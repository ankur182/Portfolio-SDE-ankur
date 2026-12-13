import { Instagram, Linkedin, Play, Youtube } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { socials, youtubeVideoIds } from '../../data/socials'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const icons: Record<string, LucideIcon> = {
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
}

const panelCopy: Record<string, { heading: string }> = {
  instagram: { heading: 'Share · Express · Connect' },
  youtube: { heading: 'Podcasts & Conversations' },
  linkedin: { heading: 'Career & Professional Journey' },
}

export function Content() {
  return (
    <section
      id="content"
      className="relative overflow-hidden bg-charcoal py-24 md:py-32"
    >
      <div className="grid-bg absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="container-x relative z-10">
        <SectionHeading
          index="05"
          kicker="Content Creation & Personal Brand"
          title="BEYOND CODE. INTO CONTENT."
          highlight={['CODE.', 'CONTENT.']}
          description="Creating, sharing & connecting — I use content to explore ideas, tell stories, and build a brand that goes beyond engineering."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {socials.map((social, i) => {
            const Icon = icons[social.id]
            return (
              <Reveal
                key={social.id}
                delay={i * 0.1}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-graphite p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-neon/50 md:p-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -top-6 font-accent text-[7rem] leading-none text-white/5 transition-colors duration-500 group-hover:text-neon/10"
                >
                  <Icon size={110} strokeWidth={1} />
                </span>

                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-charcoal text-neon transition-all duration-300 group-hover:rotate-6 group-hover:border-neon">
                  <Icon size={24} aria-hidden="true" />
                </span>

                <p className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.3em] text-neon">
                  {social.name}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {social.handle}
                </h3>
                <p className="mt-1 font-display text-sm uppercase tracking-wide text-mute/70">
                  {panelCopy[social.id]?.heading}
                </p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-mute">
                  {social.description}
                </p>

                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 inline-flex items-center justify-between gap-2 rounded-full px-6 py-3.5 font-display text-sm font-medium transition-all duration-300 ${
                    social.id === 'youtube'
                      ? 'bg-neon text-charcoal hover:bg-white'
                      : 'border border-white/25 text-white hover:border-neon hover:text-neon'
                  }`}
                >
                  {social.cta}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.2} className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <h3 className="inline-flex items-center gap-3 font-display text-lg font-bold uppercase tracking-tight text-white md:text-xl">
              <Play size={18} className="text-neon" aria-hidden="true" />
              Podcast Video Gallery
            </h3>
            <a
              href="https://www.youtube.com/@ankur_today"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xs uppercase tracking-[0.25em] text-mute transition-colors hover:text-neon"
            >
              View all on YouTube →
            </a>
          </div>

          {youtubeVideoIds.length === 0 ? (
            <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 px-6 py-14 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-graphite text-neon">
                <Play size={26} aria-hidden="true" />
              </span>
              <h4 className="mt-5 font-display text-xl font-bold uppercase tracking-tight text-white">
                Fresh episodes on the way
              </h4>
              <p className="mt-2 max-w-md text-sm text-mute">
                New podcast conversations are being created. Until then, catch
                everything on the ankur_today channel.
              </p>
              <a
                href="https://www.youtube.com/@ankur_today"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-neon px-6 py-3 font-display text-sm font-medium text-charcoal transition-colors hover:bg-white"
              >
                <Youtube size={16} aria-hidden="true" />
                Watch on YouTube
              </a>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {youtubeVideoIds.map((id) => (
                <div
                  key={id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-graphite"
                >
                  <iframe
                    className="aspect-video w-full"
                    src={`https://www.youtube-nocookie.com/embed/${id}`}
                    title="YouTube video"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
