// One card per service. Desktop hover handled by Tailwind group utilities.
// Mobile: no hover — active:scale-[0.98] gives tap feedback instead.

export default function ServiceCard({ icon: Icon, name, price }) {
  return (
    <div
      className={[
        'flex flex-col gap-4 p-6 rounded-2xl',
        'border border-[rgba(201,169,110,0.25)]',
        'bg-[rgba(201,169,110,0.07)]',
        'backdrop-blur-[12px]',
        'transition-all duration-300',
        // Desktop hover
        'md:hover:shadow-[0_0_24px_rgba(201,169,110,0.2)] md:hover:scale-[1.02]',
        // Mobile tap feedback (replaces hover)
        'active:scale-[0.98]',
      ].join(' ')}
    >
      {/* Icon badge */}
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gold/10 text-gold shrink-0">
        <Icon size={18} strokeWidth={1.5} />
      </div>

      {/* Text */}
      <div>
        <h3 className="font-heading text-xl text-ivory mb-1 leading-snug">{name}</h3>
        <p className="font-body text-xs text-gold tracking-wide">{price}</p>
      </div>
    </div>
  )
}
