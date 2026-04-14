import { motion, useReducedMotion } from 'framer-motion'
import { Scissors, Palette, Sparkles, Crown, Star, Feather, Flower2, Droplets } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { useMobileDetect } from '../hooks/useMobileDetect'
import ServiceCard from './ServiceCard'

const SERVICES = [
  { icon: Scissors, name: 'Hair Cut & Styling',      price: '₹299 onwards' },
  { icon: Palette,  name: 'Hair Color & Highlights', price: '₹799 onwards' },
  { icon: Sparkles, name: 'Facial & Skin Care',      price: '₹499 onwards' },
  { icon: Crown,    name: 'Bridal Makeup',           price: '₹2999 onwards' },
  { icon: Star,     name: 'Nail Art & Extensions',   price: '₹399 onwards' },
  { icon: Feather,  name: 'Waxing & Threading',      price: '₹99 onwards' },
  { icon: Flower2,  name: 'Mehendi Design',          price: '₹299 onwards' },
  { icon: Droplets, name: 'Hair Spa & Treatment',    price: '₹599 onwards' },
]

const HEADING = 'Our Services'

export default function Services() {
  const { isMobile }      = useMobileDetect()
  const shouldReduceMotion = useReducedMotion()
  const { ref, inView }   = useInView({ threshold: 0.4 })

  const animate = shouldReduceMotion || inView ? 'visible' : 'hidden'

  // ── Desktop: per-character kinetic heading ────────────────────────────
  // Odd-indexed chars enter from y: -30, even from y: 30; all shift to gold
  const desktopContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.05 } },
  }
  function charVariant(i) {
    return {
      hidden:  { opacity: 0, y: i % 2 === 0 ? -30 : 30, color: '#555555' },
      visible: {
        opacity: 1, y: 0, color: '#C9A96E',
        transition: { duration: 0.5, ease: 'easeOut' },
      },
    }
  }

  // ── Mobile: per-word heading ──────────────────────────────────────────
  const mobileContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  }
  const wordVariant = {
    hidden:  { opacity: 0, y: 20, color: '#555555' },
    visible: {
      opacity: 1, y: 0, color: '#C9A96E',
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  const words = HEADING.split(' ')
  const chars = HEADING.split('')

  return (
    <section id="services" className="bg-site-black py-20 md:py-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">

        {/* ── Kinetic heading ─────────────────────────────────────────── */}
        <div ref={ref} className="flex justify-center mb-14">
          {isMobile ? (
            <motion.h2
              variants={mobileContainer}
              initial="hidden"
              animate={animate}
              className="font-heading text-4xl flex gap-3"
            >
              {words.map((word, i) => (
                <motion.span key={i} variants={wordVariant}>
                  {word}
                </motion.span>
              ))}
            </motion.h2>
          ) : (
            <motion.h2
              variants={desktopContainer}
              initial="hidden"
              animate={animate}
              className="font-heading text-5xl lg:text-6xl flex"
              aria-label={HEADING}
            >
              {chars.map((char, i) => (
                <motion.span
                  key={i}
                  variants={charVariant(i)}
                  className={char === ' ' ? 'inline-block w-[0.3em]' : 'inline-block'}
                  aria-hidden="true"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.h2>
          )}
        </div>

        {/* ── Cards grid: 1 col → 2 col → 3 col ──────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => (
            <ServiceCard key={service.name} {...service} />
          ))}
        </div>

      </div>
    </section>
  )
}
