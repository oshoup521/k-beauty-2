// Pure CSS marquee — no JS, no framer-motion.
//
// Why 4 copies + translateX(-25%)?
//   translateX(-25%) moves the track by exactly one copy's width.
//   With 4 copies the total track is ~4× the content width, guaranteeing
//   the visible area is always filled regardless of screen size.

const TEXT =
  '\u00A0\u00A0Hair\u00A0\u00A0•\u00A0\u00A0Skin\u00A0\u00A0•\u00A0\u00A0Nails\u00A0\u00A0•\u00A0\u00A0Makeup\u00A0\u00A0•\u00A0\u00A0Waxing\u00A0\u00A0•\u00A0\u00A0Threading\u00A0\u00A0•\u00A0\u00A0Facials\u00A0\u00A0•\u00A0\u00A0Bridal\u00A0\u00A0•\u00A0\u00A0Mehendi\u00A0\u00A0•'

export default function Marquee() {
  return (
    <div className="overflow-hidden py-5 border-y border-gold/20 bg-site-black">
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-25%); }
        }
        .marquee-track {
          animation: marquee 10s linear infinite;
        }
      `}</style>

      {/* flex + whitespace-nowrap keeps all 4 spans on one line */}
      <div className="marquee-track flex whitespace-nowrap">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            aria-hidden={i > 0 ? 'true' : undefined}
            className="font-heading italic text-xl md:text-2xl text-gold tracking-[0.12em] shrink-0 px-6"
          >
            {TEXT}
          </span>
        ))}
      </div>
    </div>
  )
}
