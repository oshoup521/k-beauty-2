# CLAUDE.md — K's Beauty Salon

> This file governs everything Claude Code does in this project.
> Read it fully before writing any code. Follow every rule without exception.

---

## Project Overview

**Name:** K's Beauty Salon
**Owner:** Kanchan
**Location:** Lucknow, Uttar Pradesh, India
**Brand vision:** "K's Beauty" is scalable — may expand into a cosmetics brand in future. Every design decision must feel premium enough for cosmetic packaging, not just a local salon listing.
**Stack:** React + Vite + Tailwind CSS

---

## Absolute Rules (Never Break These)

- **Mobile-first always.** Base styles = mobile. Scale up with `sm:` `md:` `lg:` prefixes. Never write desktop-first and patch mobile later.
- **No useState for animation positions.** Use `useRef` + direct DOM manipulation for all cursor and position tracking.
- **Transform only for motion.** Never animate `left`, `top`, `width`, `height` for movement. Use `transform: translate()` only.
- **No horizontal overflow.** Every section must be tested at 375px width. Add `overflow-x: hidden` to body.
- **Minimum 48px touch targets.** Every button, link, and interactive element on mobile.
- **Lenis = desktop only.** Never initialise Lenis on mobile. Native scroll only on touch devices.
- **Parallax = desktop only.** No scroll-linked transforms on mobile — causes battery drain and jank on Android.
- **Respect `prefers-reduced-motion`.** Wrap all framer-motion animations with a check. If reduced motion preferred, skip transitions.
- **One component per file.** No exceptions. Keep files in the folders defined below.
- **No inline styles for theming.** Use Tailwind classes or CSS variables from `src/theme.js`.

---

## Brand & Design Tokens

```js
// src/theme.js — source of truth for all brand values
export const colors = {
  black:  '#0A0A0A',
  ivory:  '#F9F5EE',
  gold:   '#C9A96E',
  goldMuted: 'rgba(201, 169, 110, 0.2)',
  goldGlow:  'rgba(201, 169, 110, 0.25)',
}

export const fonts = {
  heading: "'Cormorant Garamond', serif",
  body:    "'Inter', sans-serif",
}
```

**Tailwind config extensions:**
```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      gold:  '#C9A96E',
      ivory: '#F9F5EE',
      'site-black': '#0A0A0A',
    },
    fontFamily: {
      heading: ["'Cormorant Garamond'", 'serif'],
      body:    ["'Inter'", 'sans-serif'],
    },
  }
}
```

**Google Fonts** — add to `index.html` `<head>`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
```

---

## Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── HairStrands.jsx       ← SVG strands, spring physics (desktop) / ambient sway (mobile)
│   ├── Marquee.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── ServiceCard.jsx
│   ├── BeforeAfter.jsx       ← drag/touch reveal slider
│   ├── Gallery.jsx
│   ├── Testimonials.jsx
│   ├── BookingCTA.jsx
│   ├── BookingModal.jsx      ← Calendly embed, layout animation
│   ├── Footer.jsx
│   └── CursorEffect.jsx      ← desktop only, pure RAF, returns null on mobile
├── hooks/
│   ├── useMobileDetect.js    ← matchMedia, SSR-safe
│   ├── useLenis.js           ← returns early if isMobile
│   ├── useCountUp.js         ← rAF counter + IntersectionObserver
│   └── useInView.js          ← reusable IntersectionObserver hook
├── theme.js
├── App.jsx
└── main.jsx
```

---

## Dependencies to Install

```bash
npm install framer-motion @studio-freight/lenis react-calendly lucide-react
```

---

## Component Specs

### `App.jsx`
- Mount `<CursorEffect />` at root level, before all other components
- Init Lenis via `useLenis()` hook here
- Wrap everything in a `<main>` with `overflow-x: hidden`

---

### `hooks/useMobileDetect.js`
```js
// Must be SSR-safe. Use useEffect to set after mount.
// Returns: { isMobile: boolean }
// Breakpoint: window.matchMedia('(max-width: 768px)')
// Also listen for resize to update dynamically
```

---

### `hooks/useLenis.js`
```js
// If isMobile is true → return immediately, do not initialise Lenis
// Desktop: new Lenis({ lerp: 0.1, duration: 1.4 })
// Sync lenis with framer-motion: lenis.on('scroll', () => ScrollerPlugin?....)
// Cleanup: lenis.destroy() on unmount
```

---

### `hooks/useCountUp.js`
```js
// Takes: { target: number, duration: number }
// Uses IntersectionObserver to trigger when element enters viewport
// Counts from 0 to target using requestAnimationFrame
// Returns: { ref, count }
```

---

### `hooks/useInView.js`
```js
// Reusable IntersectionObserver hook
// Takes: { threshold: 0.4 } (default)
// Returns: { ref, inView: boolean }
// Once inView = true, stays true (don't re-trigger on scroll out)
```

---

### `CursorEffect.jsx`

**CRITICAL PERFORMANCE RULES — follow exactly:**

```
- If isMobile → return null immediately. Do not render anything.
- Two DOM elements via refs: dot (6px solid gold) + ring (20px, 1.5px gold border, transparent fill)
- Both: position: fixed, z-index: 9999, pointer-events: none, will-change: transform
- Mouse position stored in useRef({ x: 0, y: 0 }) — NEVER useState
- Dot: updates transform synchronously on every mousemove
- Ring: lerps toward dot in a requestAnimationFrame loop
  - lerp formula: current += (target - current) * 0.12
  - Check isMounted ref before each frame
  - cancelAnimationFrame on unmount
- Hover detection: addEventListener on document for mouseover
  - If target.closest('a, button, [data-cursor="pointer"]') → add .cursor-hover to ring element
  - On mouseout → remove .cursor-hover
  - All visual changes (size, fill) driven by CSS .cursor-hover class — no JS style mutations
- CSS transition ONLY on: width, height, background, border-radius (NOT on transform)
- body { cursor: none } injected as a style tag by this component
- Restore cursor inside iframes: iframe { cursor: auto !important }
```

---

### `HairStrands.jsx`

**Desktop behaviour:**
- 14 SVG `<path>` elements, each with slight natural waviness (vary cubic bezier control points per strand)
- Stroke: `#C9A96E`, opacity: `0.2`, strokeWidth: `0.6`
- Track mouse position in `useRef`
- Per strand: `useMotionValue` for sway offset + `useSpring({ stiffness: 80, damping: 15 })`
- On mouse proximity < 90px to a strand's x position: apply sway offset proportional to distance
- On mouse leave: spring returns to 0 naturally

**Mobile behaviour:**
- Reduce to 6 strands
- No mouse/touch interaction
- CSS keyframe ambient sway: each strand gets a unique `animation-delay` between `0s` and `2.5s`
- Sway amplitude: `±4px` translateX, duration `3s`, `ease-in-out`, `infinite alternate`
- This runs automatically — no user trigger

---

### `Hero.jsx`

**Desktop text reveal:**
- Split heading "Where Beauty Meets Luxury" into individual characters
- framer-motion `staggerChildren: 0.04`, each char: `opacity: 0→1`, `y: 24→0`

**Mobile text reveal:**
- Split into words (not characters) — animate whole words
- `staggerChildren: 0.15`, each word: `opacity: 0→1`, `y: 16→0`
- Prevents jank on lower-end Android phones

**Both:**
- Full 100vh dark background image (placeholder from Unsplash)
- Bottom gradient: `linear-gradient(to top, #0A0A0A 0%, transparent 60%)`
- Tagline "K's Beauty Salon, Lucknow" fades in after heading completes (delay: heading duration + 0.3s)
- Scroll indicator: gold vertical line that pulses height 40px→70px via framer-motion keyframes + "Scroll" in 10px tracked caps
- Hero background parallax via `useScroll + useTransform` — desktop only (skip if isMobile)

---

### `Navbar.jsx`

**Desktop:**
- Transparent at top
- On scroll > 80px: `backdrop-filter: blur(16px)`, `background: rgba(10,10,10,0.85)`, `border-bottom: 0.5px solid rgba(201,169,110,0.2)`
- framer-motion `animate` based on `useScroll`
- Logo left | Links center | "Book Now" CTA right

**Mobile:**
- Always `rgba(10,10,10,0.7)` background (logo must be readable on any hero image)
- Hamburger icon (48px tap target minimum)
- Full-screen overlay drawer on hamburger tap
- Drawer: slides in from right (`x: '100%' → 0`) via framer-motion
- Nav links stacked vertically, large tap targets (min 56px height each)
- Close button top-right of drawer

---

### `Marquee.jsx`
- CSS animation only — no JS, no framer-motion (best mobile performance)
- Duplicate text node for seamless infinite loop
- Text: `"Hair  •  Skin  •  Nails  •  Makeup  •  Waxing  •  Threading  •  Facials  •  Bridal  •  Mehendi  •"`
- Font: Cormorant Garamond italic, 14px, gold
- `animation: marquee 30s linear infinite`
- `@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`

---

### `About.jsx`

**Mobile layout:** Image on top (aspect-ratio: 3/4, full width) → text below (stacked)
**Desktop layout:** 50/50 split — image left, text right

Content:
- Heading: "Meet Kanchan" (Cormorant Garamond)
- Bio: *"With over 8 years of experience in beauty and wellness, Kanchan has built K's Beauty Salon as Lucknow's most trusted destination for luxury care. Every service is crafted with precision, warmth, and a deep love for the art of beauty."*
- Stat counters (animate on scroll into view using `useCountUp`):
  - `500+` Happy Clients
  - `8+` Years Experience
  - `All` Services (static, no counter)

---

### `Services.jsx` + `ServiceCard.jsx`

**Kinetic heading "Our Services":**
- Desktop: per-character split, odd chars from `y: -30`, even from `y: 30`, stagger `0.05s`, color `#555 → #C9A96E`
- Mobile: per-word animation, `y: 20→0`, stagger `0.1s` per word, color `#555 → #C9A96E`
- Both: triggered by `useInView` at 40% threshold

**Service cards grid:**
- Mobile: 1 column, full width
- `md:` 2 columns
- `lg:` 3 columns
- Desktop hover: `box-shadow: 0 0 24px rgba(201,169,110,0.2)`, `scale(1.02)`, `transition: all 0.3s ease`
- Mobile: remove hover. Add `active:scale-[0.98]` via Tailwind for tap feedback
- Card style: `backdrop-filter: blur(12px)`, `background: rgba(201,169,110,0.07)`, `border: 0.5px solid rgba(201,169,110,0.25)`, `border-radius: 16px`

**Services list:**
| Service | Icon (Lucide) | Price |
|---|---|---|
| Hair Cut & Styling | `Scissors` | ₹299 onwards |
| Hair Color & Highlights | `Palette` | ₹799 onwards |
| Facial & Skin Care | `Sparkles` | ₹499 onwards |
| Bridal Makeup | `Crown` | ₹2999 onwards |
| Nail Art & Extensions | `Star` | ₹399 onwards |
| Waxing & Threading | `Feather` | ₹99 onwards |
| Mehendi Design | `Flower2` | ₹299 onwards |
| Hair Spa & Treatment | `Droplets` | ₹599 onwards |

---

### `BeforeAfter.jsx`
- Drag-to-reveal slider: "Before" image left, "After" image right
- Divider: gold vertical line, circular drag handle (48px on mobile, 36px on desktop) — gold ring with `←→` arrows
- Implementation: `onPointerDown`, `onPointerMove`, `onPointerUp` — works for both mouse and touch
- Add `touch-action: none` to slider container — prevents page scroll conflict during drag
- "BEFORE" and "AFTER" labels: 10px tracked white caps, top corners
- Section label above: "Transformations" in Cormorant Garamond italic, large, centered

---

### `Gallery.jsx`
- CSS masonry using `columns` property (no JS library):
  - Mobile: `columns: 1`
  - `sm:` `columns: 2`
  - `lg:` `columns: 3`
  - `column-gap: 1rem`, `break-inside: avoid` on each image wrapper
- All images: `loading="lazy"`, `object-fit: cover`, explicit `width` and `height`
- Desktop hover: `scale(1.04)` + gold overlay with "View" text
- Mobile tap: toggle gold overlay on/off on tap

---

### `Testimonials.jsx`
- Auto-rotating carousel, 5 second interval
- Desktop: pause on hover
- Mobile: pause on touch + swipe left/right to navigate (track `touchstart` + `touchend` deltaX, threshold: 50px)
- 3 placeholder reviews from Lucknow clients
- Each card: quote text, client name, gold star rating (5 stars), service received tag
- Card style: glassmorphism (same as service cards)

---

### `BookingModal.jsx`

**Shared layout expansion:**
- Button and modal share `layoutId="book-now"` via framer-motion
- On click: button expands to modal using layout animation
- Desktop modal: centered card, `max-width: 560px`, glassmorphism style
- Mobile modal: full screen (`width: 100vw`, `height: 100vh`)
- Inside: `<InlineWidget url="YOUR_CALENDLY_URL_HERE" />` from `react-calendly`
- Restore native cursor inside Calendly iframe: `iframe { cursor: auto !important }`
- Close button: top-right, minimum 48px tap target
- Backdrop: `rgba(0,0,0,0.75)` + `backdrop-filter: blur(4px)`

**Ripple effect on button:**
- Desktop/hover: gold radial ripple from cursor position (inject a `<span>` on mouseenter, animate with CSS `@keyframes ripple`, remove after animation ends)
- Mobile/tap: same ripple on `touchstart`

---

### `BookingCTA.jsx`
- Full-width dark section (`background: #0A0A0A`)
- Gold heading: "Ready for Your Transformation?"
- Subtext: "Visit us in Lucknow or book your slot online — we're ready for you."
- The `Book Now` button (triggers `BookingModal`)

---

### `Footer.jsx`

**Mobile:** Single column stacked layout
**Desktop:** Multi-column grid

Content:
- Logo + tagline
- Quick links: Home, Services, Gallery, About, Book Now
- Services list (condensed)
- Address: Lucknow, Uttar Pradesh — 226001
- Phone: +91 99999 XXXXX
- WhatsApp link: `https://wa.me/91XXXXXXXXXX`
- Instagram + Facebook icon links
- Copyright: © 2025 K's Beauty Salon. All rights reserved.

---

## Meta Tags (`index.html`)

```html
<title>K's Beauty Salon — Lucknow's Premier Beauty Destination</title>
<meta name="description" content="K's Beauty Salon in Lucknow — premium hair, skin, nail, bridal and wellness services. Book your slot online." />
<meta property="og:title" content="K's Beauty Salon — Lucknow" />
<meta property="og:description" content="Luxury beauty services in Lucknow. Book online." />
<meta property="og:type" content="website" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

---

## Placeholder Values (Replace Before Launch)

| Placeholder | Replace with |
|---|---|
| `YOUR_CALENDLY_URL_HERE` | Kanchan's real Calendly link |
| `+91 99999 XXXXX` | Real phone number |
| `91XXXXXXXXXX` | Real WhatsApp number (no spaces, no +) |
| `Lucknow, UP — 226001` | Full salon address |
| Unsplash image URLs | Real salon photos |

---

## Build Order

Build in this sequence. Do not skip ahead.

1. `theme.js` + `tailwind.config.js` — tokens first
2. All hooks: `useMobileDetect`, `useLenis`, `useInView`, `useCountUp`
3. `CursorEffect.jsx`
4. `Navbar.jsx`
5. `Hero.jsx` + `HairStrands.jsx`
6. `Marquee.jsx`
7. `About.jsx`
8. `ServiceCard.jsx` + `Services.jsx`
9. `BeforeAfter.jsx`
10. `Gallery.jsx`
11. `Testimonials.jsx`
12. `BookingModal.jsx` + `BookingCTA.jsx`
13. `Footer.jsx`
14. `App.jsx` — assemble all sections
15. `index.html` — meta tags, Google Fonts

---

## How to Start

Tell Claude Code:

> "Read CLAUDE.md fully. Then start with Step 1 — create theme.js and tailwind.config.js with the brand tokens defined in CLAUDE.md."

After each step is complete, say:

> "Step [N] done. Proceed to Step [N+1] as per CLAUDE.md."
