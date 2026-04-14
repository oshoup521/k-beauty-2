import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useMobileDetect } from '../hooks/useMobileDetect'

const REVIEWS = [
  {
    quote:
      "K's Beauty transformed my look completely for my wedding. Kanchan is an artist — every detail was perfect. I've never felt more beautiful.",
    name:    'Priya Sharma',
    service: 'Bridal Makeup',
    stars:   5,
  },
  {
    quote:
      'The hair spa treatment was absolutely divine. My hair feels so healthy and the ambiance is so relaxing. Best salon in Lucknow, hands down!',
    name:    'Neha Gupta',
    service: 'Hair Spa & Treatment',
    stars:   5,
  },
  {
    quote:
      "I've been coming here for my facials for over two years. The results speak for themselves — my skin has never looked better. Highly recommend!",
    name:    'Anjali Verma',
    service: 'Facial & Skin Care',
    stars:   5,
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-gold text-base" aria-hidden="true">★</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const { isMobile }       = useMobileDetect()
  const shouldReduceMotion = useReducedMotion()
  const [active, setActive]  = useState(0)
  const isPaused   = useRef(false)
  const touchStart = useRef(0)

  // ── Auto-rotate every 5 s ─────────────────────────────────────────────
  useEffect(() => {
    const id = setInterval(() => {
      if (!isPaused.current) {
        setActive((prev) => (prev + 1) % REVIEWS.length)
      }
    }, 5000)
    return () => clearInterval(id)
  }, [])

  const next = useCallback(() => setActive((p) => (p + 1) % REVIEWS.length), [])
  const prev = useCallback(() => setActive((p) => (p - 1 + REVIEWS.length) % REVIEWS.length), [])

  // ── Mobile swipe ─────────────────────────────────────────────────────
  function onTouchStart(e) {
    isPaused.current = true
    touchStart.current = e.touches[0].clientX
  }
  function onTouchEnd(e) {
    const delta = touchStart.current - e.changedTouches[0].clientX
    if (Math.abs(delta) > 50) delta > 0 ? next() : prev()
    isPaused.current = false
  }

  const variants = {
    enter:  { opacity: 0, x: 40 },
    center: { opacity: 1, x: 0  },
    exit:   { opacity: 0, x: -40 },
  }

  return (
    <section className="bg-site-black py-20 md:py-32 px-6 md:px-12">
      <div className="max-w-3xl mx-auto">

        <h2 className="font-heading text-4xl md:text-5xl text-ivory text-center mb-14">
          What Our Clients Say
        </h2>

        {/* ── Carousel ─────────────────────────────────────────────── */}
        <div
          className="relative overflow-hidden"
          onMouseEnter={() => { if (!isMobile) isPaused.current = true  }}
          onMouseLeave={() => { if (!isMobile) isPaused.current = false }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              variants={shouldReduceMotion ? {} : variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="p-8 rounded-2xl border border-[rgba(201,169,110,0.25)] bg-[rgba(201,169,110,0.07)] backdrop-blur-[12px]"
            >
              <Stars count={REVIEWS[active].stars} />

              <p className="font-body text-sm md:text-base text-ivory/70 leading-relaxed mt-4 mb-6">
                "{REVIEWS[active].quote}"
              </p>

              <div>
                <p className="font-heading text-lg text-ivory">
                  {REVIEWS[active].name}
                </p>
                <p className="font-body text-xs text-gold tracking-wide mt-0.5">
                  {REVIEWS[active].service}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Dot indicators ──────────────────────────────────────── */}
        <div className="flex justify-center gap-2 mt-8">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Go to review ${i + 1}`}
              className={[
                'w-2 h-2 rounded-full transition-all duration-300',
                i === active ? 'bg-gold scale-125' : 'bg-ivory/20',
              ].join(' ')}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
