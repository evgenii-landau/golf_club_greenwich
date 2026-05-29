import Image from 'next/image'

const TESTIMONIALS = [
  {
    quote: 'The club is not about golf. It is about who you meet here on a Tuesday morning.',
    name: 'Artem K.',
    title: 'CEO, IT Holding',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80',
  },
  {
    quote: 'Three deals in six months. The 19th hole is the most productive meeting room I have ever used.',
    name: 'Mikhail V.',
    title: 'Founder, Private Equity',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=80',
  },
  {
    quote: 'I joined for the game. Two years in, it is the best professional investment I have made.',
    name: 'Elena S.',
    title: 'Managing Director, FMCG',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80',
  },
]

export default function Testimonials() {
  return (
    <section
      aria-label="Member testimonials"
      style={{
        background: 'var(--color-ivory)',
        borderTop: '1px solid oklch(18% 0.008 170 / 0.08)',
      }}
    >
      {/* Section header */}
      <div
        className="reveal"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: 'clamp(3.5rem, 7vw, 6rem) clamp(1.5rem, 5vw, 4rem) 2.5rem',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.62rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'var(--color-accent-deep)',
          }}
        >
          Member voices · 04
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            textTransform: 'uppercase',
            fontWeight: 400,
            color: 'var(--color-charcoal)',
            lineHeight: 1.04,
            letterSpacing: '0.01em',
            marginTop: '0.6rem',
          }}
        >
          The people behind the club
        </h2>
      </div>

      {/* Portrait + overlapping quote card */}
      <div className="reviews-grid">
        {TESTIMONIALS.map((t) => (
          <div key={t.name} className="reviews-item reveal">
            <div className="reviews-portrait">
              <Image
                src={t.photo}
                alt={`${t.name}, ${t.title}`}
                fill
                sizes="(max-width: 820px) 100vw, 33vw"
                style={{ objectFit: 'cover', objectPosition: 'center 22%' }}
              />
            </div>
            <div className="reviews-quote">
              <blockquote
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.05rem',
                  fontWeight: 400,
                  lineHeight: 1.5,
                  color: 'var(--color-charcoal)',
                  marginBottom: '1rem',
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  color: 'var(--color-charcoal)',
                  letterSpacing: '0.02em',
                }}
              >
                {t.name}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem',
                  color: 'var(--color-graphite)',
                  marginTop: '0.15rem',
                  letterSpacing: '0.03em',
                }}
              >
                {t.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
