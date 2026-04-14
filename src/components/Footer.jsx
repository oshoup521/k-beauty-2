// Mobile: single column stack.
// Desktop: multi-column grid.
// Replace all placeholder values before launch (phone, WhatsApp, address, socials).

const QUICK_LINKS = ['Home', 'Services', 'Gallery', 'About', 'Book Now']

const SERVICES_LIST = [
  'Hair Cut & Styling',
  'Hair Color',
  'Bridal Makeup',
  'Facial & Skin Care',
  'Nail Art',
  'Waxing & Threading',
  'Mehendi',
  'Hair Spa',
]

// ── Social icons (inline SVG to avoid extra deps) ─────────────────────────
function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-gold/10 pt-16 pb-8 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">

        {/* ── Top grid ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">

          {/* Brand column */}
          <div className="md:col-span-1">
            <p className="font-heading text-2xl text-gold tracking-[0.2em] mb-3">
              K's Beauty
            </p>
            <p className="font-body text-xs text-ivory/40 leading-relaxed">
              Lucknow's premier destination for luxury beauty and wellness.
            </p>

            {/* Social icons */}
            <div className="flex gap-4 mt-6">
              {/* Replace href with real profile URLs */}
              <a href="#" aria-label="Instagram" className="text-ivory/40 hover:text-gold transition-colors duration-200 min-w-[48px] min-h-[48px] flex items-center justify-center -ml-3">
                <InstagramIcon />
              </a>
              <a href="#" aria-label="Facebook" className="text-ivory/40 hover:text-gold transition-colors duration-200 min-w-[48px] min-h-[48px] flex items-center justify-center">
                <FacebookIcon />
              </a>
              {/* WhatsApp — replace 91XXXXXXXXXX with real number (no spaces, no +) */}
              <a href="https://wa.me/91XXXXXXXXXX" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" className="text-ivory/40 hover:text-gold transition-colors duration-200 min-w-[48px] min-h-[48px] flex items-center justify-center">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-ivory/30 mb-5">
              Navigate
            </p>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href={link === 'Book Now' ? '#' : `#${link.toLowerCase()}`}
                    className="font-body text-sm text-ivory/55 hover:text-gold transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services list */}
          <div>
            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-ivory/30 mb-5">
              Services
            </p>
            <ul className="flex flex-col gap-3">
              {SERVICES_LIST.map((s) => (
                <li key={s}>
                  <a href="#services" className="font-body text-sm text-ivory/55 hover:text-gold transition-colors duration-200">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-body text-[10px] tracking-[0.25em] uppercase text-ivory/30 mb-5">
              Find Us
            </p>
            <address className="not-italic flex flex-col gap-3">
              {/* Replace with full salon address */}
              <p className="font-body text-sm text-ivory/55 leading-relaxed">
                Lucknow, Uttar Pradesh — 226001
              </p>
              {/* Replace with real phone number */}
              <a
                href="tel:+919999900000"
                className="font-body text-sm text-ivory/55 hover:text-gold transition-colors duration-200"
              >
                +91 99999 XXXXX
              </a>
              {/* Replace 91XXXXXXXXXX with real WhatsApp number */}
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm text-gold hover:text-ivory transition-colors duration-200"
              >
                Chat on WhatsApp
              </a>
            </address>
          </div>

        </div>

        {/* ── Bottom bar ───────────────────────────────────────────────── */}
        <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-[11px] text-ivory/25 tracking-wide text-center md:text-left">
            © 2025 K's Beauty Salon. All rights reserved.
          </p>
          <p className="font-body text-[11px] text-ivory/20 tracking-wide">
            Lucknow, Uttar Pradesh
          </p>
        </div>

      </div>
    </footer>
  )
}
