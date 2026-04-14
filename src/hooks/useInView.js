import { useRef, useState, useEffect } from 'react'

// Reusable IntersectionObserver hook.
// Once inView flips to true it stays true — does not re-trigger on scroll out.
// Attach the returned ref to the element you want to observe.
export function useInView({ threshold = 0.4 } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          // One-shot: stop observing once triggered
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}
