import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { useCountUp } from '../hooks/useCountUp'

function StatCounter({ target, label, isStatic = false }) {
  const { ref, count } = useCountUp({ target: isStatic ? 0 : target, duration: 1800 })
  return (
    <div ref={ref} className="text-center">
      <p className="font-heading text-4xl text-gold leading-none">
        {isStatic ? 'All' : `${count}+`}
      </p>
      <p className="font-body text-[10px] tracking-[0.2em] uppercase text-ivory/40 mt-1">
        {label}
      </p>
    </div>
  )
}

export default function About() {
  const shouldReduceMotion        = useReducedMotion()
  const { ref, inView }           = useInView({ threshold: 0.2 })

  const visible = shouldReduceMotion || inView

  return (
    <section id="about" ref={ref} className="bg-site-black py-20 md:py-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-center">

          {/* ── Image — full width on mobile, half on desktop ─────────── */}
          <motion.div
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div
              className="w-full rounded-sm overflow-hidden"
              style={{ aspectRatio: '3/4' }}
            >
              <img
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80"
                alt="Kanchan — founder of K's Beauty Salon"
                className="w-full h-full object-cover"
                width="600"
                height="800"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* ── Text ───────────────────────────────────────────────────── */}
          <motion.div
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: 30 }}
            animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          >
            <h2 className="font-heading text-4xl md:text-5xl text-ivory mb-6">
              Meet Kanchan
            </h2>

            <p className="font-body text-sm md:text-base text-ivory/60 leading-relaxed mb-12">
              With over 8 years of experience in beauty and wellness, Kanchan has built K's Beauty
              Salon as Lucknow's most trusted destination for luxury care. Every service is crafted
              with precision, warmth, and a deep love for the art of beauty.
            </p>

            {/* Stat counters — useCountUp triggers each on viewport entry */}
            <div className="grid grid-cols-3 gap-4">
              <StatCounter target={500} label="Happy Clients"    />
              <StatCounter target={8}   label="Years Experience" />
              <StatCounter             label="Services" isStatic />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
