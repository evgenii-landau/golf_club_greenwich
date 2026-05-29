'use client'

import { useState } from 'react'

interface Hotspot {
  id: string
  label: string
  desc: string
  x: number
  y: number
  flipX: boolean
  flipY: boolean
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'clubhouse',
    label: 'Clubhouse',
    desc: 'A 4,500 sq.m. complex with a private lounge, three conference rooms, and a terrace overlooking the 18th green.',
    x: 458, y: 524,
    flipX: false, flipY: true,
  },
  {
    id: 'academy',
    label: 'Golf Academy',
    desc: 'Covered range bays, a putting laboratory, and a full equipment fitting studio. PGA-certified instruction year-round.',
    x: 182, y: 444,
    flipX: false, flipY: false,
  },
  {
    id: 'restaurant',
    label: 'Restaurant & Bar',
    desc: 'À la carte dining with panoramic course views. Cocktail bar and private dining room for groups of up to 12.',
    x: 382, y: 524,
    flipX: false, flipY: true,
  },
  {
    id: 'lake',
    label: 'Lake — 9th hole',
    desc: 'The signature par-3 plays 185 yards across open water. Ranked among the five most memorable holes in the region.',
    x: 520, y: 96,
    flipX: false, flipY: false,
  },
]

const HOLES = [
  { n: 1, x: 428, y: 494 },
  { n: 2, x: 338, y: 472 },
  { n: 3, x: 256, y: 442 },
  { n: 4, x: 198, y: 390 },
  { n: 5, x: 162, y: 320 },
  { n: 6, x: 170, y: 248 },
  { n: 7, x: 226, y: 190 },
  { n: 8, x: 306, y: 146 },
  { n: 9, x: 408, y: 116 },
  { n: 10, x: 508, y: 116 },
  { n: 11, x: 606, y: 142 },
  { n: 12, x: 686, y: 194 },
  { n: 13, x: 736, y: 268 },
  { n: 14, x: 746, y: 348 },
  { n: 15, x: 716, y: 422 },
  { n: 16, x: 656, y: 468 },
  { n: 17, x: 570, y: 492 },
  { n: 18, x: 490, y: 502 },
]

const W = 900
const H = 590

function tooltipRect(hs: Hotspot) {
  const TW = 232
  const TH = 114
  const tx = hs.flipX ? hs.x - TW - 18 : hs.x + 18
  const ty = hs.flipY ? hs.y - TH - 14 : hs.y + 14
  return { tx, ty, TW, TH }
}

export default function CourseMap() {
  const [active, setActive] = useState<string | null>(null)
  const activeHS = HOTSPOTS.find(h => h.id === active) ?? null

  return (
    <section
      id="course"
      style={{ background: 'var(--color-map-surface)', overflow: 'hidden' }}
      aria-label="Interactive course map"
    >
      <div
        className="reveal"
        style={{
          padding: 'clamp(3rem, 7vw, 5rem) clamp(1.5rem, 5vw, 4rem) 1.5rem',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.625rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--color-accent)',
            marginBottom: '0.875rem',
          }}
        >
          18 holes · 7,200 yards · par 72
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            textTransform: 'uppercase',
            fontWeight: 400,
            color: 'var(--color-cream)',
            lineHeight: 1.05,
            letterSpacing: '0.01em',
          }}
        >
          The course
        </h2>
      </div>

      <div style={{ position: 'relative' }} className="reveal">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ width: '100%', display: 'block', maxHeight: '72vh' }}
          role="img"
          aria-label="Golf course schematic with 18 holes and key locations. Use interactive markers to explore."
        >
          {/* Course boundary */}
          <path
            d="M 155,52 C 300,18 580,22 720,66 C 812,96 872,178 870,272 C 868,382 836,460 758,510 C 698,548 598,562 460,558 C 320,554 188,538 124,480 C 62,424 48,350 54,268 C 62,176 82,80 155,52 Z"
            fill="oklch(22% 0.04 155)"
            stroke="oklch(36% 0.06 155)"
            strokeWidth="1.2"
          />

          {/* Lake near hole 9 */}
          <ellipse cx={518} cy={94} rx={58} ry={30} fill="oklch(33% 0.10 220)" opacity="0.85" />
          <ellipse cx={518} cy={94} rx={56} ry={28} fill="none" stroke="oklch(45% 0.12 220)" strokeWidth="0.8" opacity="0.6" />

          {/* Fairway — outward loop (holes 1–9) */}
          <path
            d="M 428,494 C 382,482 338,472 256,442 C 218,426 198,408 198,390 C 196,360 162,348 162,320 C 162,288 162,268 170,248 L 226,190 C 262,156 286,148 306,146 L 408,116"
            fill="none"
            stroke="oklch(42% 0.11 148)"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.3"
          />

          {/* Fairway — return loop (holes 10–18) */}
          <path
            d="M 508,116 C 558,128 606,142 686,194 C 714,212 738,240 736,268 C 742,306 748,328 746,348 C 744,402 716,436 716,422 L 656,468 C 618,484 588,492 490,502"
            fill="none"
            stroke="oklch(42% 0.11 148)"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.3"
          />

          {/* Tree clusters (decorative) */}
          {(
            [
              [92, 168, 20], [72, 368, 14], [796, 188, 17],
              [818, 382, 13], [462, 318, 22], [622, 312, 16],
              [340, 320, 12], [180, 188, 14],
            ] as [number, number, number][]
          ).map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="oklch(28% 0.09 148)" opacity="0.55" />
          ))}

          {/* Hole markers */}
          {HOLES.map(h => (
            <g key={h.n} aria-label={`Hole ${h.n}`}>
              <circle cx={h.x} cy={h.y} r={12} fill="oklch(22% 0.04 155)" stroke="oklch(44% 0.10 148)" strokeWidth="1" />
              <text
                x={h.x} y={h.y + 0.5}
                textAnchor="middle"
                dominantBaseline="central"
                fill="var(--color-brass)"
                style={{ fontSize: '7.5px', fontFamily: 'var(--font-body)', fontWeight: 500 }}
              >
                {h.n}
              </text>
            </g>
          ))}

          {/* Interactive hotspot markers */}
          {HOTSPOTS.map(hs => (
            <g
              key={hs.id}
              onClick={() => setActive(active === hs.id ? null : hs.id)}
              onMouseEnter={() => setActive(hs.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(hs.id)}
              onBlur={() => setActive(null)}
              style={{ cursor: 'pointer' }}
              tabIndex={0}
              role="button"
              aria-label={hs.label}
              aria-expanded={active === hs.id}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActive(active === hs.id ? null : hs.id)
                }
              }}
            >
              {active === hs.id && (
                <circle
                  cx={hs.x} cy={hs.y} r={20}
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="1.2"
                  opacity="0.4"
                />
              )}
              <circle
                cx={hs.x} cy={hs.y} r={10}
                fill={active === hs.id ? 'var(--color-accent)' : 'oklch(38% 0.14 155)'}
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                style={{ transition: 'fill 200ms' }}
              />
              <circle cx={hs.x} cy={hs.y} r={3} fill="var(--color-cream)" />
            </g>
          ))}

          {/* Tooltip via SVG foreignObject */}
          {activeHS && (() => {
            const { tx, ty, TW, TH } = tooltipRect(activeHS)
            const connX = activeHS.flipX ? tx + TW : tx
            const connY = ty + TH / 2
            return (
              <g style={{ pointerEvents: 'none' }}>
                <line
                  x1={activeHS.x} y1={activeHS.y}
                  x2={connX} y2={connY}
                  stroke="var(--color-accent)"
                  strokeWidth="0.8"
                  strokeDasharray="4 3"
                  opacity="0.45"
                />
                <rect
                  x={tx} y={ty} width={TW} height={TH}
                  fill="oklch(12% 0.006 170)"
                  stroke="oklch(40% 0.08 155)"
                  strokeWidth="0.8"
                  rx="2"
                />
                <text
                  x={tx + 14} y={ty + 22}
                  fill="var(--color-accent)"
                  style={{ fontSize: '8px', fontFamily: 'var(--font-body)', letterSpacing: '0.1em', textTransform: 'uppercase' }}
                >
                  {activeHS.label}
                </text>
                {/* Description text with wrapping */}
                <foreignObject x={tx + 14} y={ty + 32} width={TW - 28} height={TH - 46}>
                  <div
                    style={{ fontSize: '10px', color: 'oklch(76% 0.006 160)', lineHeight: '1.55', fontFamily: 'var(--font-body)' }}
                  >
                    {activeHS.desc}
                  </div>
                </foreignObject>
              </g>
            )
          })()}
        </svg>
      </div>

      {/* Map legend */}
      <div
        className="reveal"
        style={{
          padding: '1rem clamp(1.5rem, 5vw, 4rem) clamp(2.5rem, 5vw, 4rem)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1.5rem',
        }}
      >
        {[
          { bg: 'oklch(38% 0.14 155)', border: '1.5px solid oklch(58% 0.18 155)', label: 'Key location — tap to explore' },
          { bg: 'oklch(22% 0.04 155)', border: '1px solid oklch(44% 0.10 148)', label: 'Hole' },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', background: item.bg, border: item.border, flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.6875rem', color: 'oklch(58% 0.008 160)', letterSpacing: '0.03em' }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
