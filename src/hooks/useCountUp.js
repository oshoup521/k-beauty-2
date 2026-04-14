import { useRef, useState, useEffect } from 'react'

// Counts from 0 to `target` over `duration` ms using requestAnimationFrame.
// Triggered once when the element enters the viewport (IntersectionObserver).
// Returns { ref, count } — attach ref to the element you want to trigger on.
export function useCountUp({ target, duration = 1800 }) {
  const ref = useRef(null)
  const [count, setCount] = useState(0)
  const hasStarted = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true
          observer.unobserve(el)
          startCount()
        }
      },
      { threshold: 0.4 }
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [target, duration])

  function startCount() {
    const startTime = performance.now()

    function tick(now) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease-out: decelerates toward the end
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))

      if (progress < 1) {
        requestAnimationFrame(tick)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(tick)
  }

  return { ref, count }
}
