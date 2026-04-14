import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useMobileDetect } from '../hooks/useMobileDetect'

const BASE = 'https://images.unsplash.com/photo-'
const ITEMS = [
  { id: 1, h: 'h-64', alt: 'Salon interior',       src: `${BASE}1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=600&q=80`,  full: `${BASE}1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=90` },
  { id: 2, h: 'h-52', alt: 'Nail art design',       src: `${BASE}1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80`,  full: `${BASE}1604654894610-df63bc536371?auto=format&fit=crop&w=1400&q=90` },
  { id: 3, h: 'h-80', alt: 'Spa treatment',         src: `${BASE}1600334129128-685c5582fd35?auto=format&fit=crop&w=600&q=80`,  full: `${BASE}1600334129128-685c5582fd35?auto=format&fit=crop&w=1400&q=90` },
  { id: 4, h: 'h-56', alt: 'Makeup brushes',        src: `${BASE}1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80`,  full: `${BASE}1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1400&q=90` },
  { id: 5, h: 'h-72', alt: 'Colourful nail art',    src: `${BASE}1571290274554-6a2eaa771e5f?auto=format&fit=crop&w=600&q=80`,  full: `${BASE}1571290274554-6a2eaa771e5f?auto=format&fit=crop&w=1400&q=90` },
  { id: 6, h: 'h-48', alt: 'Makeup vanity',         src: `${BASE}1500840216050-6ffa99d75160?auto=format&fit=crop&w=600&q=80`,  full: `${BASE}1500840216050-6ffa99d75160?auto=format&fit=crop&w=1400&q=90` },
  { id: 7, h: 'h-64', alt: 'Salon stylist team',    src: `${BASE}1559599101-f09722fb4948?auto=format&fit=crop&w=600&q=80`,  full: `${BASE}1559599101-f09722fb4948?auto=format&fit=crop&w=1400&q=90` },
  { id: 8, h: 'h-56', alt: 'Hair styling tools',    src: `${BASE}1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=600&q=80`,  full: `${BASE}1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1400&q=90` },
  { id: 9, h: 'h-80', alt: 'Hair styling portrait', src: `${BASE}1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80`,  full: `${BASE}1580489944761-15a19d654956?auto=format&fit=crop&w=1400&q=90` },
]

// ── Lightbox ──────────────────────────────────────────────────────────────
function Lightbox({ index, onClose, onPrev, onNext }) {
  const item = ITEMS[index]

  // Keyboard navigation
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape')     onClose()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft')  onPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNext, onPrev])

  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <motion.div
      key="lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 w-12 h-12 flex items-center justify-center text-ivory/60 hover:text-gold transition-colors"
      >
        <X size={22} strokeWidth={1.5} />
      </button>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev() }}
        aria-label="Previous image"
        className="absolute left-3 md:left-6 z-10 w-12 h-12 flex items-center justify-center text-ivory/60 hover:text-gold transition-colors"
      >
        <ChevronLeft size={28} strokeWidth={1.5} />
      </button>

      {/* Image — stop propagation so clicking the image itself doesn't close */}
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        className="relative max-w-[90vw] max-h-[85vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.full}
          alt={item.alt}
          className="max-w-full max-h-[85vh] object-contain rounded-sm shadow-2xl"
          draggable="false"
        />
        {/* Caption */}
        <p className="absolute bottom-0 left-0 right-0 text-center font-body text-[10px] tracking-[0.25em] uppercase text-ivory/40 py-3">
          {item.alt}
        </p>
      </motion.div>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext() }}
        aria-label="Next image"
        className="absolute right-3 md:right-6 z-10 w-12 h-12 flex items-center justify-center text-ivory/60 hover:text-gold transition-colors"
      >
        <ChevronRight size={28} strokeWidth={1.5} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
        {ITEMS.map((_, i) => (
          <div
            key={i}
            className={`rounded-full transition-all duration-300 ${
              i === index ? 'w-4 h-1.5 bg-gold' : 'w-1.5 h-1.5 bg-ivory/25'
            }`}
          />
        ))}
      </div>
    </motion.div>
  )
}

// ── Gallery item ──────────────────────────────────────────────────────────
function GalleryItem({ item, isMobile, onOpen }) {
  const [overlayOn, setOverlayOn] = useState(false)

  function handleClick() {
    if (isMobile) setOverlayOn((v) => !v)
    onOpen()
  }

  return (
    <div
      className="break-inside-avoid mb-4 relative overflow-hidden rounded-sm group cursor-pointer"
      onClick={handleClick}
    >
      <img
        src={item.src}
        alt={item.alt}
        className={`w-full ${item.h} object-cover transition-transform duration-500 md:group-hover:scale-[1.04]`}
        width="600"
        height="400"
        loading="lazy"
        draggable="false"
      />

      {/* Hover / tap overlay */}
      <div
        className={[
          'absolute inset-0 flex items-center justify-center',
          'bg-[rgba(201,169,110,0.28)] backdrop-blur-[2px]',
          'transition-opacity duration-300',
          isMobile
            ? overlayOn ? 'opacity-100' : 'opacity-0'
            : 'opacity-0 group-hover:opacity-100',
        ].join(' ')}
      >
        <span className="font-body text-[11px] tracking-[0.35em] uppercase text-ivory font-medium">
          View
        </span>
      </div>
    </div>
  )
}

// ── Gallery section ───────────────────────────────────────────────────────
export default function Gallery() {
  const { isMobile } = useMobileDetect()
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const isOpen = lightboxIndex !== null

  const open  = useCallback((i) => setLightboxIndex(i), [])
  const close = useCallback(() => setLightboxIndex(null), [])
  const prev  = useCallback(() => setLightboxIndex((i) => (i - 1 + ITEMS.length) % ITEMS.length), [])
  const next  = useCallback(() => setLightboxIndex((i) => (i + 1) % ITEMS.length), [])

  return (
    <section id="gallery" className="bg-site-black py-20 md:py-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">

        <h2 className="font-heading text-4xl md:text-5xl text-ivory text-center mb-14">
          Our Work
        </h2>

        {/* CSS masonry — no JS library */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {ITEMS.map((item, i) => (
            <GalleryItem
              key={item.id}
              item={item}
              isMobile={isMobile}
              onOpen={() => open(i)}
            />
          ))}
        </div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {isOpen && (
          <Lightbox
            index={lightboxIndex}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
