import { useState } from 'react'
import { useLenis }      from './hooks/useLenis'
import Navbar            from './components/Navbar'
import Hero              from './components/Hero'
import Marquee           from './components/Marquee'
import About             from './components/About'
import Services          from './components/Services'
import BeforeAfter       from './components/BeforeAfter'
import Gallery           from './components/Gallery'
import Testimonials      from './components/Testimonials'
import BookingCTA        from './components/BookingCTA'
import BookingModal      from './components/BookingModal'
import Footer            from './components/Footer'

export default function App() {
  // Booking open/close state — shared between Navbar, BookingCTA, and BookingModal
  const [bookingOpen, setBookingOpen] = useState(false)
  const openBooking  = () => setBookingOpen(true)
  const closeBooking = () => setBookingOpen(false)

  // Lenis smooth scroll — desktop only (hook returns early on mobile)
  useLenis()

  return (
    <>
      {/* Navbar floats above all sections */}
      <Navbar onBookNow={openBooking} />

      {/* overflow-x: hidden is also set on body in index.css — belt-and-suspenders */}
      <main className="overflow-x-hidden bg-site-black">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <BeforeAfter />
        <Gallery />
        <Testimonials />
        <BookingCTA onBookNow={openBooking} />
        <Footer />
      </main>

      {/* BookingModal is portaled outside <main> via fixed positioning */}
      <BookingModal isOpen={bookingOpen} onClose={closeBooking} />
    </>
  )
}
