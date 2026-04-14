import { useState, useRef, useCallback } from 'react'

// Pointer-based drag/touch reveal slider.
// touch-action: none on the container prevents page scroll conflict during drag.
// setPointerCapture keeps tracking even if pointer leaves the element.

export default function BeforeAfter() {
  const [position, setPosition] = useState(50) // 0–100 %
  const containerRef = useRef(null)
  const dragging     = useRef(false)

  function clampPercent(clientX) {
    const rect = containerRef.current.getBoundingClientRect()
    const x    = Math.max(0, Math.min(clientX - rect.left, rect.width))
    return (x / rect.width) * 100
  }

  const onPointerDown = useCallback((e) => {
    e.preventDefault() // block browser's native image-drag behaviour
    e.currentTarget.setPointerCapture(e.pointerId)
    dragging.current = true
    setPosition(clampPercent(e.clientX))
  }, [])

  const onPointerMove = useCallback((e) => {
    if (!dragging.current) return
    setPosition(clampPercent(e.clientX))
  }, [])

  const onPointerUp = useCallback(() => {
    dragging.current = false
  }, [])

  return (
    <section className="bg-site-black py-20 md:py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">

        {/* Section label */}
        <p className="font-heading italic text-4xl md:text-5xl text-center text-ivory mb-12">
          Transformations
        </p>

        {/* ── Slider container ──────────────────────────────────────── */}
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden rounded-sm select-none cursor-col-resize"
          style={{ aspectRatio: '16/9', touchAction: 'none' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >

          {/* BEFORE layer — always visible behind the clip */}
          <div className="absolute inset-0 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=1200&q=80"
              alt="Before transformation"
              className="w-full h-full object-cover"
              width="900"
              height="506"
              loading="lazy"
              draggable="false"
            />
          </div>

          {/* AFTER layer — revealed left-to-right via clip-path */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=80"
              alt="After transformation"
              className="w-full h-full object-cover"
              width="900"
              height="506"
              loading="lazy"
              draggable="false"
            />
          </div>

          {/* Corner labels */}
          <span className="absolute top-4 left-4 font-body text-[10px] tracking-[0.3em] uppercase text-white/60 pointer-events-none">
            Before
          </span>
          <span className="absolute top-4 right-4 font-body text-[10px] tracking-[0.3em] uppercase text-white/60 pointer-events-none">
            After
          </span>

          {/* Gold divider line */}
          <div
            className="absolute top-0 bottom-0 w-px bg-gold pointer-events-none"
            style={{ left: `${position}%` }}
          />

          {/* Drag handle — 48px on mobile, 36px on desktop */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none flex items-center justify-center rounded-full border-2 border-gold bg-site-black/80 w-12 h-12 md:w-9 md:h-9"
            style={{ left: `${position}%` }}
          >
            <span className="text-gold text-xs leading-none select-none">↔</span>
          </div>

        </div>
      </div>
    </section>
  )
}
