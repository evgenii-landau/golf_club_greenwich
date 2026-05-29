'use client'

import { useState, useId } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return ''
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

const HOURS = [
  { day: 'Monday — Friday', time: '06:00 – 21:00' },
  { day: 'Saturday', time: '06:00 – 22:00' },
  { day: 'Sunday', time: '07:00 – 20:00' },
]

export default function Footer() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [nameError, setNameError] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const nameId = useId()
  const phoneId = useId()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    let hasError = false

    if (!name.trim()) {
      setNameError('Please enter your name')
      hasError = true
    } else {
      setNameError('')
    }

    const digits = phone.replace(/\D/g, '')
    if (digits.length < 11) {
      setPhoneError('Enter a valid phone number')
      hasError = true
    } else {
      setPhoneError('')
    }

    if (hasError) return
    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, source: 'callback', note: 'Callback request' }),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <footer
      id="contacts"
      style={{
        background: 'var(--color-charcoal)',
        borderTop: '1px solid oklch(35% 0.006 170)',
      }}
      aria-label="Footer with contact information and callback form"
    >
      {/* Main footer columns */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: 'clamp(2.5rem, 6vw, 4rem)',
          padding: 'clamp(3rem, 7vw, 5rem) clamp(1.5rem, 5vw, 4rem)',
        }}
      >
        {/* Club info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                textTransform: 'uppercase',
                fontWeight: 400,
                color: 'var(--color-cream)',
                letterSpacing: '0.06em',
                lineHeight: 1.2,
              }}
            >
              Greenwich
            </p>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.625rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginTop: '0.25rem',
              }}
            >
              Private Golf Club
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                color: 'oklch(52% 0.008 160)',
                lineHeight: 1.55,
              }}
            >
              Moscow Region
              <br />
              Rublevskoe Highway, 85
            </p>
            <a
              href="tel:+74991234567"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                color: 'var(--color-cream)',
                textDecoration: 'none',
                transition: `color var(--duration-base) var(--ease-out-quart)`,
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-cream)')}
            >
              +7 (499) 123-45-67
            </a>
            <a
              href="mailto:concierge@greenwich.golf"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                color: 'oklch(52% 0.008 160)',
                textDecoration: 'none',
                transition: `color var(--duration-base) var(--ease-out-quart)`,
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-cream)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'oklch(52% 0.008 160)')}
            >
              concierge@greenwich.golf
            </a>
          </div>
        </div>

        {/* Hours */}
        <div>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.625rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'oklch(52% 0.008 160)',
              marginBottom: '1.25rem',
            }}
          >
            Hours
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {HOURS.map(h => (
              <div
                key={h.day}
                style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8125rem',
                    color: 'oklch(52% 0.008 160)',
                  }}
                >
                  {h.day}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8125rem',
                    color: 'var(--color-cream)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {h.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Callback form */}
        <div>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.625rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'oklch(52% 0.008 160)',
              marginBottom: '1.25rem',
            }}
          >
            Request a callback
          </p>

          {status === 'success' ? (
            <p
              role="status"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                color: 'var(--color-cream)',
                lineHeight: 1.6,
              }}
            >
              Received. We will call you back within the hour.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}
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
                  onChange={e => { setName(e.target.value.replace(/\d/g, '')); setNameError('') }}
                  placeholder="Your name"
                />
                {nameError && (
                  <span
                    role="alert"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.75rem',
                      color: 'oklch(80% 0.12 30)',
                      marginTop: '0.25rem',
                    }}
                  >
                    {nameError}
                  </span>
                )}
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
                  onChange={e => { setPhone(formatPhone(e.target.value)); setPhoneError('') }}
                />
                {phoneError && (
                  <span
                    role="alert"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.75rem',
                      color: 'oklch(80% 0.12 30)',
                      marginTop: '0.25rem',
                    }}
                  >
                    {phoneError}
                  </span>
                )}
              </div>

              {status === 'error' && (
                <p
                  role="alert"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    color: 'oklch(80% 0.12 30)',
                  }}
                >
                  Couldn&apos;t send — call us at +7 (499) 123-45-67.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                aria-busy={status === 'loading'}
                style={{
                  padding: '0.875rem 1.5rem',
                  background: 'transparent',
                  color: 'var(--color-cream)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  border: '1px solid oklch(35% 0.006 170)',
                  cursor: status === 'loading' ? 'wait' : 'pointer',
                  alignSelf: 'flex-start',
                  opacity: status === 'loading' ? 0.6 : 1,
                  transition: `border-color var(--duration-base) var(--ease-out-quart), color var(--duration-base) var(--ease-out-quart)`,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--color-accent)'
                  e.currentTarget.style.color = 'var(--color-accent)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'oklch(35% 0.006 170)'
                  e.currentTarget.style.color = 'var(--color-cream)'
                }}
              >
                {status === 'loading' ? 'Sending…' : 'Call me back'}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          padding: '1.5rem clamp(1.5rem, 5vw, 4rem)',
          borderTop: '1px solid oklch(35% 0.006 170)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            color: 'oklch(52% 0.008 160)',
            letterSpacing: '0.03em',
          }}
        >
          © {new Date().getFullYear()} Greenwich Private Golf Club. All rights reserved.
        </p>
        <nav aria-label="Footer navigation">
          <ul
            style={{
              listStyle: 'none',
              display: 'flex',
              gap: '1.5rem',
            }}
          >
            {[
              { label: 'Membership', href: '#membership' },
              { label: 'Events', href: '#events' },
              { label: 'Course', href: '#course' },
            ].map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    color: 'oklch(52% 0.008 160)',
                    textDecoration: 'none',
                    letterSpacing: '0.04em',
                    transition: `color var(--duration-base) var(--ease-out-quart)`,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-cream)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'oklch(52% 0.008 160)')}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
