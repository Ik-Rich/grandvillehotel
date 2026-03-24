import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
  head: () => ({
    meta: [
      { title: 'Grand Ville Hotel & Majestic Lounge | Home | Gombe, Nigeria' },
      {
        name: 'description',
        content:
          'Welcome to Grand Ville Hotel & Majestic Lounge — Gombe\'s premier destination for luxury accommodation and exclusive nightlife in Labour Quarters.',
      },
    ],
  }),
})

const testimonials = [
  {
    name: 'Adaeze Okonkwo',
    role: 'Business Executive, Abuja',
    text: 'Grand Ville exceeded every expectation. The Presidential Suite was immaculate, the staff attentive, and the Majestic Lounge was the perfect way to unwind. I will be back every time I\'m in Gombe.',
    stars: 5,
  },
  {
    name: 'Musa Abubakar',
    role: 'Government Official, Gombe',
    text: 'The best hotel experience in Gombe State, hands down. The Executive Suite was spacious and beautifully furnished. The room service was prompt and the food was exceptional.',
    stars: 5,
  },
  {
    name: 'Chidinma Eze',
    role: 'Event Planner, Lagos',
    text: 'We hosted a corporate retreat here and everything was seamless. The conference facilities are top-notch, the accommodation is luxurious, and the lounge atmosphere is simply electric.',
    stars: 5,
  },
  {
    name: 'Ibrahim Suleiman',
    role: 'Entrepreneur, Kano',
    text: 'From check-in to check-out, every detail was perfect. Grand Ville brings big-city luxury to Gombe. The Majestic Lounge is a must-experience — the cocktails are outstanding.',
    stars: 5,
  },
]

const roomsPreview = [
  {
    name: 'Standard Room',
    price: '₦25,000',
    per: 'per night',
    desc: 'Elegantly appointed with queen bed, en-suite bath, AC, and complimentary Wi-Fi.',
    badge: 'Most Popular',
    img: 'img-room-standard',
  },
  {
    name: 'Deluxe Room',
    price: '₦45,000',
    per: 'per night',
    desc: 'Spacious king bedroom with city views, premium amenities, and lounge access.',
    badge: 'Great Value',
    img: 'img-room-deluxe',
  },
  {
    name: 'Executive Suite',
    price: '₦75,000',
    per: 'per night',
    desc: 'Separate living area, walk-in closet, jacuzzi, and dedicated concierge.',
    badge: 'Best Experience',
    img: 'img-room-exec',
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="stars flex gap-0.5 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length)
    }, 5000)
  }

  useEffect(() => {
    startTimer()
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const go = (idx: number) => {
    setActive(idx)
    if (timerRef.current) clearInterval(timerRef.current)
    startTimer()
  }

  const t = testimonials[active]

  return (
    <section className="py-20 bg-[#FAF7F2]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
          Guest Experiences
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-[#3D2B1F] mb-4">
          What Our Guests Say
        </h2>
        <div className="gold-divider mb-12" />

        <div
          className="testimonial-card bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-[#E8D8C0]"
          key={active}
        >
          <StarRating count={t.stars} />
          <blockquote className="font-cormorant text-xl md:text-2xl italic text-[#5C3D2E] leading-relaxed mb-6">
            &ldquo;{t.text}&rdquo;
          </blockquote>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#8B6344] flex items-center justify-center mx-auto mb-3">
            <span className="text-white font-bold text-lg">
              {t.name.charAt(0)}
            </span>
          </div>
          <p className="font-semibold text-[#3D2B1F]">{t.name}</p>
          <p className="text-sm text-[#8B6344]">{t.role}</p>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === active ? 'bg-[#C9A84C] w-6' : 'bg-[#D4C4B0]'}`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>

        {/* Prev / Next */}
        <div className="flex justify-center gap-4 mt-4">
          <button
            onClick={() => go((active - 1 + testimonials.length) % testimonials.length)}
            className="w-10 h-10 rounded-full border-2 border-[#C9A84C] text-[#C9A84C] flex items-center justify-center hover:bg-[#C9A84C] hover:text-white transition-colors"
          >
            ‹
          </button>
          <button
            onClick={() => go((active + 1) % testimonials.length)}
            className="w-10 h-10 rounded-full border-2 border-[#C9A84C] text-[#C9A84C] flex items-center justify-center hover:bg-[#C9A84C] hover:text-white transition-colors"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center justify-center hero-hotel overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(to bottom right, rgba(61,43,31,0.92) 0%, rgba(92,61,46,0.85) 40%, rgba(139,99,68,0.8) 100%)',
        }}
      >
        {/* Background pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, #C9A84C 1px, transparent 1px), radial-gradient(circle at 75% 75%, #C9A84C 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto pt-24">
          <p className="text-[#E8C97A] text-xs tracking-[0.4em] uppercase font-medium mb-4">
            Labour Quarters, Gombe, Nigeria
          </p>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black leading-tight mb-4">
            Grand Ville Hotel
            <span className="block text-gold-gradient font-display">
              & Majestic Lounge
            </span>
          </h1>
          <p className="font-cormorant text-xl md:text-2xl italic text-[#E8D8C0] mb-10 max-w-2xl mx-auto leading-relaxed">
            Where Nigerian warmth meets world-class luxury — a sanctuary of
            refined comfort and electrifying nightlife in the heart of Gombe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking" className="btn-gold text-sm">
              Reserve Your Room
            </Link>
            <Link to="/rooms" className="btn-outline-gold text-sm">
              View All Rooms
            </Link>
          </div>

          {/* Stats bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/20 pt-10">
            {[
              { value: '4', label: 'Room Categories' },
              { value: '24/7', label: 'Concierge Service' },
              { value: '100%', label: 'Guest Satisfaction' },
              { value: '★ 5.0', label: 'Rated Excellence' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl font-bold text-[#E8C97A]">
                  {stat.value}
                </div>
                <div className="text-white/60 text-xs tracking-wide mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-[#C9A84C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* WELCOME */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
                Welcome to Grand Ville
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#3D2B1F] mb-5 leading-tight">
                Gombe's Most Distinguished Hotel Experience
              </h2>
              <div className="gold-divider mb-6 ml-0" style={{ margin: 0, marginBottom: 24 }} />
              <p className="text-[#5C3D2E] leading-relaxed mb-4">
                Nestled in the vibrant Labour Quarters of Gombe City, Grand
                Ville Hotel and Majestic Lounge stands as a beacon of refined
                hospitality. We bring together the timeless elegance of a
                luxury hotel with the electric energy of a premium lounge
                experience.
              </p>
              <p className="text-[#5C3D2E] leading-relaxed mb-8">
                Whether you're here for business, leisure, or a special
                celebration, our world-class facilities and warm Nigerian
                hospitality ensure every moment is exceptional. From our
                beautifully appointed rooms to the pulsing rhythms of the
                Majestic Lounge, Grand Ville is more than a stay — it's an
                experience.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/about" className="btn-gold text-xs">
                  Our Story
                </Link>
                <a
                  href="tel:+2348068186069"
                  className="btn-outline-gold text-xs flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Us Now
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { bg: 'img-hotel', label: 'Hotel Lobby', h: 'h-48' },
                { bg: 'img-lounge', label: 'Majestic Lounge', h: 'h-48' },
                { bg: 'img-room-deluxe', label: 'Deluxe Room', h: 'h-36' },
                { bg: 'img-room-exec', label: 'Executive Suite', h: 'h-36' },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`rounded-xl overflow-hidden ${item.h} ${item.bg} flex items-end p-3`}
                >
                  <span className="text-white text-xs font-medium bg-black/40 px-2 py-1 rounded">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ROOMS PREVIEW */}
      <section className="py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              Accommodation
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#3D2B1F] mb-4">
              Our Luxurious Rooms
            </h2>
            <div className="gold-divider mb-4" />
            <p className="text-[#8B6344] max-w-xl mx-auto">
              Each room is a carefully crafted retreat, designed to provide the
              ultimate comfort after a day of business or exploration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {roomsPreview.map((room) => (
              <div
                key={room.name}
                className="room-card bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E8D8C0]"
              >
                <div className={`${room.img} h-52 flex items-start justify-end p-4`}>
                  <span className="bg-[#C9A84C] text-[#3D2B1F] text-xs font-bold px-3 py-1 rounded-full">
                    {room.badge}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-[#3D2B1F] mb-2">
                    {room.name}
                  </h3>
                  <p className="text-[#8B6344] text-sm leading-relaxed mb-4">
                    {room.desc}
                  </p>
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="text-2xl font-bold text-[#C9A84C]">
                        {room.price}
                      </span>
                      <span className="text-[#8B6344] text-xs ml-1">
                        {room.per}
                      </span>
                    </div>
                    <Link
                      to="/booking"
                      className="btn-gold text-xs px-4 py-2"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/rooms" className="btn-outline-gold text-xs">
              View All Room Types & Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* LOUNGE PROMO */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0D0D14 0%, #12182B 50%, #2A1A3E 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 50%, #C9A84C 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
                The Lounge Experience
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
                Majestic Lounge
                <span className="block text-gold-gradient">
                  Where Nights Come Alive
                </span>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Step into Gombe's most exclusive nightlife destination. The
                Majestic Lounge is a sanctuary of sophisticated style — premium
                cocktails crafted by expert mixologists, curated music that
                moves the soul, and an atmosphere that transforms every evening
                into an unforgettable story.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Whether you're celebrating a milestone, entertaining clients, or
                simply unwinding in style, the Majestic Lounge delivers a
                premium experience that is uniquely Grand Ville.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: '🍸', label: 'Premium Bar', desc: 'Cocktails & spirits' },
                  { icon: '🎵', label: 'Live Music', desc: 'Fri & Sat nights' },
                  { icon: '🍽️', label: 'VIP Tables', desc: 'Private dining' },
                  { icon: '🌙', label: 'Open Late', desc: 'Till 2am nightly' },
                ].map((f) => (
                  <div key={f.label} className="flex gap-3 items-start">
                    <span className="text-2xl">{f.icon}</span>
                    <div>
                      <p className="text-white font-semibold text-sm">{f.label}</p>
                      <p className="text-gray-500 text-xs">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/lounge" className="btn-gold text-xs">
                  Explore the Lounge
                </Link>
                <a
                  href="https://wa.me/2348068186069?text=I'd%20like%20to%20reserve%20a%20VIP%20table%20at%20Majestic%20Lounge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold text-xs"
                >
                  Reserve VIP Table
                </a>
              </div>
            </div>

            {/* Lounge visual */}
            <div className="relative">
              <div className="img-lounge h-80 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🥂</div>
                  <p className="font-display text-2xl text-[#C9A84C] font-bold">
                    Majestic Lounge
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    Gombe's Premier Nightlife Experience
                  </p>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-[#C9A84C] text-[#3D2B1F] rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-xl">
                <span className="font-bold text-lg leading-none">OPEN</span>
                <span className="text-xs font-semibold">NIGHTLY</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <TestimonialsSection />

      {/* CTA BANNER */}
      <section
        className="py-20"
        style={{
          background: 'linear-gradient(135deg, #3D2B1F 0%, #5C3D2E 60%, #8B6344 100%)',
        }}
      >
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready for an Extraordinary Stay?
          </h2>
          <p className="text-[#E8D8C0] mb-8 text-lg">
            Book your room today and experience the finest hospitality in
            Gombe. Limited availability — secure your dates now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking" className="btn-gold">
              Book Your Room Now
            </Link>
            <a
              href="tel:+2348068186069"
              className="btn-outline-gold flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +234 806 818 6069
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
