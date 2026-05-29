'use client'

import { useState, useId, useRef, useEffect } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

const IMAGE_A =
  'https://images.unsplash.com/photo-1709525617656-5498eefc7d03?auto=format&fit=crop&w=1920&q=80'
const IMAGE_B =
  'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=1920&q=80'

function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return ''
  // Normalise: strip leading 7 or 8 (country codes)
  const local = (digits[0] === '7' || digits[0] === '8')
    ? digits.slice(1, 11)
    : digits.slice(0, 10)
  const n = local.length
  if (n === 0) return ''
  if (n <= 3) return `+7 (${local}`
  if (n <= 6) return `+7 (${local.slice(0, 3)}) ${local.slice(3)}`
  if (n <= 8) return `+7 (${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6)}`
  return `+7 (${local.slice(0, 3)}) ${local.slice(3, 6)}-${local.slice(6, 8)}-${local.slice(8)}`
}

const errorStyle = {
  fontFamily: 'var(--font-body)',
  fontSize: '0.75rem',
  color: 'oklch(80% 0.12 30)',
  marginTop: '0.25rem',
} as const

const layerBase: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  backgroundSize: 'cover',
  backgroundPosition: '50% 42%',
  willChange: 'opacity, transform',
}

export default function Hero() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [dateError, setDateError] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const nameId = useId()
  const phoneId = useId()
  const dateId = useId()
  const formId = useId()

  const sectionRef = useRef<HTMLElement>(null)
  const imgARef = useRef<HTMLDivElement>(null)
  const imgBRef = useRef<HTMLDivElement>(null)

  // Scroll-driven crossfade: image A fades to image B while the hero is pinned.
  useEffect(() => {
    const section = sectionRef.current
    const a = imgARef.current
    const b = imgBRef.current
    if (!section || !a || !b) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      a.style.opacity = '1'
      b.style.opacity = '0'
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const rect = section.getBoundingClientRect()
      const total = section.offsetHeight - window.innerHeight
      const scrolled = Math.min(Math.max(-rect.top, 0), total)
      const p = total > 0 ? scrolled / total : 0
      const swap = Math.min(p / 0.7, 1)
      // easeInOutQuad
      const e = swap < 0.5 ? 2 * swap * swap : 1 - (-2 * swap + 2) ** 2 / 2
      a.style.opacity = String(1 - e)
      b.style.opacity = String(e)
      a.style.transform = `scale(${(1 + 0.06 * p).toFixed(4)})`
      b.style.transform = `scale(${(1.06 - 0.06 * p).toFixed(4)})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    let hasError = false

    const digits = phone.replace(/\D/g, '')
    if (digits.length < 11) {
      setPhoneError('Enter a valid phone number')
      hasError = true
    } else {
      setPhoneError('')
    }

    if (!date) {
      setDateError('Please select a date')
      hasError = true
    } else if (date.split('-')[0].length > 4) {
      setDateError('Invalid year')
      hasError = true
    } else {
      const today = new Date().toISOString().split('T')[0]
      if (date < today) {
        setDateError('Date cannot be in the past')
        hasError = true
      } else {
        setDateError('')
      }
    }

    if (hasError) return
    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, source: 'guest-visit' }),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Greenwich Golf Club"
      style={{
        position: 'relative',
        height: '180vh',
        backgroundColor: 'var(--color-coal)',
      }}
    >
      {/* Pinned viewport */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100dvh',
          minHeight: '640px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        {/* Crossfading background layers */}
        <div
          ref={imgARef}
          aria-hidden="true"
          role="img"
          aria-label="Aerial view of Greenwich Golf Club at golden hour, fairway with lake beside the 9th hole"
          style={{ ...layerBase, backgroundImage: `url('${IMAGE_A}')`, opacity: 1 }}
        />
        <div
          ref={imgBRef}
          aria-hidden="true"
          style={{ ...layerBase, backgroundImage: `url('${IMAGE_B}')`, opacity: 0, transform: 'scale(1.06)' }}
        />

        {/* Gradient overlay: heaviest at the bottom where text lives */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, oklch(8% 0.006 170 / 0.95) 0%, oklch(8% 0.006 170 / 0.42) 52%, oklch(8% 0.006 170 / 0.55) 100%)',
          }}
        />

        {/* Nav */}
        <header
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 'clamp(1.25rem, 3vw, 2rem) clamp(1.25rem, 5vw, 4rem)',
            backdropFilter: 'blur(8px)',
            background: 'oklch(8% 0.006 170 / 0.35)',
            borderBottom: '1px solid oklch(95% 0.006 130 / 0.12)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              fontWeight: 400,
              letterSpacing: '0.06em',
              color: 'var(--color-cream)',
            }}
          >
            GREENWICH
          </span>
          <nav aria-label="Primary navigation">
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
              {[
                { label: 'Membership', href: '#membership' },
                { label: 'Events', href: '#events' },
                { label: 'Contact', href: '#contacts' },
              ].map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.7rem',
                    fontWeight: 400,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'oklch(95% 0.006 130 / 0.6)',
                    textDecoration: 'none',
                    transition: `color var(--duration-fast) var(--ease-out-quart)`,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-cream)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'oklch(95% 0.006 130 / 0.6)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        </header>

        {/* Main content: anchored bottom-left */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            maxWidth: '1320px',
            margin: '0 auto',
            padding: '0 clamp(1.25rem, 5vw, 4rem) clamp(2.5rem, 5vw, 4.5rem)',
          }}
        >
          {/* Eyebrow + accent line */}
          <p
            className="hero-item"
            style={{
              animationDelay: '60ms',
              fontFamily: 'var(--font-body)',
              fontSize: '0.62rem',
              fontWeight: 500,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'oklch(95% 0.006 130 / 0.7)',
            }}
          >
            Greenwich Private Golf Club
          </p>
          <span
            className="hero-item"
            aria-hidden="true"
            style={{
              animationDelay: '120ms',
              display: 'block',
              width: '54px',
              height: '3px',
              background: 'var(--color-accent)',
              boxShadow: '0 0 18px oklch(66% 0.158 156 / 0.65)',
              margin: '1.1rem 0 1.4rem',
            }}
          />

          {/* Headline */}
          <h1
            className="hero-item"
            style={{
              animationDelay: '160ms',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 9vw, 8rem)',
              fontWeight: 400,
              textTransform: 'uppercase',
              lineHeight: 1.06,
              letterSpacing: '0.012em',
              color: 'var(--color-cream)',
              maxWidth: '15ch',
            }}
          >
            The art of winning without the fuss
          </h1>

          {/* Sub + CTA row */}
          <div
            className="hero-item"
            style={{
              animationDelay: '260ms',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '2.5rem',
              flexWrap: 'wrap',
              marginTop: '2rem',
            }}
          >
            <div style={{ maxWidth: '44ch' }}>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(0.9rem, 1.4vw, 1.0625rem)',
                  fontWeight: 300,
                  lineHeight: 1.7,
                  color: 'oklch(95% 0.006 130 / 0.72)',
                  marginBottom: '1.5rem',
                }}
              >
                18 championship holes, a private community, and a cigar lounge
                30 minutes from the city.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.75rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setOpen((o) => !o)}
                  aria-expanded={open}
                  aria-controls={formId}
                  style={{
                    padding: '1rem 2.25rem',
                    background: 'var(--color-accent)',
                    color: 'oklch(15% 0.04 158)',
                    border: 'none',
                    borderRadius: '2px',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: `background var(--duration-fast) var(--ease-out-quart)`,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-accent-hover)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-accent)' }}
                >
                  {open ? 'Cancel' : 'Book a guest visit'}
                </button>

                <a
                  href="#membership"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8125rem',
                    fontWeight: 400,
                    color: 'oklch(95% 0.006 130 / 0.55)',
                    textDecoration: 'none',
                    transition: `color var(--duration-fast) var(--ease-out-quart)`,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-cream)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'oklch(95% 0.006 130 / 0.55)' }}
                >
                  Explore membership →
                </a>
              </div>
            </div>

            {/* Tee times */}
            <div style={{ minWidth: '210px' }}>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  color: 'oklch(95% 0.006 130 / 0.55)',
                  marginBottom: '0.75rem',
                }}
              >
                Today · tee times
              </p>
              {[
                { t: '07:30', d: 'Morning' },
                { t: '10:00', d: 'Members' },
                { t: '16:30', d: 'Evening' },
              ].map((s, i, arr) => (
                <div
                  key={s.t}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.5rem 0',
                    borderBottom: i < arr.length - 1 ? '1px solid oklch(95% 0.006 130 / 0.14)' : 'none',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--color-cream)' }}>{s.t}</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.62rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'oklch(95% 0.006 130 / 0.5)',
                    }}
                  >
                    {s.d}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Expandable booking form */}
          <div
            id={formId}
            style={{
              display: 'grid',
              gridTemplateRows: open ? '1fr' : '0fr',
              transition: `grid-template-rows 320ms var(--ease-out-expo)`,
            }}
          >
            <div style={{ overflow: 'hidden' }}>
              <div style={{ paddingTop: '2.25rem', paddingBottom: '0.25rem', maxWidth: '820px' }}>
                {status === 'success' ? (
                  <p
                    role="status"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '1rem',
                      fontWeight: 300,
                      lineHeight: 1.65,
                      color: 'oklch(95% 0.006 130 / 0.8)',
                    }}
                  >
                    We&apos;ll be in touch. Expect a call today.
                  </p>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                        gap: '0.5rem 2.5rem',
                        marginBottom: '1.75rem',
                      }}
                    >
                      <div className="field">
                        <label htmlFor={nameId}>Name</label>
                        <input
                          id={nameId}
                          type="text"
                          required
                          aria-required="true"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value.replace(/\d/g, ''))}
                          disabled={status === 'loading'}
                        />
                      </div>
                      <div className="field">
                        <label htmlFor={phoneId}>Phone</label>
                        <input
                          id={phoneId}
                          type="tel"
                          required
                          aria-required="true"
                          autoComplete="tel"
                          placeholder="+7 (___) ___-__-__"
                          value={phone}
                          onFocus={() => { if (!phone) setPhone('+7 (') }}
                          onBlur={() => { if (phone === '+7 (') setPhone('') }}
                          onChange={(e) => {
                            setPhone(formatPhone(e.target.value))
                            setPhoneError('')
                          }}
                          disabled={status === 'loading'}
                        />
                        {phoneError && <span role="alert" style={errorStyle}>{phoneError}</span>}
                      </div>
                      <div className="field">
                        <label htmlFor={dateId}>Preferred date</label>
                        <input
                          id={dateId}
                          type="date"
                          required
                          aria-required="true"
                          min={new Date().toISOString().split('T')[0]}
                          value={date}
                          onChange={(e) => {
                            const val = e.target.value
                            if (val && val.split('-')[0].length > 4) {
                              setDateError('Invalid year')
                              return
                            }
                            setDate(val)
                            setDateError('')
                          }}
                          disabled={status === 'loading'}
                        />
                        {dateError && <span role="alert" style={errorStyle}>{dateError}</span>}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        aria-busy={status === 'loading'}
                        style={{
                          padding: '0.8rem 1.9rem',
                          background: 'var(--color-cream)',
                          color: 'var(--color-charcoal)',
                          border: 'none',
                          borderRadius: '2px',
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          cursor: status === 'loading' ? 'wait' : 'pointer',
                          opacity: status === 'loading' ? 0.65 : 1,
                          transition: `opacity var(--duration-fast) var(--ease-out-quart)`,
                        }}
                      >
                        {status === 'loading' ? 'Sending…' : 'Request a visit'}
                      </button>

                      {status === 'error' && (
                        <p role="alert" style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', fontWeight: 300, color: 'oklch(80% 0.12 30)' }}>
                          Something went wrong. Call us directly.
                        </p>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
