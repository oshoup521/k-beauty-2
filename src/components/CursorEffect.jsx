import { useEffect, useRef } from 'react'
import { useMobileDetect } from '../hooks/useMobileDetect'

// Dot is 6px solid gold; ring is 20px transparent with 1.5px gold border.
// All mouse-position state lives in refs — never useState.
// Dot updates synchronously on mousemove (no RAF lag).
// Ring lerps toward dot inside a RAF loop.
// Hover state is CSS-class-only — no JS style mutations.

const DOT_HALF  = 3   // half of 6px dot
const RING_HALF = 10  // half of 20px ring
const LERP      = 0.12

export default function CursorEffect() {
  const { isMobile } = useMobileDetect()

  const dotRef    = useRef(null)
  const ringRef   = useRef(null)
  const mouse     = useRef({ x: 0, y: 0 })
  const ringPos   = useRef({ x: 0, y: 0 })
  const isMounted = useRef(false)
  const rafId     = useRef(null)

  useEffect(() => {
    // Desktop only — bail out on mobile without touching the DOM
    if (isMobile) return

    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    isMounted.current = true

    // ── Dot: synchronous update on every mousemove ──────────────────────
    function onMouseMove(e) {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
      dot.style.transform = `translate(${e.clientX - DOT_HALF}px, ${e.clientY - DOT_HALF}px)`
    }

    // ── Hover detection: CSS class only, no JS style mutations ──────────
    function onMouseOver(e) {
      if (e.target.closest('a, button, [data-cursor="pointer"]')) {
        ring.classList.add('cursor-hover')
      }
    }

    function onMouseOut(e) {
      if (e.target.closest('a, button, [data-cursor="pointer"]')) {
        ring.classList.remove('cursor-hover')
      }
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout',  onMouseOut)

    // ── Ring: lerp in RAF loop ───────────────────────────────────────────
    function animate() {
      if (!isMounted.current) return

      ringPos.current.x += (mouse.current.x - ringPos.current.x) * LERP
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * LERP

      ring.style.transform = `translate(${ringPos.current.x - RING_HALF}px, ${ringPos.current.y - RING_HALF}px)`

      rafId.current = requestAnimationFrame(animate)
    }

    rafId.current = requestAnimationFrame(animate)

    return () => {
      isMounted.current = false
      cancelAnimationFrame(rafId.current)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout',  onMouseOut)
    }
  }, [isMobile])

  // Return null on mobile — nothing renders, style tag is also removed
  if (isMobile) return null

  return (
    <>
      {/*
        Style tag injected by this component.
        – body cursor:none hides the system cursor
        – iframe cursor:auto restores it inside Calendly / any embed
        – .cursor-ring transitions only non-transform properties (spec rule)
        – .cursor-hover enlarges ring + adds translucent gold fill
      */}
      <style>{`
        body { cursor: none; }
        a, button, [role="button"], input, select, textarea, label,
        [data-cursor="pointer"] {
          cursor: none !important;
        }
        iframe, iframe * { cursor: auto !important; }

        .cursor-ring {
          width: 20px;
          height: 20px;
          border: 1.5px solid #C9A96E;
          border-radius: 50%;
          background: transparent;
          transition:
            width       0.25s ease,
            height      0.25s ease,
            background  0.25s ease,
            border-radius 0.25s ease;
        }

        .cursor-ring.cursor-hover {
          width: 40px;
          height: 40px;
          background: rgba(201, 169, 110, 0.18);
        }
      `}</style>

      {/* Dot — 6px solid gold circle */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none will-change-transform rounded-full bg-gold"
        style={{ width: 6, height: 6 }}
      />

      {/* Ring — 20px transparent circle with gold border, lerps behind dot */}
      <div
        ref={ringRef}
        className="cursor-ring fixed top-0 left-0 z-[9999] pointer-events-none will-change-transform"
      />
    </>
  )
}
