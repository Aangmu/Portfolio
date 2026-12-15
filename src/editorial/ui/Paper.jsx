// Small decorative pieces that make things look stuck into a scrapbook.
// All are aria-hidden: they're decoration, not content.

export function Tape({ className = '', tone = 'pink' }) {
  return <span className={`ed-tape ed-tape--${tone} ${className}`} aria-hidden="true" />
}

export function Clip({ className = '' }) {
  return (
    <svg className={`ed-clip ${className}`} viewBox="0 0 24 64" aria-hidden="true">
      <path
        d="M8 54 V14 a6 6 0 0 1 12 0 V50 a9 9 0 0 1 -18 0 V18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

// a four-pointed sparkle, like a little hand-cut star sticker
export function Star({ className = '', size = 22 }) {
  return (
    <svg className={`ed-star ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="currentColor" />
    </svg>
  )
}

// an empty photo frame, for screenshots still to come
export function EmptyFrame({ label = 'screenshot to add', className = '' }) {
  return (
    <div className={`ed-frame-empty ${className}`} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  )
}
