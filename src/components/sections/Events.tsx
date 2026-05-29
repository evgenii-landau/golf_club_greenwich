'use client'

import { useState, useId } from 'react'
import Image from 'next/image'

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

const STATS = [
  { n: '280', k: 'Guests seated' },
  { n: 'In-house', k: 'Catering team' },
  { n: 'Full', k: 'AV, lighting & sound' },
  { n: 'Private', k: 'Valet & security' },
  { n: 'Terrace', k: 'Over the course' },
]

export default function Events() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [nameError, setNameError] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const formId = useId()
  const nameId = useId()
  const phoneId = useId()
  const emailId = useId()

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
        body: JSON.stringify({ name, phone, email, source: 'events' }),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="events"
      aria-label="Events and venue rental"
      style={{
        backgroundColor: 'var(--color-ivory)',
        borderTop: '1px solid oklch(18% 0.008 170 / 0.08)',
        paddingTop: 'clamp(3rem, 7vw, 7rem)',
        paddingBottom: 'clamp(3rem, 7vw, 7rem)',
        paddingLeft: 'clamp(1.5rem, 5vw, 4rem)',
        paddingRight: 'clamp(1.5rem, 5vw, 4rem)',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Heading + lead */}
        <div className="events-top reveal">
          <div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.62rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'var(--color-accent-deep)',
                marginBottom: '1.1rem',
              }}
            >
              Private events
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.4rem, 6vw, 5.5rem)',
                fontWeight: 400,
                textTransform: 'uppercase',
                lineHeight: 0.98,
                letterSpacing: '0.01em',
                color: 'var(--color-charcoal)',
              }}
            >
              Beyond the fairway
            </h2>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.98rem',
              fontWeight: 300,
              lineHeight: 1.75,
              color: 'var(--color-graphite)',
              maxWidth: '42ch',
            }}
          >
            The clubhouse hosts board dinners, gala evenings, and corporate retreats
            with the same standard of service you will find on the course.
          </p>
        </div>

        {/* Photo band */}
        <div className="events-band reveal">
          <Image
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1800&q=80"
            alt="Clubhouse ballroom set for a private gala, terrace doors open to the fairway"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            style={{ objectFit: 'cover', objectPosition: 'center 35%' }}
          />
        </div>

        {/* Stats grid */}
        <div className="events-stats reveal">
          {STATS.map((s) => (
            <div key={s.k} className="events-stat">
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.6rem, 2.4vw, 2.4rem)',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  color: 'var(--color-charcoal)',
                }}
              >
                {s.n}
              </span>
              <span
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.04em',
                  color: 'var(--color-graphite)',
                  marginTop: '0.4rem',
                  lineHeight: 1.4,
                }}
              >
                {s.k}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        {status !== 'success' && (
          <div className="events-cta-row">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls={formId}
              style={{
                padding: '1rem 2.5rem',
                background: 'var(--color-accent)',
                color: 'var(--color-cream)',
                border: 'none',
                borderRadius: '8px',
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: `background var(--duration-fast) var(--ease-out-quart)`,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-accent-hover)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-accent)' }}
            >
              {open ? 'Cancel' : 'Request venue guide'}
            </button>
          </div>
        )}

        {/* Expandable form */}
        <div
          id={formId}
          style={{
            display: 'grid',
            gridTemplateRows: open || status === 'success' ? '1fr' : '0fr',
            transition: `grid-template-rows 340ms var(--ease-out-expo)`,
          }}
        >
          <div style={{ overflow: 'hidden' }}>
            <div style={{ paddingTop: '1.75rem' }}>
              {status === 'success' ? (
                <p
                  role="status"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    fontWeight: 300,
                    lineHeight: 1.65,
                    color: 'var(--color-charcoal)',
                  }}
                >
                  Request received. Our events team will contact you within 24 hours.
                </p>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '0.5rem 2.5rem',
                    maxWidth: '780px',
                  }}
                >
                  <div className="field field-light">
                    <label htmlFor={nameId}>Name</label>
                    <input
                      id={nameId}
                      type="text"
                      required
                      aria-required="true"
                      autoComplete="name"
                      value={name}
                      onChange={e => { setName(e.target.value.replace(/\d/g, '')); setNameError('') }}
                      disabled={status === 'loading'}
                    />
                    {nameError && (
                      <span role="alert" style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'oklch(55% 0.2 25)', marginTop: '0.25rem' }}>
                        {nameError}
                      </span>
                    )}
                  </div>
                  <div className="field field-light">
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
                      disabled={status === 'loading'}
                    />
                    {phoneError && (
                      <span role="alert" style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'oklch(55% 0.2 25)', marginTop: '0.25rem' }}>
                        {phoneError}
                      </span>
                    )}
                  </div>
                  <div className="field field-light">
                    <label htmlFor={emailId}>Email (optional)</label>
                    <input
                      id={emailId}
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      disabled={status === 'loading'}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', paddingTop: '0.5rem' }}>
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      aria-busy={status === 'loading'}
                      style={{
                        padding: '0.75rem 1.75rem',
                        background: 'var(--color-accent)',
                        color: 'var(--color-cream)',
                        border: 'none',
                        borderRadius: '8px',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        letterSpacing: '0.07em',
                        textTransform: 'uppercase',
                        cursor: status === 'loading' ? 'wait' : 'pointer',
                        opacity: status === 'loading' ? 0.65 : 1,
                        transition: `opacity var(--duration-fast) var(--ease-out-quart), background var(--duration-fast) var(--ease-out-quart)`,
                      }}
                      onMouseEnter={e => { if (status !== 'loading') e.currentTarget.style.background = 'var(--color-accent-hover)' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'var(--color-accent)' }}
                    >
                      {status === 'loading' ? 'Sending…' : 'Send request'}
                    </button>

                    {status === 'error' && (
                      <p role="alert" style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', fontWeight: 300, color: 'oklch(55% 0.2 25)' }}>
                        Something went wrong — call +7 (499) 123-45-67.
                      </p>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
