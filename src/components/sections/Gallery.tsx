import Image from 'next/image'

type Cell = {
  src: string
  alt: string
  cellClass: string
  sizes: string
}

const CELLS: Cell[] = [
  {
    src: 'https://images.unsplash.com/photo-1592919505780-303950717480?auto=format&fit=crop&w=1000&q=80',
    alt: 'Golfer approaching a bunker on the championship fairway under open sky',
    cellClass: 'cell-a',
    sizes: '(max-width: 768px) 100vw, 50vw',
  },
  {
    src: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=700&q=80',
    alt: 'Golf course aerial view at sunset, perfectly manicured fairways',
    cellClass: 'cell-b',
    sizes: '(max-width: 768px) 50vw, 25vw',
  },
  {
    src: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?auto=format&fit=crop&w=700&q=80',
    alt: 'Golf ball at the edge of the cup, backlit by late afternoon sun',
    cellClass: 'cell-c',
    sizes: '(max-width: 768px) 50vw, 25vw',
  },
  {
    src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1100&q=80',
    alt: 'Clubhouse ballroom set for a private gala, terrace doors open to the fairway',
    cellClass: 'cell-d',
    sizes: '(max-width: 768px) 100vw, 50vw',
  },
]

export default function Gallery() {
  return (
    <section
      id="gallery"
      style={{ background: 'var(--color-coal)', paddingBottom: 'clamp(1rem, 3vw, 2rem)' }}
      aria-label="Gallery"
    >
      {/* Section header */}
      <div
        className="reveal"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '1rem',
          padding: 'clamp(3rem, 7vw, 5rem) clamp(1.5rem, 5vw, 4rem) 2rem',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            textTransform: 'uppercase',
            fontWeight: 400,
            color: 'var(--color-cream)',
            lineHeight: 1.05,
            letterSpacing: '0.01em',
            maxWidth: '20ch',
          }}
        >
          Some things cannot be printed on a business card
        </h2>
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.62rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'var(--color-accent)',
          }}
        >
          Gallery · 06
        </span>
      </div>

      {/* Mosaic grid */}
      <div className="gallery-mosaic">
        {CELLS.map((cell) => (
          <div key={cell.cellClass} className={cell.cellClass}>
            <Image
              src={cell.src}
              alt={cell.alt}
              fill
              sizes={cell.sizes}
              className="gallery-mosaic-img"
              style={{ objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
