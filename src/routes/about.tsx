import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: 'About Us | Grand Ville Hotel & Majestic Lounge | Gombe, Nigeria' },
      {
        name: 'description',
        content:
          'Learn the story behind Grand Ville Hotel & Majestic Lounge — Gombe\'s landmark of luxury hospitality, built on a foundation of authentic Nigerian warmth and world-class service.',
      },
    ],
  }),
})

const values = [
  {
    icon: '🌟',
    title: 'Uncompromising Excellence',
    desc: 'Every detail of your stay — from the thread count of our linens to the garnish on your cocktail — is curated to the highest standard.',
  },
  {
    icon: '🤝',
    title: 'Authentic Nigerian Hospitality',
    desc: 'We combine global luxury standards with the genuine warmth, richness, and vibrancy of Nigerian culture.',
  },
  {
    icon: '🔒',
    title: 'Safety & Privacy',
    desc: 'Your security and privacy are paramount. Our 24/7 security team and discreet service ensure total peace of mind.',
  },
  {
    icon: '🌿',
    title: 'Sustainable Luxury',
    desc: 'We are committed to eco-conscious operations — locally sourced produce, energy efficiency, and community investment.',
  },
]

const team = [
  { name: 'Mr. Aliyu Ibrahim', role: 'General Manager', initial: 'A' },
  { name: 'Mrs. Fatima Musa', role: 'Head of Hospitality', initial: 'F' },
  { name: 'Chef Emmanuel Obi', role: 'Executive Chef', initial: 'E' },
  { name: 'Mr. Daniel Yusuf', role: 'Lounge Director', initial: 'D' },
]

function AboutPage() {
  return (
    <div>
      {/* Page Hero */}
      <section
        className="relative pt-32 pb-20 flex items-center"
        style={{
          background: 'linear-gradient(135deg, #3D2B1F 0%, #5C3D2E 60%, #8B6344 100%)',
        }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-[#E8C97A] text-xs tracking-[0.4em] uppercase font-medium mb-3">
            Our Story
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white mb-4">
            About Grand Ville
          </h1>
          <p className="font-cormorant text-xl italic text-[#E8D8C0] max-w-2xl mx-auto">
            A heritage of luxury, a passion for service, a home in the heart of Gombe.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
                Our Heritage
              </p>
              <h2 className="font-display text-3xl font-bold text-[#3D2B1F] mb-5">
                Born from a Vision of Greatness
              </h2>
              <div className="w-14 h-0.5 bg-[#C9A84C] mb-6" />
              <p className="text-[#5C3D2E] leading-relaxed mb-4">
                Grand Ville Hotel and Majestic Lounge was conceived with a
                singular ambition: to bring world-class luxury hospitality to
                the heart of Gombe State. Located in the bustling Labour
                Quarters district, we stand as a testament to what's possible
                when vision, dedication, and passion for Nigerian excellence
                converge.
              </p>
              <p className="text-[#5C3D2E] leading-relaxed mb-4">
                Our hotel is more than accommodation — it is a destination.
                Business travellers, government dignitaries, families, and
                leisure guests alike find in us a consistent standard of
                luxury, comfort, and care that is difficult to replicate
                anywhere else in the Northeast.
              </p>
              <p className="text-[#5C3D2E] leading-relaxed">
                The Majestic Lounge, our crown jewel, emerged from a desire to
                give Gombe a sophisticated nightlife experience worthy of its
                growing status as a commercial hub. Together, the hotel and
                lounge create a complete world of indulgence under one roof.
              </p>
            </div>
            <div className="space-y-4">
              <div className="img-hotel rounded-2xl h-64 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-5xl mb-3">🏨</div>
                  <p className="font-display text-xl font-bold">Grand Ville Hotel</p>
                  <p className="text-sm opacity-70 mt-1">Labour Quarters, Gombe</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#FAF7F2] rounded-xl p-5 border border-[#E8D8C0]">
                  <div className="font-display text-3xl font-black text-[#C9A84C]">4+</div>
                  <p className="text-sm text-[#8B6344] mt-1">Room Categories</p>
                </div>
                <div className="bg-[#FAF7F2] rounded-xl p-5 border border-[#E8D8C0]">
                  <div className="font-display text-3xl font-black text-[#C9A84C]">24/7</div>
                  <p className="text-sm text-[#8B6344] mt-1">Concierge Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              What We Stand For
            </p>
            <h2 className="font-display text-3xl font-bold text-[#3D2B1F] mb-4">
              Our Core Values
            </h2>
            <div className="gold-divider" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8D8C0] text-center hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-display font-bold text-[#3D2B1F] text-lg mb-3">
                  {v.title}
                </h3>
                <p className="text-[#8B6344] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
              The People Behind the Experience
            </p>
            <h2 className="font-display text-3xl font-bold text-[#3D2B1F] mb-4">
              Meet Our Leadership
            </h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#8B6344] flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-white font-display font-black text-2xl">
                    {member.initial}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-[#3D2B1F] text-base">
                  {member.name}
                </h3>
                <p className="text-[#C9A84C] text-xs uppercase tracking-wider mt-1">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-[#FAF7F2]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase font-semibold mb-3">
            Find Us
          </p>
          <h2 className="font-display text-3xl font-bold text-[#3D2B1F] mb-4">
            Our Location
          </h2>
          <div className="gold-divider mb-8" />
          <div className="bg-white rounded-2xl shadow-sm border border-[#E8D8C0] p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl mb-3">📍</div>
                <h4 className="font-semibold text-[#3D2B1F] mb-2">Address</h4>
                <p className="text-[#8B6344] text-sm">
                  Labour Quarters,<br />Gombe 771104,<br />Gombe State, Nigeria
                </p>
              </div>
              <div>
                <div className="text-3xl mb-3">📞</div>
                <h4 className="font-semibold text-[#3D2B1F] mb-2">Phone</h4>
                <a
                  href="tel:+2348068186069"
                  className="text-[#C9A84C] font-semibold hover:underline block"
                >
                  +234 806 818 6069
                </a>
                <p className="text-[#8B6344] text-xs mt-1">24/7 Front Desk</p>
              </div>
              <div>
                <div className="text-3xl mb-3">🕐</div>
                <h4 className="font-semibold text-[#3D2B1F] mb-2">Hours</h4>
                <p className="text-[#8B6344] text-sm">
                  Hotel: Always Open<br />Lounge: 5pm – 2am<br />Restaurant: 6am – 10pm
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 text-center"
        style={{
          background: 'linear-gradient(135deg, #3D2B1F 0%, #5C3D2E 100%)',
        }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-display text-2xl font-bold text-white mb-4">
            Experience Grand Ville for Yourself
          </h2>
          <p className="text-[#E8D8C0] mb-6">
            Join the ranks of our distinguished guests. Book your stay today.
          </p>
          <Link to="/booking" className="btn-gold">
            Make a Reservation
          </Link>
        </div>
      </section>
    </div>
  )
}
