'use client'

/**
 * A cute pair of coupe glasses that "clink" together.
 * `progress` (0 → 1) drives how close the glasses lean toward each other.
 * At full closeness a little spark appears at the contact point.
 */
export function CheersGlasses({
  progress,
  className,
}: {
  progress: number
  className?: string
}) {
  const p = Math.max(0, Math.min(1, progress))
  // Apart at rest, meeting in the middle as progress → 1
  const leftRot = -22 + p * 26 // -22deg → +4deg
  const rightRot = 22 - p * 26 // +22deg → -4deg
  const sparkle = Math.max(0, (p - 0.82) / 0.18) // fades in near the clink

  const Glass = () => (
    <>
      {/* bowl */}
      <path
        d="M18 8 L62 8 L48 40 Q40 48 32 40 Z"
        fill="url(#glassFill)"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* liquid */}
      <path d="M24 15 L56 15 L46 33 Q40 39 34 33 Z" fill="var(--glass-liquid)" opacity="0.9" />
      {/* stem */}
      <line x1="40" y1="46" x2="40" y2="86" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      {/* base */}
      <line x1="24" y1="88" x2="56" y2="88" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </>
  )

  return (
    <svg
      viewBox="0 0 220 110"
      className={className}
      role="img"
      aria-label="碰杯"
      style={{ color: 'var(--primary)', ['--glass-liquid' as string]: 'var(--primary)' }}
    >
      <defs>
        <linearGradient id="glassFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* left glass, pivot at its base */}
      <g
        transform={`translate(18 12) rotate(${leftRot} 40 88)`}
        style={{ transition: 'transform 120ms linear' }}
      >
        <Glass />
      </g>

      {/* right glass, mirrored, pivot at its base */}
      <g
        transform={`translate(102 12) rotate(${rightRot} 40 88)`}
        style={{ transition: 'transform 120ms linear' }}
      >
        <Glass />
      </g>

      {/* clink spark */}
      <g
        transform="translate(110 34)"
        style={{
          opacity: sparkle,
          transform: `translate(110px, 34px) scale(${0.6 + sparkle * 0.8})`,
          transformOrigin: '110px 34px',
          transition: 'opacity 120ms linear',
          color: 'var(--primary)',
        }}
      >
        <path
          d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z"
          fill="currentColor"
        />
      </g>
    </svg>
  )
}
