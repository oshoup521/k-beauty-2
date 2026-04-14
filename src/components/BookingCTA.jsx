import { useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function BookingCTA({ onBookNow }) {
  const btnRef         = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  // ── Gold ripple from cursor / touch position ──────────────────────────
  function triggerRipple(clientX, clientY) {
    if (shouldReduceMotion) return
    const btn  = btnRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2
    const span = document.createElement('span')
    Object.assign(span.style, {
      position:     'absolute',
      width:        `${size}px`,
      height:       `${size}px`,
      left:         `${clientX - rect.left - size / 2}px`,
      top:          `${clientY - rect.top  - size / 2}px`,
      background:   'rgba(201, 169, 110, 0.35)',
      borderRadius: '50%',
      transform:    'scale(0)',
      animation:    'ctaRipple 0.6s ease-out forwards',
      pointerEvents:'none',
    })
    btn.appendChild(span)
    span.addEventListener('animationend', () => span.remove())
  }

  return (
    <section className="bg-site-black py-24 md:py-36 px-6 md:px-12">
      <style>{`
        @keyframes ctaRipple {
          to { transform: scale(1); opacity: 0; }
        }
      `}</style>

      <div className="max-w-2xl mx-auto text-center">
        <h2 className="font-heading text-4xl md:text-5xl text-gold mb-5 leading-tight">
          Ready for Your Transformation?
        </h2>

        <p className="font-body text-sm md:text-base text-ivory/50 mb-12 tracking-wide">
          Visit us in Lucknow or book your slot online — we're ready for you.
        </p>

        <button
          ref={btnRef}
          onClick={onBookNow}
          onMouseDown={(e) => triggerRipple(e.clientX, e.clientY)}
          onTouchStart={(e) => triggerRipple(e.touches[0].clientX, e.touches[0].clientY)}
          aria-label="Open booking"
          className="relative overflow-hidden font-body text-xs tracking-[0.2em] uppercase text-site-black bg-gold px-12 min-h-[56px] rounded-sm hover:bg-gold/90 active:scale-95 transition-colors duration-200"
        >
          Book Now
        </button>
      </div>
    </section>
  )
}
