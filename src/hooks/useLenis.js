import { useEffect } from 'react'
import Lenis from 'lenis'
import { useMobileDetect } from './useMobileDetect'

// Initialises Lenis smooth scroll on desktop only.
// On mobile, returns immediately — native scroll is used instead.
// Syncs Lenis with framer-motion's scroll tracking via the RAF loop.
export function useLenis() {
  const { isMobile } = useMobileDetect()

  useEffect(() => {
    // Never initialise Lenis on mobile — causes battery drain and jank
    if (isMobile) return

    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.4,
      smoothWheel: true,
    })

    // Drive Lenis via requestAnimationFrame.
    // framer-motion's useScroll reads from window scroll events which
    // Lenis dispatches during its raf tick, so no extra sync is needed.
    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [isMobile])
}
