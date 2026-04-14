import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useMobileDetect } from '../hooks/useMobileDetect'

const NAV_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery',  href: '#gallery' },
  { label: 'About',    href: '#about' },
]

// onBookNow: passed down from App.jsx to trigger BookingModal (wired in Step 14)
export default function Navbar({ onBookNow }) {
  const { isMobile }          = useMobileDetect()
  const { scrollY }           = useScroll()
  const shouldReduceMotion    = useReducedMotion()
  const [scrolled, setScrolled]     = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Track scroll position via framer-motion's scrollY MotionValue
  useEffect(() => {
    const unsub = scrollY.on('change', (y) => setScrolled(y > 80))
    return unsub
  }, [scrollY])

  // Always drive backgroundColor via framer-motion to avoid stale inline styles
  // when isMobile flips from false → true after mount.
  const navAnimate = shouldReduceMotion
    ? {}
    : isMobile
      ? {
          backgroundColor:   '#0A0A0A',
          backdropFilter:    'blur(0px)',
          borderBottomColor: 'rgba(201,169,110,0.1)',
        }
      : {
          backgroundColor:   scrolled ? 'rgba(10,10,10,0.85)' : 'rgba(10,10,10,0)',
          backdropFilter:    scrolled ? 'blur(16px)'           : 'blur(0px)',
          borderBottomColor: scrolled ? 'rgba(201,169,110,0.2)' : 'rgba(201,169,110,0)',
        }

  function closeDrawer() { setDrawerOpen(false) }

  return (
    <>
      {/* ── Navbar bar ─────────────────────────────────────────────────── */}
      <motion.nav
        animate={navAnimate}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 h-16 flex items-center justify-between border-b border-b-[0.5px]"
      >
        {/* Logo — left */}
        <a
          href="#home"
          className="font-heading text-2xl md:text-3xl text-gold tracking-[0.2em] select-none"
          style={{ textShadow: '0 2px 12px rgba(0,0,0,0.6)' }}
        >
          K's Beauty
        </a>

        {/* Desktop: centred nav links */}
        {!isMobile && (
          <ul className="flex gap-8 items-center absolute left-1/2 -translate-x-1/2">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="font-body text-sm text-white hover:text-gold transition-colors duration-200 tracking-wide"
                  style={{ textShadow: '0 1px 6px rgba(0,0,0,0.7)' }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* Desktop: Book Now CTA — right */}
        {!isMobile && (
          <button
            onClick={onBookNow}
            className="font-body text-[11px] tracking-[0.18em] uppercase text-site-black bg-gold px-5 min-h-[48px] rounded-sm hover:bg-gold/90 active:scale-95 transition-all duration-200"
          >
            Book Now
          </button>
        )}

        {/* Mobile: hamburger — right */}
        {isMobile && (
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            className="flex items-center justify-center w-12 h-12 text-gold"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        )}
      </motion.nav>

      {/* ── Mobile full-screen drawer ───────────────────────────────────── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop — tap to close */}
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2 }}
              onClick={closeDrawer}
              className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm"
            />

            {/* Drawer panel — slides in from right */}
            <motion.div
              key="drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'tween', duration: 0.3, ease: 'easeOut' }
              }
              className="fixed top-0 right-0 bottom-0 z-[70] w-full bg-site-black flex flex-col px-8 pt-6 pb-10"
            >
              {/* Close button — top-right */}
              <div className="flex justify-end">
                <button
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  className="flex items-center justify-center w-12 h-12 text-gold"
                >
                  <X size={22} strokeWidth={1.5} />
                </button>
              </div>

              {/* Nav links — stacked, 56px min tap targets */}
              <nav className="flex flex-col mt-10 gap-1">
                {NAV_LINKS.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    onClick={closeDrawer}
                    className="font-heading text-[2rem] leading-none text-ivory/80 hover:text-gold transition-colors duration-200 flex items-center min-h-[56px]"
                  >
                    {label}
                  </a>
                ))}
              </nav>

              {/* Book Now — pinned to bottom of drawer */}
              <div className="mt-auto">
                <button
                  onClick={() => { closeDrawer(); onBookNow?.() }}
                  className="w-full font-body text-[11px] tracking-[0.18em] uppercase text-site-black bg-gold min-h-[56px] rounded-sm hover:bg-gold/90 active:scale-95 transition-all duration-200"
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
