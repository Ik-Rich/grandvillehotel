import {
  HeadContent,
  Scripts,
  createRootRoute,
  Link,
  useRouterState,
} from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Grand Ville Hotel & Majestic Lounge | Labour Quarters, Gombe, Nigeria' },
      {
        name: 'description',
        content:
          'Experience luxury hospitality at Grand Ville Hotel & Majestic Lounge in Gombe, Nigeria. Premium rooms, fine dining, and an exclusive lounge experience in the heart of Labour Quarters.',
      },
      { name: 'keywords', content: 'Grand Ville Hotel, Majestic Lounge, Gombe hotel, luxury hotel Nigeria, Labour Quarters Gombe, hotel booking Gombe' },
      { name: 'author', content: 'Grand Ville Hotel & Majestic Lounge' },
      { name: 'robots', content: 'index, follow' },
      { property: 'og:title', content: 'Grand Ville Hotel & Majestic Lounge | Gombe, Nigeria' },
      {
        property: 'og:description',
        content:
          'Experience luxury hospitality at Grand Ville Hotel & Majestic Lounge. Premium rooms, fine dining, and an exclusive nightlife experience in Labour Quarters, Gombe.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'en_NG' },
      { property: 'og:site_name', content: 'Grand Ville Hotel & Majestic Lounge' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Grand Ville Hotel & Majestic Lounge | Gombe, Nigeria' },
      {
        name: 'twitter:description',
        content: 'Premium hotel and lounge experience in Labour Quarters, Gombe, Nigeria.',
      },
      { name: 'geo.region', content: 'NG-GO' },
      { name: 'geo.placename', content: 'Gombe, Gombe State, Nigeria' },
    ],
    links: [
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Inter:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/lounge', label: 'Lounge' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouterState()
  const isLounge = router.location.pathname === '/lounge'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navBg = scrolled
    ? isLounge
      ? 'navbar-dark shadow-2xl'
      : 'navbar-glass shadow-md'
    : 'bg-transparent'

  const textColor = isLounge || !scrolled ? 'text-white' : 'text-[#3D2B1F]'
  const hoverColor = 'hover:text-[#C9A84C]'

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <Link to="/" className="flex flex-col leading-tight group">
            <span
              className={`font-display font-bold text-xl tracking-wide transition-colors ${textColor}`}
            >
              Grand Ville
            </span>
            <span className="text-[#C9A84C] text-xs tracking-[0.2em] uppercase font-medium">
              Hotel & Majestic Lounge
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium tracking-wide transition-colors ${textColor} ${hoverColor}`}
                activeProps={{ className: 'text-[#C9A84C]' }}
                activeOptions={{ exact: link.to === '/' }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/booking"
              className="btn-gold text-xs px-5 py-3 ml-2"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 rounded-md transition-colors ${textColor}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className={`mobile-menu md:hidden pb-4 border-t ${isLounge ? 'border-white/10 bg-[#0D0D14]' : 'border-[#C9A84C]/20 bg-white'}`}
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block py-3 px-4 text-sm font-medium transition-colors ${isLounge ? 'text-white hover:text-[#C9A84C]' : 'text-[#3D2B1F] hover:text-[#C9A84C]'}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-4 pt-2">
              <Link
                to="/booking"
                className="btn-gold w-full text-center block text-xs py-3"
                onClick={() => setMenuOpen(false)}
              >
                Book Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="bg-[#1A0F08] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-2xl font-bold text-white mb-1">
              Grand Ville
            </h3>
            <p className="text-[#C9A84C] text-xs tracking-[0.2em] uppercase mb-4">
              Hotel & Majestic Lounge
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Where luxury meets authentic Nigerian hospitality. Your sanctuary
              of comfort and style in the heart of Gombe.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-lg">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-[#C9A84C] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/booking"
                  className="text-gray-400 hover:text-[#C9A84C] text-sm transition-colors"
                >
                  Book a Room
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-lg">
              Our Services
            </h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Luxury Accommodation</li>
              <li>Majestic Lounge & Bar</li>
              <li>Fine Dining Restaurant</li>
              <li>Event Hosting</li>
              <li>Conference Facilities</li>
              <li>24/7 Room Service</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4 text-lg">
              Contact Us
            </h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex gap-3">
                <span className="text-[#C9A84C] mt-0.5">📍</span>
                <span>Labour Quarters, Gombe 771104, Gombe State, Nigeria</span>
              </div>
              <div className="flex gap-3 items-center">
                <span className="text-[#C9A84C]">📞</span>
                <a
                  href="tel:+2348068186069"
                  className="hover:text-[#C9A84C] transition-colors"
                >
                  +234 806 818 6069
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <span className="text-[#C9A84C]">💬</span>
                <a
                  href="https://wa.me/2348068186069"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A84C] transition-colors"
                >
                  WhatsApp Us
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <span className="text-[#C9A84C]">✉️</span>
                <a
                  href="mailto:info@grandvillehotel.ng"
                  className="hover:text-[#C9A84C] transition-colors"
                >
                  info@grandvillehotel.ng
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Grand Ville Hotel & Majestic Lounge.
            All rights reserved.
          </p>
          <p>
            Labour Quarters, Gombe, Nigeria &mdash; Luxury Redefined
          </p>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/2348068186069?text=Hello%2C%20I%20would%20like%20to%20make%20a%20reservation%20at%20Grand%20Ville%20Hotel."
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float flex items-center justify-center w-14 h-14 rounded-full shadow-lg"
      style={{ background: '#25D366' }}
      aria-label="Chat on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`back-to-top flex items-center justify-center w-11 h-11 rounded-full shadow-lg transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
      style={{ background: '#C9A84C' }}
      aria-label="Back to top"
    >
      <svg
        className="w-5 h-5 text-white"
        fill="none"
        stroke="white"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M5 15l7-7 7 7"
        />
      </svg>
    </button>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <BackToTop />
        <Scripts />
      </body>
    </html>
  )
}
