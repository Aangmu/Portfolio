// Tiny line drawings for the "What I do" areas. Drawn with a single stroke
// so they look like pen sketches. Decorative (aria-hidden).

const paths = {
  code: (
    <>
      <path d="M9 7 L3 12 L9 17" />
      <path d="M15 7 L21 12 L15 17" />
      <path d="M13.5 5 L10.5 19" />
    </>
  ),
  check: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.3 15.3 L21 21" />
      <path d="M7.8 10.6 L9.8 12.6 L13.4 8.6" />
    </>
  ),
  chart: (
    <>
      <path d="M3 21 H21" />
      <path d="M6 21 V13" />
      <path d="M11 21 V8" />
      <path d="M16 21 V11" />
      <path d="M4 9 L10 5 L15 8 L21 3" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <path d="M3 9 H21" />
      <path d="M9 9 V20" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3 C12.6 8.5 14.5 10.4 20 11 C14.5 11.6 12.6 13.5 12 19 C11.4 13.5 9.5 11.6 4 11 C9.5 10.4 11.4 8.5 12 3 Z" />
      <path d="M19 17 L19 21 M17 19 L21 19" />
    </>
  ),
}

export default function Icon({ name, className = '' }) {
  return (
    <svg
      className={`ed-icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
