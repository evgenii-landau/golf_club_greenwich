import MembershipCard, { type Tier } from './MembershipCard'

const tiers: Tier[] = [
  {
    id: 'silver',
    name: 'Silver',
    category: 'Individual',
    description:
      'Full course access for one member with all club facilities and personal coaching.',
    features: [
      '18-hole championship course',
      'Private locker room',
      'Personal coaching sessions',
      'Pro shop access',
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    category: 'Family',
    description:
      'All Silver benefits extended to your spouse and children, with dining and hotel privileges.',
    features: [
      'All Silver benefits',
      'Spouse and children included',
      'Restaurant and hotel discounts',
      'Youth golf programs',
    ],
    featured: true,
  },
  {
    id: 'platinum',
    name: 'Platinum',
    category: 'Corporate',
    description:
      'Unlimited access, cigar lounge reservations, guest privileges, and private tournament priority.',
    features: [
      'Unlimited course access',
      'Cigar room reservations',
      'Guest privileges',
      'Private tournament priority',
    ],
  },
]

export default function Membership() {
  return (
    <section
      id="membership"
      style={{
        backgroundColor: 'var(--color-ivory)',
        paddingTop: 'clamp(4.5rem, 9vw, 9rem)',
        paddingBottom: 'clamp(4.5rem, 9vw, 9rem)',
        borderTop: '1px solid oklch(18% 0.008 170 / 0.08)',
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
        {/* Section header */}
        <div
          className="reveal"
          style={{ marginBottom: 'clamp(4.5rem, 8vw, 7.5rem)' }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              fontWeight: 400,
              textTransform: 'uppercase',
              lineHeight: 1.04,
              letterSpacing: '0.01em',
              color: 'var(--color-charcoal)',
              maxWidth: '22ch',
            }}
          >
            Choose your access
          </h2>
        </div>

        {/* Cards: equal columns, featured Gold raised in the centre */}
        <div className="members-grid reveal">
          {tiers.map((tier) => (
            <MembershipCard key={tier.id} tier={tier} />
          ))}
        </div>
      </div>
    </section>
  )
}
