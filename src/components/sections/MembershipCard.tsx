'use client'

import { useState, useId } from 'react'

export interface Tier {
  id: string
  name: string
  category: string
  description: string
  features: readonly string[]
  featured?: boolean
}

interface Props {
  tier: Tier
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function MembershipCard({ tier }: Props) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const nameId = useId()
  const phoneId = useId()
  const formPanelId = useId()

  const inv = tier.featured === true

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 10) {
      setPhoneError('Enter a valid phone number')
      return
    }
    setPhoneError('')
    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          source: 'membership',
          note: tier.name,
        }),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <article
      className={inv ? 'members-card featured' : 'members-card'}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        padding: inv
          ? 'clamp(2.25rem, 3vw, 3.25rem) clamp(1.75rem, 2.5vw, 2.75rem)'
          : 'clamp(2rem, 2.5vw, 2.75rem)',
        borderRadius: '16px',
        backgroundColor: inv ? 'var(--color-coal)' : 'var(--color-ivory)',
        border: inv
          ? '1px solid var(--color-coal)'
          : '1px solid oklch(18% 0.008 170 / 0.1)',
        borderTopWidth: inv ? '2px' : '1px',
        borderTopColor: inv ? 'var(--color-brass)' : 'oklch(18% 0.008 170 / 0.1)',
        boxShadow: inv ? '0 30px 60px -25px oklch(11% 0.006 170 / 0.5)' : 'none',
      }}
    >
      {inv && (
        <span
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            fontFamily: 'var(--font-body)',
            fontSize: '0.58rem',
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--color-brass)',
            border: '1px solid oklch(72% 0.09 82 / 0.4)',
            borderRadius: '99px',
            padding: '0.3rem 0.6rem',
          }}
        >
          Most chosen
        </span>
      )}

      {/* Identity: category + name + description */}
      <div style={{ marginBottom: '1.5rem' }}>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.625rem',
            fontWeight: 500,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: inv ? 'var(--color-brass)' : 'var(--color-graphite)',
            marginBottom: '0.5rem',
          }}
        >
          {tier.category}
        </p>
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.9rem, 2.6vw, 2.4rem)',
            fontWeight: 400,
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
            lineHeight: 1.1,
            color: inv ? 'var(--color-cream)' : 'var(--color-charcoal)',
          }}
        >
          {tier.name}
        </h3>
      </div>

      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.9375rem',
          fontWeight: 300,
          lineHeight: 1.7,
          color: inv ? 'var(--color-mist)' : 'var(--color-graphite)',
          marginBottom: '1.75rem',
        }}
      >
        {tier.description}
      </p>

      {/* Benefits: features + price + CTA + form */}
      <ul
        role="list"
        style={{
          listStyle: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.625rem',
          marginBottom: '2.25rem',
          flexGrow: 1,
        }}
      >
        {tier.features.map((feature) => (
          <li
            key={feature}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              fontWeight: 400,
              color: inv ? 'oklch(80% 0.006 160)' : 'oklch(30% 0.008 170)',
              paddingLeft: '1rem',
              position: 'relative',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 0,
                color: inv ? 'var(--color-brass)' : 'var(--color-accent)',
              }}
            >
              ·
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.6875rem',
          fontWeight: 400,
          letterSpacing: '0.04em',
          color: inv ? 'oklch(55% 0.006 160)' : 'oklch(55% 0.006 170)',
          marginBottom: '1.25rem',
          textTransform: 'uppercase',
        }}
      >
        Price on request
      </p>

      {status !== 'success' && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={formPanelId}
          style={{
            width: '100%',
            padding: '0.875rem',
            background: inv ? 'var(--color-cream)' : 'var(--color-accent)',
            color: inv ? 'var(--color-charcoal)' : 'var(--color-cream)',
            border: 'none',
            borderRadius: '8px',
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            fontWeight: 500,
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: `background var(--duration-fast) var(--ease-out-quart)`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = inv
              ? 'oklch(88% 0.006 130)'
              : 'var(--color-accent-hover)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = inv
              ? 'var(--color-cream)'
              : 'var(--color-accent)'
          }}
        >
          {open ? 'Cancel' : 'Get a Quote'}
        </button>
      )}

      {/* Inline quote form */}
      <div
        id={formPanelId}
        style={{
          display: 'grid',
          gridTemplateRows: open ? '1fr' : '0fr',
          transition: `grid-template-rows 300ms var(--ease-out-expo)`,
        }}
      >
        <div style={{ overflow: 'hidden' }}>
          <div style={{ paddingTop: '1.5rem' }}>
            {status === 'success' ? (
              <p
                role="status"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9375rem',
                  fontWeight: 300,
                  lineHeight: 1.65,
                  color: inv ? 'oklch(80% 0.006 160)' : 'oklch(35% 0.008 170)',
                }}
              >
                Your request is sent. A manager will contact you within the hour.
              </p>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                    marginBottom: '1.25rem',
                  }}
                >
                  <div className={inv ? 'field' : 'field field-light'}>
                    <label htmlFor={nameId}>Name</label>
                    <input
                      id={nameId}
                      type="text"
                      required
                      aria-required="true"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={status === 'loading'}
                    />
                  </div>
                  <div className={inv ? 'field' : 'field field-light'}>
                    <label htmlFor={phoneId}>Phone</label>
                    <input
                      id={phoneId}
                      type="tel"
                      required
                      aria-required="true"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => { setPhone(e.target.value); setPhoneError('') }}
                      disabled={status === 'loading'}
                    />
                    {phoneError && (
                      <span
                        role="alert"
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.75rem',
                          color: 'oklch(65% 0.18 25)',
                          marginTop: '0.25rem',
                        }}
                      >
                        {phoneError}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    aria-busy={status === 'loading'}
                    style={{
                      padding: '0.75rem 1.5rem',
                      background: inv ? 'var(--color-accent)' : 'var(--color-charcoal)',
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
                      transition: `opacity var(--duration-fast) var(--ease-out-quart)`,
                    }}
                  >
                    {status === 'loading' ? 'Sending…' : 'Send request'}
                  </button>

                  {status === 'error' && (
                    <p
                      role="alert"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.8125rem',
                        color: 'oklch(70% 0.12 30)',
                      }}
                    >
                      Request failed — call +7 (499) 123-45-67 or try again.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
