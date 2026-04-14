import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMobileDetect } from '../hooks/useMobileDetect'

// viewBox coordinate space
const VB_W = 1440
const VB_H = 900

// Spring config per spec
const SC = { stiffness: 80, damping: 15 }

// Strand path builder — single cubic bezier, top→bottom
// cp offsets create natural S-curve / gentle wave per strand
function buildPath(x, c1, c2, c3) {
  return `M ${x} 0 C ${x + c1} 300 ${x + c2} 600 ${x + c3} 900`
}

// 14 desktop strands spread across 1440px, varied control points
const DESKTOP_STRANDS = [
  { x: 65,   c: [-8,  12,  -5] },
  { x: 160,  c: [10,  -8,   6] },
  { x: 250,  c: [-12,  5,  -8] },
  { x: 345,  c: [6,  -10,   4] },
  { x: 435,  c: [-5,   8, -12] },
  { x: 525,  c: [9,   -6,   8] },
  { x: 620,  c: [-7,  11,  -4] },
  { x: 720,  c: [5,   -9,   6] },
  { x: 815,  c: [-10,  7,  -8] },
  { x: 910,  c: [8,   -5,  10] },
  { x: 1000, c: [-6,   9,  -5] },
  { x: 1095, c: [11,  -7,   6] },
  { x: 1190, c: [-8,   6, -10] },
  { x: 1295, c: [5,   -8,   7] },
]

// 6 mobile strands — CSS ambient sway, no interaction
const MOBILE_STRANDS = [
  { x: 120,  c: [-8,  12,  -5], delay: '0s'    },
  { x: 340,  c: [10,  -8,   6], delay: '0.42s' },
  { x: 540,  c: [-6,   9,  -5], delay: '0.85s' },
  { x: 720,  c: [5,   -9,   6], delay: '1.3s'  },
  { x: 900,  c: [-10,  7,  -8], delay: '1.75s' },
  { x: 1120, c: [8,   -5,  10], delay: '2.2s'  },
]

const STRAND_PROPS = {
  stroke: '#C9A96E',
  strokeOpacity: 0.2,
  strokeWidth: 0.6,
  fill: 'none',
}

export default function HairStrands() {
  const { isMobile } = useMobileDetect()

  // ── 14 motion values + springs (hooks must be called unconditionally) ──
  const mv0  = useMotionValue(0); const sp0  = useSpring(mv0,  SC)
  const mv1  = useMotionValue(0); const sp1  = useSpring(mv1,  SC)
  const mv2  = useMotionValue(0); const sp2  = useSpring(mv2,  SC)
  const mv3  = useMotionValue(0); const sp3  = useSpring(mv3,  SC)
  const mv4  = useMotionValue(0); const sp4  = useSpring(mv4,  SC)
  const mv5  = useMotionValue(0); const sp5  = useSpring(mv5,  SC)
  const mv6  = useMotionValue(0); const sp6  = useSpring(mv6,  SC)
  const mv7  = useMotionValue(0); const sp7  = useSpring(mv7,  SC)
  const mv8  = useMotionValue(0); const sp8  = useSpring(mv8,  SC)
  const mv9  = useMotionValue(0); const sp9  = useSpring(mv9,  SC)
  const mv10 = useMotionValue(0); const sp10 = useSpring(mv10, SC)
  const mv11 = useMotionValue(0); const sp11 = useSpring(mv11, SC)
  const mv12 = useMotionValue(0); const sp12 = useSpring(mv12, SC)
  const mv13 = useMotionValue(0); const sp13 = useSpring(mv13, SC)

  const motionVals = [mv0, mv1, mv2, mv3, mv4, mv5, mv6, mv7, mv8, mv9, mv10, mv11, mv12, mv13]
  const springs    = [sp0, sp1, sp2, sp3, sp4, sp5, sp6, sp7, sp8, sp9, sp10, sp11, sp12, sp13]

  useEffect(() => {
    if (isMobile) return

    function onMouseMove(e) {
      DESKTOP_STRANDS.forEach((strand, i) => {
        // Convert strand's viewBox x to screen x for proximity check
        const screenX = (strand.x / VB_W) * window.innerWidth
        const dx = e.clientX - screenX
        // Within 90px → sway proportional to distance; outside → spring back to 0
        motionVals[i].set(Math.abs(dx) < 90 ? -(dx / 90) * 15 : 0)
      })
    }

    function onMouseLeave() {
      motionVals.forEach((mv) => mv.set(0))
    }

    window.addEventListener('mousemove',  onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)
    return () => {
      window.removeEventListener('mousemove',  onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [isMobile])

  return (
    <>
      {/* Mobile: CSS keyframe sway — injected here, removed when component unmounts */}
      {isMobile && (
        <style>{`
          @keyframes hairSway {
            from { transform: translateX(-4px); }
            to   { transform: translateX(4px);  }
          }
          .hair-sway {
            animation: hairSway 3s ease-in-out infinite alternate;
          }
        `}</style>
      )}

      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {isMobile
          ? MOBILE_STRANDS.map((strand, i) => (
              <g
                key={i}
                className="hair-sway"
                style={{ animationDelay: strand.delay }}
              >
                <path
                  d={buildPath(strand.x, ...strand.c)}
                  {...STRAND_PROPS}
                />
              </g>
            ))
          : DESKTOP_STRANDS.map((strand, i) => (
              <motion.g key={i} style={{ x: springs[i] }}>
                <path
                  d={buildPath(strand.x, ...strand.c)}
                  {...STRAND_PROPS}
                />
              </motion.g>
            ))
        }
      </svg>
    </>
  )
}
