import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/lounge')({
  component: LoungePage,
  head: () => ({
    meta: [
      { title: 'Majestic Lounge | Grand Ville Hotel | Gombe, Nigeria' },
      {
        name: 'description',
        content:
          'Experience Gombe\'s most exclusive nightlife at the Majestic Lounge — premium cocktails, live music, VIP tables, and an electric atmosphere at Grand Ville Hotel.',
      },
    ],
  }),
})

const loungeOffers = [
  {
    icon: '🍸',
    title: 'Signature Cocktails',
    desc: 'Expertly crafted by our world-class mixologists using premium spirits, fresh Nigerian fruits, and secret house recipes. From classic martinis to exclusive Majestic originals.',
    price: 'From ₦2,500',
  },
  {
    icon: '🥃',
    title: 'Premium Spirits',
    desc: 'An extensive selection of aged whiskies, cognacs, champagnes, and imported wines curated for the most discerning palate.',
    price: 'From ₦3,500',
  },
  {
    icon: '🍽️',
    title: 'Lounge Cuisine',
    desc: 'Sophisticated small plates, premium platters, and curated finger foods designed to complement your drinks and elevate your evening.',
    price: 'From ₦4,500',
  },
  {
    icon: '🎵',
    title: 'Live Entertainment',
    desc: 'Talented resident DJs every night and live band performances on Friday and Saturday evenings. The music is always right at Majestic Lounge.',
    price: 'Complimentary',
  },
]

const vipPackages = [
  {
    name: 'Silver Package',
    price: '₦50,000',
    desc: 'Private table for 4, 2 bottles of premium spirits, lounge snack platter.',
    perks: ['Reserved table (4 hrs)', '2 premium bottles', 'Snack platter', 'Dedicated server'],
  },
  {
    name: 'Gold Package',
    price: '₦100,000',
    desc: 'VIP table for 6, 4 bottles, premium mixers, 2-course dinner, priority entry.',
    perks: ['VIP table (6 hrs)', '4 premium bottles', '2-course dinner', 'Priority entry', 'Dedicated waiter'],
    featured: true,
  },
  {
    name: 'Platinum Package',
    price: '₦200,000',
    desc: 'Executive VIP section for 10, unlimited house spirits, full dinner, champagne reception.',
    perks: ['Executive section', 'Unlimited house spirits', 'Full dinner', 'Champagne reception', 'Personal butler', 'Photo session'],
  },
]

function LoungePage() {
  return (
    <div style={{ background: '#0D0D14' }}>
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center justify-center pt-16"
        style={{
          background: 'linear-gradient(135deg, #0D0D14 0%, #12182B 50%, #2A1A3E 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 70%, #C9A84C 1px, transparent 1px), radial-gradient(circle at 70% 30%, #9B59B6 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#C9A84C] animate-pulse" />
            <span className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold">
              Open Nightly from 5pm
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-black text-white mb-4 leading-tight">
            Majestic
            <span className="block text-gold-gradient">Lounge</span>
          </h1>
          <p className="font-cormorant text-2xl italic text-gray-300 mb-4 max-w-2xl mx-auto">
            Where sophistication meets the electric pulse of Gombe's finest nightlife.
          </p>
          <p className="text-gray-400 max-w-xl mx-auto mb-10">
            Grand Ville's crown jewel — an immersive luxury lounge experience
            with premium cocktails, curated music, and an atmosphere that
            transforms every night into a memory.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/2348068186069?text=I%20want%20to%20reserve%20a%20VIP%20table%20at%20Majestic%20Lounge"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              Reserve VIP Table
            </a>
            <a
              href="tel:+2348068186069"
              className="btn-outline-gold flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call to Book
            </a>
          </div>
        </div>

        {/* Ambient glow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 opacity-20"
          style={{
            background: 'radial-gradient(ellipse, #C9A84C 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
      </section>

      {/* Atmosphere */}
      <section className="py-20 bg-[#0D0D14]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              The Experience
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              An Atmosphere Like No Other
            </h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loungeOffers.map((offer) => (
              <div
                key={offer.title}
                className="lounge-card bg-[#12182B] rounded-2xl p-6 border border-[#C9A84C]/10 hover:border-[#C9A84C]/30"
              >
                <div className="text-4xl mb-4">{offer.icon}</div>
                <h3 className="font-display text-lg font-bold text-white mb-3">
                  {offer.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {offer.desc}
                </p>
                <p className="text-[#C9A84C] text-sm font-semibold">
                  {offer.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-16 bg-[#12182B]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl font-bold text-white mb-2">
              Weekly Schedule
            </h2>
            <p className="text-gray-400 text-sm">
              Every night is special at Majestic Lounge
            </p>
          </div>
          <div className="space-y-3">
            {[
              { day: 'Monday – Wednesday', time: '5pm – 12am', event: 'Resident DJ Night', vibe: 'Chill & Social' },
              { day: 'Thursday', time: '5pm – 1am', event: 'Afrobeats Thursday', vibe: 'High Energy' },
              { day: 'Friday', time: '5pm – 2am', event: 'Live Band + DJ', vibe: 'Peak Night' },
              { day: 'Saturday', time: '4pm – 2am', event: 'Mega Saturday — Live Band, DJ, VIP Experience', vibe: 'The Best Night Out' },
              { day: 'Sunday', time: '4pm – 11pm', event: 'Sunset Sundowner', vibe: 'Laid Back Luxury' },
            ].map((s) => (
              <div
                key={s.day}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-[#0D0D14] rounded-xl px-6 py-4 border border-[#C9A84C]/10"
              >
                <div>
                  <p className="font-semibold text-white text-sm">{s.day}</p>
                  <p className="text-[#C9A84C] text-xs mt-0.5">{s.event}</p>
                </div>
                <div className="flex gap-4 items-center">
                  <span className="text-gray-500 text-sm">{s.time}</span>
                  <span className="text-xs font-medium text-[#C9A84C] bg-[#C9A84C]/10 px-3 py-1 rounded-full border border-[#C9A84C]/20">
                    {s.vibe}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIP Packages */}
      <section className="py-20 bg-[#0D0D14]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              Exclusive Packages
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              VIP Table Packages
            </h2>
            <div className="gold-divider mb-4" />
            <p className="text-gray-400 max-w-xl mx-auto">
              Celebrate in style. Our VIP packages are perfect for birthdays,
              anniversaries, corporate events, and special occasions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {vipPackages.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-2xl p-8 border relative ${pkg.featured ? 'bg-gradient-to-b from-[#2A1A3E] to-[#12182B] border-[#C9A84C]/40 shadow-2xl shadow-[#C9A84C]/10' : 'bg-[#12182B] border-[#C9A84C]/10'}`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C9A84C] text-[#3D2B1F] text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <h3 className="font-display text-xl font-bold text-white mb-1">
                  {pkg.name}
                </h3>
                <p className="text-3xl font-bold text-[#C9A84C] mb-3">
                  {pkg.price}
                </p>
                <p className="text-gray-400 text-sm mb-5">{pkg.desc}</p>
                <ul className="space-y-2 mb-6">
                  {pkg.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-sm text-gray-300">
                      <span className="text-[#C9A84C]">✓</span>
                      {perk}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/2348068186069?text=I'd%20like%20to%20book%20the%20${encodeURIComponent(pkg.name)}%20at%20Majestic%20Lounge`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center text-xs font-bold py-3 px-6 rounded-lg uppercase tracking-wider transition-all ${pkg.featured ? 'btn-gold' : 'btn-outline-gold'}`}
                >
                  Reserve This Package
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rules / Dress Code */}
      <section className="py-16 bg-[#12182B]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white mb-3">
            Dress Code & Entry
          </h2>
          <div className="gold-divider mb-8" />
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: '👔', title: 'Smart Casual', desc: 'Smart casual to formal attire required. Sportswear, shorts, and slippers are not permitted.' },
              { icon: '🪪', title: 'Age Requirement', desc: 'Guests must be 18 years or older. Valid ID required at entry.' },
              { icon: '🔒', title: 'Reservations', desc: 'Walk-ins welcome, subject to availability. Reservations strongly recommended for weekends.' },
            ].map((r) => (
              <div key={r.title} className="bg-[#0D0D14] rounded-xl p-6 border border-[#C9A84C]/10">
                <div className="text-3xl mb-3">{r.icon}</div>
                <h3 className="text-white font-semibold mb-2">{r.title}</h3>
                <p className="text-gray-400 text-sm">{r.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <a
              href="tel:+2348068186069"
              className="btn-gold inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Make a Reservation
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
