import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/gallery')({
  component: GalleryPage,
  head: () => ({
    meta: [
      { title: 'Photo Gallery | Grand Ville Hotel & Majestic Lounge | Gombe' },
      {
        name: 'description',
        content:
          'Explore the Grand Ville Hotel & Majestic Lounge photo gallery — rooms, suites, lounge, dining, and more from Gombe\'s most prestigious hospitality destination.',
      },
    ],
  }),
})

const galleryItems = [
  { id: 1, cat: 'hotel', label: 'Hotel Exterior', bg: 'img-hotel', icon: '🏨' },
  { id: 2, cat: 'rooms', label: 'Standard Room', bg: 'img-room-standard', icon: '🛏️' },
  { id: 3, cat: 'lounge', label: 'Majestic Lounge', bg: 'img-lounge', icon: '🍸' },
  { id: 4, cat: 'rooms', label: 'Deluxe Room', bg: 'img-room-deluxe', icon: '🛏️' },
  { id: 5, cat: 'rooms', label: 'Executive Suite', bg: 'img-room-exec', icon: '🛎️' },
  { id: 6, cat: 'lounge', label: 'Bar Area', bg: 'img-lounge', icon: '🥃' },
  { id: 7, cat: 'rooms', label: 'Presidential Suite', bg: 'img-room-presidential', icon: '👑' },
  { id: 8, cat: 'hotel', label: 'Lobby', bg: 'img-hotel', icon: '🛋️' },
  { id: 9, cat: 'lounge', label: 'VIP Section', bg: 'img-lounge', icon: '⭐' },
  { id: 10, cat: 'hotel', label: 'Restaurant', bg: 'img-hotel', icon: '🍽️' },
  { id: 11, cat: 'rooms', label: 'Suite Bathroom', bg: 'img-room-exec', icon: '🛁' },
  { id: 12, cat: 'lounge', label: 'Stage & Dance Floor', bg: 'img-lounge', icon: '🎵' },
  { id: 13, cat: 'hotel', label: 'Pool Area', bg: 'img-hotel', icon: '🏊' },
  { id: 14, cat: 'rooms', label: 'Room Interior', bg: 'img-room-deluxe', icon: '🪑' },
  { id: 15, cat: 'lounge', label: 'Cocktail Bar', bg: 'img-lounge', icon: '🍹' },
  { id: 16, cat: 'hotel', label: 'Conference Room', bg: 'img-hotel', icon: '💼' },
]

const categories = [
  { id: 'all', label: 'All Photos' },
  { id: 'hotel', label: 'Hotel' },
  { id: 'rooms', label: 'Rooms & Suites' },
  { id: 'lounge', label: 'Majestic Lounge' },
]

function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxItem, setLightboxItem] = useState<(typeof galleryItems)[number] | null>(null)
  const [lightboxIdx, setLightboxIdx] = useState(0)

  const filtered =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((g) => g.cat === activeCategory)

  const openLightbox = (item: typeof galleryItems[number], idx: number) => {
    setLightboxItem(item)
    setLightboxIdx(idx)
  }

  const closeLightbox = () => setLightboxItem(null)

  const prevItem = () => {
    const newIdx = (lightboxIdx - 1 + filtered.length) % filtered.length
    setLightboxItem(filtered[newIdx])
    setLightboxIdx(newIdx)
  }

  const nextItem = () => {
    const newIdx = (lightboxIdx + 1) % filtered.length
    setLightboxItem(filtered[newIdx])
    setLightboxIdx(newIdx)
  }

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
            Visual Tour
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white mb-4">
            Our Gallery
          </h1>
          <p className="font-cormorant text-xl italic text-[#E8D8C0] max-w-2xl mx-auto">
            A glimpse into the world of Grand Ville — where every frame tells a story of luxury.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="py-6 bg-white border-b border-[#E8D8C0] sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex justify-center gap-3 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-[#C9A84C] text-[#3D2B1F] shadow-md'
                  : 'border border-[#E8D8C0] text-[#8B6344] hover:border-[#C9A84C] hover:text-[#C9A84C]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery grid */}
      <section className="py-12 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                className="gallery-item rounded-xl overflow-hidden cursor-pointer shadow-sm"
                style={{ aspectRatio: idx % 5 === 0 ? '1/1.3' : '1/1' }}
                onClick={() => openLightbox(item, idx)}
                role="button"
                aria-label={`View ${item.label}`}
              >
                <div className={`w-full h-full ${item.bg} flex flex-col justify-between p-4 min-h-[180px]`}>
                  <div className="self-end text-2xl">{item.icon}</div>
                  <div className="bg-black/40 rounded-lg px-3 py-2 backdrop-blur-sm self-start">
                    <p className="text-white text-xs font-medium">{item.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-[#8B6344] py-20">
              No photos in this category yet.
            </p>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="lightbox-overlay"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 text-white text-4xl w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Close"
          >
            ×
          </button>

          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10 text-2xl"
            onClick={(e) => { e.stopPropagation(); prevItem() }}
            aria-label="Previous"
          >
            ‹
          </button>

          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10 text-2xl"
            onClick={(e) => { e.stopPropagation(); nextItem() }}
            aria-label="Next"
          >
            ›
          </button>

          <div
            className={`${lightboxItem.bg} w-full max-w-2xl rounded-2xl flex flex-col items-center justify-center p-12 mx-4`}
            style={{ minHeight: 400 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-8xl mb-6">{lightboxItem.icon}</div>
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              {lightboxItem.label}
            </h3>
            <p className="text-white/60 text-sm">
              Grand Ville Hotel & Majestic Lounge
            </p>
            <p className="text-white/40 text-xs mt-4">
              {lightboxIdx + 1} / {filtered.length}
            </p>
          </div>
        </div>
      )}

      {/* Book CTA */}
      <section
        className="py-16 text-center"
        style={{
          background: 'linear-gradient(135deg, #3D2B1F 0%, #5C3D2E 100%)',
        }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-display text-2xl font-bold text-white mb-3">
            Like What You See?
          </h2>
          <p className="text-[#E8D8C0] mb-6">
            Experience it in person. Book your room or reserve a lounge table today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="/booking" className="btn-gold">
              Book a Room
            </a>
            <a
              href="https://wa.me/2348068186069"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
