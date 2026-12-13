import { Instagram, Linkedin, Youtube } from 'lucide-react'
import { navLinks } from '../../data/nav'
import { profile } from '../../data/profile'
import { socials } from '../../data/socials'

const icons = {
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div className="container-x relative z-10 pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              ANKUR <span className="text-neon">GAUTAM</span>
              <span className="text-neon">.</span>
            </a>
            <p className="mt-3 text-sm text-mute">
              Full Stack Software Developer | Java Backend Developer | Content
              Creator
            </p>
            <p className="mt-6 max-w-xs font-display text-sm font-medium uppercase tracking-[0.18em] text-neon">
              {profile.footerTagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-display text-xs font-medium uppercase tracking-[0.3em] text-white/40">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-mute transition-colors hover:text-neon"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-xs font-medium uppercase tracking-[0.3em] text-white/40">
              Connect
            </h3>
            <ul className="mt-5 space-y-3">
              {socials.map((social) => {
                const Icon = icons[social.id]
                return (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 text-sm text-mute transition-colors hover:text-neon"
                    >
                      <Icon
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:scale-110"
                      />
                      <span>{social.handle}</span>
                    </a>
                  </li>
                )
              })}
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm text-mute transition-colors hover:text-neon"
                >
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none mt-14 select-none overflow-hidden"
        >
          <p className="whitespace-nowrap text-center font-accent text-[clamp(3.5rem,13vw,11rem)] leading-none text-outline opacity-70">
            ANKUR GAUTAM
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 sm:flex-row">
          <p className="text-xs text-white/40">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-display text-[10px] uppercase tracking-[0.25em] text-white/40">
            {profile.creativeDirection}
          </p>
        </div>
      </div>
    </footer>
  )
}
