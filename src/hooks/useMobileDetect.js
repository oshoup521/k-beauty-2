import { useState, useEffect } from 'react'

// SSR-safe mobile detection via matchMedia.
// Listens for resize so it updates if the user rotates device or resizes window.
// Breakpoint: 768px (matches Tailwind's `md:` breakpoint).
export function useMobileDetect() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')

    const handler = (e) => setIsMobile(e.matches)

    // Set initial value after mount (SSR-safe)
    setIsMobile(mq.matches)

    // Modern browsers support addEventListener on MediaQueryList
    mq.addEventListener('change', handler)

    return () => mq.removeEventListener('change', handler)
  }, [])

  return { isMobile }
}
