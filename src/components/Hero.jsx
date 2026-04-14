import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { useMobileDetect } from '../hooks/useMobileDetect'
import HairStrands from './HairStrands'

const HEADING = 'Where Beauty Meets Luxury'
const TAGLINE  = "K's Beauty Salon, Lucknow"

// ── Animation variants ───────────────────────────────────────────────────

// Desktop: stagger individual characters
const desktopContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.3 } },
}
const charVariant = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
}

// Mobile: stagger whole words
const mobileContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
}
const wordVariant = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Hero() {
  const { isMobile }       = useMobileDetect()
  const shouldReduceMotion = useReducedMotion()
  const heroRef            = useRef(null)

  // Parallax scroll — desktop only
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  // Approximate heading animation duration → used to delay the tagline
  const words = HEADING.split(' ')
  const chars = HEADING.split('')
  const headingDuration = isMobile
    ? words.length * 0.15 + 0.8   // stagger × words + individual duration
    : chars.length * 0.04 + 0.8

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-screen overflow-hidden bg-site-black"
    >
      {/* ── Background image with desktop-only parallax ─────────────────── */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          /*
           * Replace this gradient with the real hero image before launch:
           * backgroundImage: 'url(YOUR_HERO_IMAGE_URL)',
           */
          backgroundImage:
            'url(https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=80)',
          y:     (!isMobile && !shouldReduceMotion) ? bgY : 0,
          scale: 1.1,
        }}
      />

      {/* ── Base dark overlay — brings the whole image down uniformly ───── */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-black/50" />

      {/* ── Top scrim — extra darkness for the navbar zone ──────────────── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, transparent 38%)' }}
      />

      {/* ── Bottom fade-to-black gradient ───────────────────────────────── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'linear-gradient(to top, #0A0A0A 0%, transparent 60%)' }}
      />

      {/* ── HairStrands overlay ─────────────────────────────────────────── */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        <HairStrands />
      </div>

      {/* ── Main content ────────────────────────────────────────────────── */}
      <div className="relative z-[3] h-full flex flex-col items-center justify-center px-6 text-center">

        {isMobile ? (
          // Mobile: animate whole words to avoid jank on lower-end Androids
          <motion.h1
            variants={mobileContainer}
            initial={shouldReduceMotion ? 'visible' : 'hidden'}
            animate="visible"
            className="font-heading text-4xl sm:text-5xl text-ivory leading-[1.15] mb-6 flex flex-wrap justify-center gap-x-[0.35em]"
            style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}
          >
            {words.map((word, i) => (
              <motion.span key={i} variants={wordVariant} className="inline-block">
                {word}
              </motion.span>
            ))}
          </motion.h1>
        ) : (
          // Desktop: animate individual characters
          <motion.h1
            variants={desktopContainer}
            initial={shouldReduceMotion ? 'visible' : 'hidden'}
            animate="visible"
            className="font-heading text-6xl lg:text-7xl text-ivory leading-[1.1] mb-6 flex flex-wrap justify-center"
            style={{ textShadow: '0 2px 24px rgba(0,0,0,0.85)' }}
            aria-label={HEADING}
          >
            {chars.map((char, i) => (
              <motion.span
                key={i}
                variants={charVariant}
                // Spaces rendered as non-breaking space with natural letter width
                className={char === ' ' ? 'inline-block w-[0.3em]' : 'inline-block'}
                aria-hidden="true"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </motion.h1>
        )}

        {/* Tagline — fades in after heading animation completes */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: shouldReduceMotion ? 0 : headingDuration + 0.3,
          }}
          className="font-body text-xs md:text-sm text-ivory/80 tracking-[0.3em] uppercase"
          style={{ textShadow: '0 1px 10px rgba(0,0,0,0.9)' }}
        >
          {TAGLINE}
        </motion.p>
      </div>

      {/* ── Scroll indicator ────────────────────────────────────────────── */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: shouldReduceMotion ? 0 : headingDuration + 1,
          duration: 0.6,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[3] flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-body text-[10px] tracking-[0.35em] uppercase text-ivory/35">
          Scroll
        </span>

        {/* Gold line pulses 40px → 70px → 40px */}
        <motion.div
          className="w-px bg-gold origin-top"
          animate={
            shouldReduceMotion
              ? { height: 40 }
              : { height: [40, 70, 40] }
          }
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>
    </section>
  )
}
