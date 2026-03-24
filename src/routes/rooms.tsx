import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/rooms')({
  component: RoomsPage,
  head: () => ({
    meta: [
      { title: 'Rooms & Suites | Grand Ville Hotel | Gombe, Nigeria' },
      {
        name: 'description',
        content:
          'Explore our luxurious rooms and suites at Grand Ville Hotel. From Standard Rooms to the Presidential Suite — all designed for ultimate comfort in Gombe, Nigeria.',
      },
    ],
  }),
})

const rooms = [
  {
    name: 'Standard Room',
    price: '₦25,000',
    per: 'per night',
    badge: 'Most Popular',
    badgeColor: 'bg-[#C9A84C] text-[#3D2B1F]',
    img: 'img-room-standard',
    shortDesc:
      'The perfect blend of comfort and value. Ideal for solo travellers and short business trips.',
    desc: 'Our Standard Rooms offer a beautifully designed retreat with everything you need for a comfortable stay. Furnished with a plush queen-size bed, contemporary décor, and modern en-suite bathroom, this room is your home away from home in Gombe.',
    amenities: [
      'Queen-size bed with premium linens',
      'En-suite bathroom with hot water',
      'Air conditioning',
      'High-speed Wi-Fi',
      'Flat-screen TV (cable)',
      'Mini refrigerator',
      'Work desk',
      'Daily housekeeping',
    ],
    maxOccupancy: 2,
    size: '28 sqm',
  },
  {
    name: 'Deluxe Room',
    price: '₦45,000',
    per: 'per night',
    badge: 'Great Value',
    badgeColor: 'bg-[#8B6344] text-white',
    img: 'img-room-deluxe',
    shortDesc:
      'Elevated space and premium touches for discerning travellers who appreciate the finer details.',
    desc: 'Step into elevated comfort with our Deluxe Rooms. Featuring a king-size bed, city views, and an enhanced bathroom with premium toiletries, the Deluxe Room provides a sophisticated retreat with generous space for relaxation.',
    amenities: [
      'King-size bed with premium linens',
      'City view from large windows',
      'Rainfall shower & soaking tub',
      'Air conditioning with smart control',
      'High-speed Wi-Fi',
      'Large flat-screen TV',
      'Minibar',
      'Lounge access (2 passes)',
      'Complimentary breakfast',
      'Twice-daily housekeeping',
    ],
    maxOccupancy: 2,
    size: '40 sqm',
  },
  {
    name: 'Executive Suite',
    price: '₦75,000',
    per: 'per night',
    badge: 'Best Experience',
    badgeColor: 'bg-[#5C3D2E] text-white',
    img: 'img-room-exec',
    shortDesc:
      'A complete luxury suite with separate living area, jacuzzi, and dedicated concierge service.',
    desc: 'The Executive Suite redefines luxury in Gombe. With a generous separate living area, premium furnishings, walk-in closet, and an indulgent jacuzzi, this suite is designed for guests who expect nothing but the best. A dedicated concierge is at your disposal around the clock.',
    amenities: [
      'Separate bedroom and living area',
      'King-size four-poster bed',
      'Jacuzzi and walk-in shower',
      'Walk-in wardrobe',
      'Private balcony',
      'Fully stocked minibar',
      'Smart TV in both rooms',
      'Dedicated concierge',
      'Priority lounge access',
      'Complimentary breakfast & dinner',
      'Airport transfer (on request)',
    ],
    maxOccupancy: 3,
    size: '65 sqm',
  },
  {
    name: 'Presidential Suite',
    price: '₦150,000',
    per: 'per night',
    badge: 'Ultimate Luxury',
    badgeColor: 'bg-[#3D2B1F] text-[#C9A84C]',
    img: 'img-room-presidential',
    shortDesc:
      'The pinnacle of luxury. Gombe\'s most prestigious accommodation, reserved for those who demand the extraordinary.',
    desc: 'The Presidential Suite is the crown jewel of Grand Ville Hotel. This sprawling, magnificently appointed suite offers two bedrooms, a grand dining area, a full kitchen, private gym corner, and panoramic views of Gombe City. Every amenity, every service, every detail is crafted to deliver an experience of absolute opulence. This is not just accommodation — it is a statement.',
    amenities: [
      '2 bedrooms (king-size beds)',
      'Grand living and dining area',
      'Fully equipped kitchenette',
      'Jacuzzi + rain shower + steam room',
      'Private bar with butler service',
      'Panoramic city views',
      'Private gym corner',
      'Smart home controls throughout',
      'Dedicated 24/7 butler',
      'All meals included (full board)',
      'Complimentary airport transfer',
      'VIP lounge & event privileges',
    ],
    maxOccupancy: 4,
    size: '120 sqm',
  },
]

function RoomsPage() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative pt-32 pb-20"
        style={{
          background: 'linear-gradient(135deg, #3D2B1F 0%, #5C3D2E 60%, #8B6344 100%)',
        }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-[#E8C97A] text-xs tracking-[0.4em] uppercase font-medium mb-3">
            Accommodation
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white mb-4">
            Rooms & Suites
          </h1>
          <p className="font-cormorant text-xl italic text-[#E8D8C0] max-w-2xl mx-auto">
            Four distinct categories of luxury, each designed to elevate your stay to new heights.
          </p>
        </div>
      </section>

      {/* Room filters / pricing summary */}
      <section className="py-8 bg-white border-b border-[#E8D8C0] sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-3 justify-center md:justify-between items-center">
          <p className="text-[#8B6344] text-sm">
            All rooms include complimentary Wi-Fi, AC, and 24/7 room service
          </p>
          <div className="flex gap-3 flex-wrap justify-center">
            {rooms.map((r) => (
              <a
                key={r.name}
                href={`#${r.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-xs font-semibold text-[#5C3D2E] hover:text-[#C9A84C] transition-colors border border-[#E8D8C0] px-3 py-1.5 rounded-full hover:border-[#C9A84C]"
              >
                {r.name} — {r.price}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Room listings */}
      <section className="py-16 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          {rooms.map((room, idx) => (
            <div
              key={room.name}
              id={room.name.toLowerCase().replace(/\s+/g, '-')}
              className={`bg-white rounded-3xl shadow-sm border border-[#E8D8C0] overflow-hidden grid md:grid-cols-2 gap-0 ${idx % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}
            >
              {/* Image */}
              <div className={`${room.img} min-h-72 md:min-h-auto flex flex-col justify-between p-6`}>
                <span className={`self-start text-xs font-bold px-3 py-1.5 rounded-full ${room.badgeColor}`}>
                  {room.badge}
                </span>
                <div className="text-white">
                  <p className="font-cormorant text-4xl italic opacity-40">
                    {room.size}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 md:p-10">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#3D2B1F] mb-1">
                  {room.name}
                </h2>
                <p className="text-[#C9A84C] text-sm font-medium mb-3">
                  Max {room.maxOccupancy} guests &bull; {room.size}
                </p>
                <p className="text-[#5C3D2E] leading-relaxed mb-4 italic font-cormorant text-lg">
                  {room.shortDesc}
                </p>
                <p className="text-[#8B6344] text-sm leading-relaxed mb-6">
                  {room.desc}
                </p>

                {/* Amenities */}
                <h4 className="font-semibold text-[#3D2B1F] text-sm uppercase tracking-wider mb-3">
                  Included Amenities
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-6">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-sm text-[#5C3D2E]">
                      <span className="text-[#C9A84C] mt-0.5 flex-shrink-0">✓</span>
                      {a}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between flex-wrap gap-4 border-t border-[#E8D8C0] pt-6">
                  <div>
                    <span className="text-3xl font-bold text-[#C9A84C]">
                      {room.price}
                    </span>
                    <span className="text-[#8B6344] text-sm ml-2">{room.per}</span>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href="tel:+2348068186069"
                      className="btn-outline-gold text-xs px-4 py-2 flex items-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      Call
                    </a>
                    <Link
                      to="/booking"
                      className="btn-gold text-xs px-5 py-2"
                    >
                      Book This Room
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Included in all rooms */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="font-display text-2xl font-bold text-[#3D2B1F] mb-3">
            Included with Every Room
          </h2>
          <div className="gold-divider mb-8" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: '🛁', label: 'Premium Bathroom' },
              { icon: '📶', label: 'High-Speed Wi-Fi' },
              { icon: '❄️', label: 'Climate Control' },
              { icon: '🍳', label: '24/7 Room Service' },
              { icon: '🔒', label: 'In-Room Safe' },
              { icon: '📺', label: 'Cable TV' },
              { icon: '🧹', label: 'Daily Housekeeping' },
              { icon: '🚗', label: 'Secure Parking' },
            ].map((f) => (
              <div
                key={f.label}
                className="bg-[#FAF7F2] rounded-xl p-4 border border-[#E8D8C0] text-center"
              >
                <div className="text-3xl mb-2">{f.icon}</div>
                <p className="text-sm font-medium text-[#3D2B1F]">{f.label}</p>
              </div>
            ))}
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
          <h2 className="font-display text-2xl font-bold text-white mb-3">
            Ready to Experience Grand Ville?
          </h2>
          <p className="text-[#E8D8C0] mb-6">
            Book directly for the best rates. Call us for group bookings or
            special requirements.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/booking" className="btn-gold">
              Book Online Now
            </Link>
            <a
              href="tel:+2348068186069"
              className="btn-outline-gold flex items-center gap-2"
            >
              +234 806 818 6069
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
