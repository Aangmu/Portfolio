// A small original character drawn for this site: a little dog trotting to
// the right, drawn like an old comic strip – thick ink outlines, flat retro
// colours and halftone-dot shading. The walking (legs, wagging tail, a
// little bounce) is done in CSS: see .ed-walker in
// components/Education/Education.css. Decorative, so hidden from screen readers.

import { useId } from 'react'

const INK = '#1d1a1b'
const COAT = '#e2a65a' // tan fur
const EAR = '#7a4a2a' // brown ears and patch
const CREAM = '#f6e7c8' // muzzle and chest
const RED = '#c8352e' // collar

// one leg: hangs from its top middle, so it can swing (a = one pair, b = the other)
function Leg({ x, pair, back }) {
  return (
    <g className={`ed-walker-leg ed-walker-leg--${pair}`}>
      <rect
        x={x}
        y="28"
        width="5"
        height="15"
        rx="2.5"
        fill={back ? '#c98d45' : COAT}
        stroke={INK}
        strokeWidth="1.6"
      />
      <ellipse cx={x + 3} cy="43" rx="3.6" ry="1.9" fill={INK} />
    </g>
  )
}

export default function Walker({ className = '' }) {
  const dots = useId().replace(/:/g, '')

  return (
    <svg
      className={`ed-walker ${className}`}
      viewBox="0 0 72 48"
      width="72"
      height="48"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* halftone dots, like old printed comics */}
        <pattern id={dots} width="2.4" height="2.4" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="0.62" fill={INK} />
        </pattern>
      </defs>

      <g className="ed-walker-body">
        {/* far legs (behind the body) */}
        <Leg x={19} pair="b" back />
        <Leg x={42} pair="a" back />

        {/* wagging tail */}
        <path
          className="ed-walker-tail"
          d="M15 20 Q9 17 10 9 Q13 14 17 16 Z"
          fill={COAT}
          stroke={INK}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* body */}
        <path
          d="M14 21 Q15 13 26 13 L42 13 Q50 13 50 21 Q50 31 41 31 L24 31 Q14 31 14 21 Z"
          fill={COAT}
          stroke={INK}
          strokeWidth="1.8"
        />
        {/* halftone shading on the belly */}
        <path
          d="M16 25 Q20 30 26 30 L40 30 Q47 30 48.5 25 Q44 28 30 27.5 Q20 27.5 16 25 Z"
          fill={`url(#${dots})`}
          opacity="0.55"
        />
        {/* a brown patch on the back */}
        <path d="M25 13.6 Q31 12 35 13.6 Q34 19 29 19 Q25 18.5 25 13.6 Z" fill={EAR} />

        {/* near legs (in front of the body) */}
        <Leg x={15} pair="a" />
        <Leg x={39} pair="b" />

        {/* head */}
        <g className="ed-walker-head">
          <circle cx="54" cy="13" r="9" fill={COAT} stroke={INK} strokeWidth="1.8" />
          {/* muzzle and nose */}
          <path
            d="M57 13.5 Q66 12 68.5 16 Q68 21 60 21.5 Q55.5 21 55.5 17.5 Z"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <ellipse cx="68" cy="15.2" rx="2.3" ry="1.8" fill={INK} />
          {/* little smile */}
          <path
            d="M61.5 19 Q63.5 20.2 65.5 18.8"
            stroke={INK}
            strokeWidth="1"
            fill="none"
            strokeLinecap="round"
          />
          {/* eye with a shine */}
          <circle cx="57.6" cy="10.4" r="1.6" fill={INK} />
          <circle cx="58.1" cy="9.9" r="0.5" fill="#fff" />
          {/* floppy ear */}
          <path
            d="M48 6.5 Q52 4 54 7.5 Q53 15 48.5 18 Q45.5 15 48 6.5 Z"
            fill={EAR}
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* halftone shading on the ear */}
          <path
            d="M47.6 11 Q49 15 48.5 18 Q46 15.5 47.6 11 Z"
            fill={`url(#${dots})`}
            opacity="0.6"
          />
        </g>

        {/* red collar with a gold tag */}
        <path
          d="M46 16 Q48.5 23 46.5 27"
          stroke={INK}
          strokeWidth="4.4"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M46 16 Q48.5 23 46.5 27"
          stroke={RED}
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="48.2" cy="25" r="1.7" fill="#e8b93a" stroke={INK} strokeWidth="1" />
      </g>
    </svg>
  )
}
