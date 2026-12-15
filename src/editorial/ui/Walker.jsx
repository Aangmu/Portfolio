// A small original character drawn for this site: a student with a bob haircut,
// a brown coat and a burgundy backpack, seen from the side, facing right.
// The walking (legs, arms, a little bounce) is done in CSS: see .ed-walker
// in components/Education/Education.css. Decorative, so hidden from
// screen readers.

export default function Walker({ className = '' }) {
  return (
    <svg
      className={`ed-walker ${className}`}
      viewBox="0 0 40 66"
      width="40"
      height="66"
      aria-hidden="true"
      focusable="false"
    >
      <g className="ed-walker-body">
        {/* back leg and shoe (drawn first, so it sits behind) */}
        <g className="ed-walker-leg ed-walker-leg--back">
          <path d="M19 42 V58" stroke="#3a3335" strokeWidth="4.2" strokeLinecap="round" />
          <ellipse cx="21" cy="60" rx="4" ry="2.2" fill="#292929" />
        </g>

        {/* backpack, on her back (left, as she faces right) */}
        <rect x="8.5" y="22" width="8" height="15" rx="3" fill="#692b40" />
        <rect x="9.6" y="28" width="5.8" height="4" rx="1.4" fill="#8a4a60" />

        {/* back arm */}
        <g className="ed-walker-arm ed-walker-arm--back">
          <path d="M21 24 V36" stroke="#4a3d37" strokeWidth="3.6" strokeLinecap="round" />
        </g>

        {/* coat */}
        <path d="M14 22 Q20 18.5 26 22 L27.5 43 Q20 45 12.5 43 Z" fill="#5b4a42" />
        <path d="M20 21 V43" stroke="#4a3d37" strokeWidth="0.8" />
        <circle cx="21.6" cy="29" r="0.9" fill="#c9a77a" />
        <circle cx="21.6" cy="35" r="0.9" fill="#c9a77a" />

        {/* front leg and shoe */}
        <g className="ed-walker-leg ed-walker-leg--front">
          <path d="M21 42 V58" stroke="#292929" strokeWidth="4.2" strokeLinecap="round" />
          <ellipse cx="23" cy="60" rx="4" ry="2.2" fill="#1d1a1b" />
        </g>

        {/* head */}
        <circle cx="21" cy="12" r="7.5" fill="#eac4a5" />
        {/* hair: a bob with a fringe */}
        <path
          d="M13 13.5 Q12.5 3.5 21.5 4 Q29.5 4.5 28.8 11.2 Q25 9.6 23.4 7.6 Q22 10.4 16.8 10.8 L16.2 18.8 Q13.6 18.4 13 13.5 Z"
          fill="#3b2620"
        />
        {/* eye and a small smile */}
        <circle cx="25.6" cy="12.6" r="0.9" fill="#292929" />
        <path
          d="M24.6 15.8 Q26 16.6 27 15.6"
          stroke="#8a4a60"
          strokeWidth="0.8"
          fill="none"
          strokeLinecap="round"
        />

        {/* front arm */}
        <g className="ed-walker-arm ed-walker-arm--front">
          <path d="M22 24 V36" stroke="#5b4a42" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="22" cy="37.2" r="1.9" fill="#eac4a5" />
        </g>
      </g>
    </svg>
  )
}
