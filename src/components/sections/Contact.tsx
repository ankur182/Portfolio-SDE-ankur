import { CheckCircle2, Instagram, Linkedin, Mail, Phone, Send, Youtube } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { profile } from '../../data/profile'
import { socials } from '../../data/socials'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const socialIcons = {
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
}

interface Errors {
  name?: string
  email?: string
  message?: string
}

const inputBase =
  'w-full rounded-xl border bg-cream/50 px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/35 transition-colors focus:outline-none focus:ring-2 focus:ring-neon/60'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const next: Errors = {}
    if (!name.trim()) next.name = 'Please enter your name.'
    if (!email.trim()) {
      next.email = 'Please enter your email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.'
    }
    return next
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio enquiry from ${name.trim()}`,
    )
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${body}`
    setSent(true)
  }

  function reset() {
    setName('')
    setEmail('')
    setSubject('')
    setMessage('')
    setErrors({})
    setSent(false)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-cream py-24 text-charcoal md:py-32"
    >
      <div className="grid-bg-light absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container-x relative z-10">
        <SectionHeading
          index="06"
          kicker="Contact"
          title="LET'S BUILD SOMETHING MEANINGFUL."
          highlight={['MEANINGFUL.']}
          theme="light"
          description="Whether it's an exciting engineering opportunity, a creative collaboration, a podcast conversation, or simply an interesting idea — I'd love to connect."
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="space-y-5">
            <Reveal>
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-4 rounded-3xl border border-charcoal/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neon"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neon text-charcoal">
                  <Mail size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-xs font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                    Email
                  </span>
                  <span className="mt-1 block break-all font-display text-sm font-bold text-charcoal transition-colors group-hover:text-charcoal/70 md:text-base">
                    {profile.email}
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.08}>
              <a
                href={profile.phoneHref}
                className="group flex items-center gap-4 rounded-3xl border border-charcoal/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neon"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-charcoal text-neon">
                  <Phone size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-xs font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                    Phone
                  </span>
                  <span className="mt-1 block font-display text-sm font-bold text-charcoal transition-colors group-hover:text-charcoal/70 md:text-base">
                    {profile.phone}
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="rounded-3xl border border-charcoal/10 bg-white p-6">
                <span className="block font-display text-xs font-semibold uppercase tracking-[0.25em] text-charcoal/45">
                  Follow
                </span>
                <div className="mt-4 flex flex-wrap gap-3">
                  {socials.map((social) => {
                    const Icon = socialIcons[social.id]
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.name} — ${social.handle}`}
                        className="group inline-flex items-center gap-2.5 rounded-full border border-charcoal/15 px-4 py-2.5 text-sm font-medium text-charcoal/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-neon hover:bg-neon hover:text-charcoal"
                      >
                        <Icon size={15} aria-hidden="true" />
                        {social.handle}
                      </a>
                    )
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-charcoal/10 bg-white p-6 shadow-[0_30px_80px_-50px_rgba(9,13,11,0.5)] md:p-9">
              {sent ? (
                <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-neon text-charcoal">
                    <CheckCircle2 size={30} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-tight text-charcoal">
                    Your email app is opening
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-charcoal/60">
                    Your message has been prepared. If nothing happened, email
                    me directly at{' '}
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-semibold text-charcoal underline decoration-neon decoration-2 underline-offset-4"
                    >
                      {profile.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-7 rounded-full border border-charcoal/20 px-6 py-3 font-display text-sm font-medium text-charcoal transition-all hover:border-neon hover:bg-neon"
                  >
                    Write another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-charcoal">
                    Send a message
                  </h3>
                  <p className="mt-1.5 text-xs text-charcoal/50">
                    Opens your default email app — no data is stored on this
                    site.
                  </p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <Field
                      id="name"
                      label="Your Name"
                      value={name}
                      onChange={setName}
                      error={errors.name}
                      placeholder="John Doe"
                      autoComplete="name"
                    />
                    <Field
                      id="email"
                      label="Email"
                      type="email"
                      value={email}
                      onChange={setEmail}
                      error={errors.email}
                      placeholder="john@example.com"
                      autoComplete="email"
                    />
                  </div>

                  <div className="mt-5">
                    <Field
                      id="subject"
                      label="Subject"
                      value={subject}
                      onChange={setSubject}
                      placeholder="Let's collaborate"
                    />
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="message"
                      className="block font-display text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the opportunity, idea, or conversation…"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`${inputBase} mt-2 resize-none ${
                        errors.message ? 'border-red-400' : 'border-charcoal/10'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-4 font-display text-sm font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-neon hover:text-charcoal"
                  >
                    Send Message
                    <Send
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

interface FieldProps {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  placeholder?: string
  autoComplete?: string
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
  autoComplete,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-display text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${inputBase} mt-2 ${
          error ? 'border-red-400' : 'border-charcoal/10'
        }`}
      />
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-xs font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  )
}
