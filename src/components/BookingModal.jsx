import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, Phone, MessageCircle, Clock, MapPin } from 'lucide-react'
import { useMobileDetect } from '../hooks/useMobileDetect'

// ── Replace these before launch ───────────────────────────────────────────
const PHONE        = '+91 99999 XXXXX'          // display text
const PHONE_HREF   = 'tel:+919999900000'         // actual tel: link
const WA_NUMBER    = '91XXXXXXXXXX'              // no spaces, no +
const CALENDLY_URL = ''                          // paste Calendly URL here to enable

const SERVICES = [
  'Hair Cut & Styling',
  'Hair Colour & Highlights',
  'Bridal Makeup',
  'Facial & Skin Care',
  'Nail Art & Extensions',
  'Mehendi Design',
]

export default function BookingModal({ isOpen, onClose }) {
  const { isMobile }       = useMobileDetect()
  const shouldReduceMotion = useReducedMotion()

  const hasCalendly = CALENDLY_URL.startsWith('https://calendly.com/')

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Backdrop ──────────────────────────────────────────────── */}
          <motion.div
            key="booking-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-[4px]"
          />

          {/* ── Modal card ────────────────────────────────────────────── */}
          <motion.div
            key="booking-modal"
            initial={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.96 }}
            animate={isMobile ? { y: 0 }      : { opacity: 1, scale: 1 }}
            exit={isMobile   ? { y: '100%' }  : { opacity: 0, scale: 0.96 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.32, 0.72, 0, 1] }}
            className={[
              'fixed z-[90]',
              'bg-[#0d0d0d] border border-gold/20',
              isMobile
                ? 'bottom-0 left-0 right-0 rounded-t-2xl overflow-y-auto max-h-[92dvh]'
                : 'inset-0 m-auto w-full max-w-[440px] rounded-2xl h-fit overflow-hidden',
            ].join(' ')}
          >
            {/* Drag handle — mobile only */}
            {isMobile && (
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full bg-ivory/20" />
              </div>
            )}
            {/* Close — absolute so it doesn't add to layout height */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 w-10 h-10 flex items-center justify-center text-ivory/40 hover:text-gold transition-colors duration-200"
            >
              <X size={18} strokeWidth={1.5} />
            </button>

            {/* Content */}
            <div className="px-7 pt-7 pb-6 flex flex-col gap-4">

              {/* Heading */}
              <div className="pr-8">
                <p className="font-body text-[10px] tracking-[0.3em] uppercase text-gold mb-1">
                  Book an Appointment
                </p>
                <h2 className="font-heading text-[1.75rem] text-ivory leading-tight">
                  Let's Make You Beautiful
                </h2>
                <p className="font-body text-[13px] text-ivory/50 mt-1 leading-snug">
                  Reach out via WhatsApp or call us directly — we'll confirm your slot within minutes.
                </p>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col gap-2">
                {/* WhatsApp — primary */}
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=Hi%20K's%20Beauty!%20I'd%20like%20to%20book%20an%20appointment.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-gold text-site-black font-body text-xs tracking-[0.18em] uppercase min-h-[46px] rounded-sm hover:bg-gold/90 active:scale-[0.98] transition-all duration-200"
                >
                  <MessageCircle size={15} strokeWidth={2} />
                  Book via WhatsApp
                </a>

                {/* Call */}
                <a
                  href={PHONE_HREF}
                  className="flex items-center justify-center gap-3 border border-gold/30 text-ivory font-body text-xs tracking-[0.18em] uppercase min-h-[46px] rounded-sm hover:border-gold hover:text-gold active:scale-[0.98] transition-all duration-200"
                >
                  <Phone size={15} strokeWidth={1.5} />
                  Call {PHONE}
                </a>

                {/* Calendly — shown only when URL is configured */}
                {hasCalendly && (
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 border border-ivory/10 text-ivory/50 font-body text-xs tracking-[0.18em] uppercase min-h-[46px] rounded-sm hover:border-gold/30 hover:text-ivory/70 active:scale-[0.98] transition-all duration-200"
                  >
                    <Clock size={15} strokeWidth={1.5} />
                    Schedule Online
                  </a>
                )}
              </div>

              {/* Services quick list */}
              <div>
                <p className="font-body text-[10px] tracking-[0.25em] uppercase text-ivory/30 mb-2">
                  Available Services
                </p>
                <div className="grid grid-cols-2 gap-y-1.5 gap-x-2">
                  {SERVICES.map((s) => (
                    <div key={s} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-gold shrink-0" />
                      <span className="font-body text-xs text-ivory/55">{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Address + hours */}
              <div className="border-t border-gold/10 pt-3 flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <MapPin size={13} strokeWidth={1.5} className="text-gold shrink-0" />
                  <p className="font-body text-xs text-ivory/45">
                    Lucknow, Uttar Pradesh — 226001
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={13} strokeWidth={1.5} className="text-gold mt-0.5 shrink-0" />
                  <p className="font-body text-xs text-ivory/45 leading-relaxed">
                    Mon – Sat: 10:00 AM – 8:00 PM · Sun: 11:00 AM – 6:00 PM
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
