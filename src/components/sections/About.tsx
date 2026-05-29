'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, useCallback } from 'react'


interface StatDef {
  label: string
  type: 'number' | 'stars'
  target: number
  format: (n: number) => string
  suffix: string
  index: number
}

const STATS: StatDef[] = [
  {
    label: 'Championship length',
    type: 'number',
    target: 7200,
    format: (n) => n.toLocaleString('en-US'),
    suffix: ' yds',
    index: 0,
  },
  {
    label: 'Service standard',
    type: 'stars',
    target: 5,
    format: (n) => String(n),
    suffix: '',
    index: 1,
  },
  {
    label: 'Exclusive members',
    type: 'number',
    target: 120,
    format: (n) => String(n),
    suffix: '+',
    index: 2,
  },
]

function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0)
  const done = useRef(false)

  const trigger = useCallback(() => {
    if (done.current) return
    done.current = true
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1)
      const e = 1 - (1 - p) ** 3
      setValue(Math.round(e * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [target, duration])

  return { value, trigger }
}

function AnimatedStars({ visible }: { visible: number }) {
  return (
    <span
      aria-label={`${visible} stars`}
      style={{
        display: 'inline-flex',
        gap: '0.1em',
        alignItems: 'center',
        marginLeft: '0.2em',
        verticalAlign: 'middle',
      }}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          aria-hidden="true"
          style={{
            fontSize: 'clamp(1.1rem, 2.2vw, 1.9rem)',
            color: 'oklch(78% 0.15 78)',
            opacity: visible >= n ? 1 : 0,
            transform: visible >= n ? 'scale(1) translateY(0)' : 'scale(0.4) translateY(4px)',
            transition: 'opacity 350ms cubic-bezier(0.25,1,0.5,1), transform 350ms cubic-bezier(0.25,1,0.5,1)',
            display: 'inline-block',
            lineHeight: 1,
          }}
        >
          ★
        </span>
      ))}
    </span>
  )
}

function StatItem({ stat, border }: { stat: StatDef; border: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { value, trigger } = useCountUp(stat.target, 1300 + stat.index * 80)
  const [starsCount, setStarsCount] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        trigger()
        if (stat.type === 'stars') {
          for (let i = 1; i <= 5; i++) {
            setTimeout(() => setStarsCount(i), i * 160 + 150)
          }
        }
        io.disconnect()
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [trigger, stat.type])

  return (
    <div
      ref={ref}
      style={{
        paddingLeft: stat.index > 0 ? 'clamp(1.25rem, 4vw, 3rem)' : 0,
        paddingRight: stat.index < 2 ? 'clamp(1.25rem, 4vw, 3rem)' : 0,
        borderRight: border ? '1px solid oklch(72% 0.09 82 / 0.35)' : 'none',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(2rem, 4.5vw, 3.75rem)',
          fontWeight: 500,
          lineHeight: 1,
          letterSpacing: '-0.01em',
          color: 'var(--color-charcoal)',
          marginBottom: '0.625rem',
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0',
        }}
      >
        {stat.type === 'stars' ? (
          <>
            <span>{stat.format(stat.target)}</span>
            <AnimatedStars visible={starsCount} />
          </>
        ) : (
          <>
            {stat.format(value)}
            {stat.suffix && (
              <span
                style={{
                  fontSize: '0.4em',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  verticalAlign: '0.15em',
                  marginLeft: '0.15em',
                }}
              >
                {stat.suffix}
              </span>
            )}
          </>
        )}
      </p>
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(0.6875rem, 0.9vw, 0.8125rem)',
          fontWeight: 400,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          color: 'var(--color-graphite)',
        }}
      >
        {stat.label}
      </p>
    </div>
  )
}

export default function About() {
  return (
    <section
      id="about"
      style={{
        backgroundColor: 'var(--color-ivory)',
        paddingTop: 'clamp(4.5rem, 9vw, 9rem)',
        paddingBottom: 'clamp(4.5rem, 9vw, 9rem)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          paddingLeft: 'clamp(1.25rem, 5vw, 4rem)',
          paddingRight: 'clamp(1.25rem, 5vw, 4rem)',
        }}
      >
        {/* Text + image */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(3rem, 8vw, 7rem)',
            alignItems: 'center',
            marginBottom: 'clamp(4rem, 7vw, 7rem)',
          }}
        >
          {/* Text */}
          <div className="reveal">
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4.5vw, 3.75rem)',
                fontWeight: 400,
                textTransform: 'uppercase',
                lineHeight: 1.05,
                letterSpacing: '0.01em',
                color: 'var(--color-charcoal)',
                marginBottom: '2rem',
              }}
            >
              Not a lawn
              <br />
              with flags
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.9375rem, 1.2vw, 1.0625rem)',
                fontWeight: 300,
                lineHeight: 1.78,
                color: 'var(--color-graphite)',
                maxWidth: '50ch',
                marginBottom: '1.25rem',
              }}
            >
              Greenwich is a private ecosystem for people who stopped
              separating work from life because they never needed to. The
              course is where the real conversations happen, after the
              formalities end.
            </p>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.9375rem, 1.2vw, 1.0625rem)',
                fontWeight: 300,
                lineHeight: 1.78,
                color: 'var(--color-graphite)',
                maxWidth: '50ch',
              }}
            >
              Membership is selective. We limit numbers deliberately.
              If you are reading this, you are already the right kind
              of curious.
            </p>
          </div>

          {/* Image */}
          <div
            className="reveal"
            style={{ transitionDelay: '160ms' }}
          >
            <div
              style={{
                position: 'relative',
                aspectRatio: '4 / 5',
                borderRadius: '12px',
                overflow: 'hidden',
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=900&q=80"
                alt="A Titleist golf ball resting at the edge of the cup, backlit by late afternoon sun"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover', objectPosition: 'center 60%' }}
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          className="reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            borderTop: '1px solid oklch(18% 0.008 170 / 0.1)',
            paddingTop: 'clamp(2rem, 4vw, 3.5rem)',
          }}
        >
          {STATS.map((stat) => (
            <StatItem key={stat.label} stat={stat} border={stat.index < 2} />
          ))}
        </div>
      </div>
    </section>
  )
}
