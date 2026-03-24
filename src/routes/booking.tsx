import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/booking')({
  component: BookingPage,
  head: () => ({
    meta: [
      { title: 'Book a Room | Grand Ville Hotel & Majestic Lounge | Gombe' },
      {
        name: 'description',
        content:
          'Book your stay at Grand Ville Hotel in Gombe, Nigeria. Standard Room from ₦25,000/night. Fast, secure online reservation with instant confirmation.',
      },
    ],
  }),
})

const rooms = [
  { value: 'standard', label: 'Standard Room — ₦25,000/night', price: 25000 },
  { value: 'deluxe', label: 'Deluxe Room — ₦45,000/night', price: 45000 },
  { value: 'executive', label: 'Executive Suite — ₦75,000/night', price: 75000 },
  { value: 'presidential', label: 'Presidential Suite — ₦150,000/night', price: 150000 },
]

type FormErrors = {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  roomType?: string
  checkIn?: string
  checkOut?: string
  guests?: string
  specialRequests?: string
}

function getTodayStr() {
  return new Date().toISOString().split('T')[0]
}

function getTomorrowStr() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
}

function calcNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0
  const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime()
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)))
}

function formatNaira(amount: number) {
  return `₦${amount.toLocaleString('en-NG')}`
}

function BookingPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    roomType: '',
    checkIn: getTodayStr(),
    checkOut: getTomorrowStr(),
    guests: '1',
    specialRequests: '',
    agreeTerms: false,
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [bookingRef, setBookingRef] = useState('')

  const selectedRoom = rooms.find((r) => r.value === form.roomType)
  const nights = calcNights(form.checkIn, form.checkOut)
  const subtotal = selectedRoom ? selectedRoom.price * nights : 0
  const tax = Math.round(subtotal * 0.075)
  const total = subtotal + tax

  const validate = (): boolean => {
    const e: FormErrors = {}
    if (!form.firstName.trim()) e.firstName = 'First name is required.'
    if (!form.lastName.trim()) e.lastName = 'Last name is required.'
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      e.email = 'A valid email address is required.'
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10)
      e.phone = 'A valid phone number is required.'
    if (!form.roomType) e.roomType = 'Please select a room type.'
    if (!form.checkIn) e.checkIn = 'Check-in date is required.'
    if (!form.checkOut) e.checkOut = 'Check-out date is required.'
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn)
      e.checkOut = 'Check-out must be after check-in.'
    if (!form.guests || Number(form.guests) < 1)
      e.guests = 'Number of guests is required.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) {
      // Scroll to first error
      const firstError = document.querySelector('.error')
      firstError?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    if (!form.agreeTerms) {
      alert('Please agree to our terms and conditions to proceed.')
      return
    }
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1500))
    const ref = 'GV' + Date.now().toString(36).toUpperCase()
    setBookingRef(ref)
    setSubmitting(false)
    setSubmitted(true)
  }

  const errorClass = (field: keyof FormErrors) =>
    errors[field] ? 'form-input error' : 'form-input'

  if (submitted) {
    return (
      <div
        className="min-h-screen pt-24 pb-16 flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #3D2B1F 0%, #5C3D2E 60%, #8B6344 100%)',
        }}
      >
        <div className="max-w-lg w-full mx-4 bg-white rounded-3xl p-10 text-center shadow-2xl">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="font-display text-3xl font-black text-[#3D2B1F] mb-2">
            Booking Request Received!
          </h1>
          <p className="text-[#C9A84C] font-bold text-lg mb-4">
            Reference: {bookingRef}
          </p>
          <p className="text-[#5C3D2E] mb-2">
            Thank you, <strong>{form.firstName}</strong>! Your booking request
            for the <strong>{selectedRoom?.label.split(' —')[0]}</strong> has
            been received.
          </p>
          <p className="text-[#8B6344] text-sm mb-6">
            Our team will confirm your reservation via phone or email within 30
            minutes. Please keep your reference number safe.
          </p>

          <div className="bg-[#FAF7F2] rounded-xl p-4 mb-6 text-left text-sm space-y-2 border border-[#E8D8C0]">
            <div className="flex justify-between">
              <span className="text-[#8B6344]">Check-in</span>
              <span className="font-semibold text-[#3D2B1F]">{form.checkIn}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8B6344]">Check-out</span>
              <span className="font-semibold text-[#3D2B1F]">{form.checkOut}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8B6344]">Guests</span>
              <span className="font-semibold text-[#3D2B1F]">{form.guests}</span>
            </div>
            <div className="flex justify-between border-t border-[#E8D8C0] pt-2 mt-2">
              <span className="font-bold text-[#3D2B1F]">Total Estimate</span>
              <span className="font-bold text-[#C9A84C]">{formatNaira(total)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="tel:+2348068186069"
              className="btn-gold flex-1 py-3 text-sm text-center"
            >
              📞 Call to Confirm
            </a>
            <a
              href="/"
              className="btn-outline-gold flex-1 py-3 text-sm text-center"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>
    )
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
            Reservations
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white mb-4">
            Book Your Stay
          </h1>
          <p className="font-cormorant text-xl italic text-[#E8D8C0] max-w-2xl mx-auto">
            Complete your reservation in minutes. Our team will confirm within 30 minutes.
          </p>
        </div>
      </section>

      {/* Booking form */}
      <section className="py-16 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Form */}
            <div className="lg:col-span-2">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-3xl p-8 shadow-sm border border-[#E8D8C0]"
              >
                <h2 className="font-display text-2xl font-bold text-[#3D2B1F] mb-6">
                  Guest Information
                </h2>

                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="form-label">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="First name"
                      className={errorClass('firstName')}
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label className="form-label">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="Last name"
                      className={errorClass('lastName')}
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={errorClass('email')}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+234 xxx xxx xxxx"
                      className={errorClass('phone')}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="border-t border-[#E8D8C0] pt-6 mt-6">
                  <h2 className="font-display text-2xl font-bold text-[#3D2B1F] mb-6">
                    Reservation Details
                  </h2>

                  <div className="mb-5">
                    <label className="form-label">Room Type *</label>
                    <select
                      name="roomType"
                      value={form.roomType}
                      onChange={handleChange}
                      className={errorClass('roomType')}
                    >
                      <option value="">Select a room…</option>
                      {rooms.map((r) => (
                        <option key={r.value} value={r.value}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                    {errors.roomType && (
                      <p className="text-red-500 text-xs mt-1">{errors.roomType}</p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-3 gap-5 mb-5">
                    <div>
                      <label className="form-label">Check-in Date *</label>
                      <input
                        type="date"
                        name="checkIn"
                        value={form.checkIn}
                        min={getTodayStr()}
                        onChange={handleChange}
                        className={errorClass('checkIn')}
                      />
                      {errors.checkIn && (
                        <p className="text-red-500 text-xs mt-1">{errors.checkIn}</p>
                      )}
                    </div>
                    <div>
                      <label className="form-label">Check-out Date *</label>
                      <input
                        type="date"
                        name="checkOut"
                        value={form.checkOut}
                        min={form.checkIn || getTodayStr()}
                        onChange={handleChange}
                        className={errorClass('checkOut')}
                      />
                      {errors.checkOut && (
                        <p className="text-red-500 text-xs mt-1">{errors.checkOut}</p>
                      )}
                    </div>
                    <div>
                      <label className="form-label">Guests *</label>
                      <select
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        className={errorClass('guests')}
                      >
                        {[1, 2, 3, 4].map((n) => (
                          <option key={n} value={n}>
                            {n} Guest{n > 1 ? 's' : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="form-label">Special Requests (optional)</label>
                    <textarea
                      name="specialRequests"
                      value={form.specialRequests}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Early check-in, specific floor preference, dietary requirements, etc."
                      className="form-input resize-none"
                    />
                  </div>

                  <div className="flex items-start gap-3 mb-6">
                    <input
                      type="checkbox"
                      id="agreeTerms"
                      name="agreeTerms"
                      checked={form.agreeTerms}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 accent-[#C9A84C]"
                    />
                    <label htmlFor="agreeTerms" className="text-sm text-[#5C3D2E]">
                      I agree to the{' '}
                      <span className="text-[#C9A84C] cursor-pointer hover:underline">
                        Terms & Conditions
                      </span>{' '}
                      and{' '}
                      <span className="text-[#C9A84C] cursor-pointer hover:underline">
                        Cancellation Policy
                      </span>
                      . Payment is due on arrival. Free cancellation up to 24
                      hours before check-in.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Processing Reservation…' : 'Confirm Reservation Request'}
                  </button>

                  <p className="text-center text-[#8B6344] text-xs mt-3">
                    Our team will call to confirm within 30 minutes of your
                    booking request.
                  </p>
                </div>
              </form>
            </div>

            {/* Sidebar summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-5">
                {/* Price summary */}
                <div className="bg-white rounded-2xl p-6 border border-[#E8D8C0] shadow-sm">
                  <h3 className="font-display font-bold text-[#3D2B1F] text-lg mb-4">
                    Booking Summary
                  </h3>
                  {selectedRoom ? (
                    <>
                      <div className={`${selectedRoom.value === 'standard' ? 'img-room-standard' : selectedRoom.value === 'deluxe' ? 'img-room-deluxe' : selectedRoom.value === 'executive' ? 'img-room-exec' : 'img-room-presidential'} rounded-xl h-28 flex items-end p-3 mb-4`}>
                        <span className="text-white text-sm font-medium bg-black/40 px-2 py-1 rounded text-xs">
                          {selectedRoom.label.split(' —')[0]}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-[#5C3D2E]">
                          <span>Room rate</span>
                          <span>{formatNaira(selectedRoom.price)}/night</span>
                        </div>
                        <div className="flex justify-between text-[#5C3D2E]">
                          <span>Nights</span>
                          <span>{nights}</span>
                        </div>
                        <div className="flex justify-between text-[#5C3D2E]">
                          <span>Subtotal</span>
                          <span>{formatNaira(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-[#5C3D2E]">
                          <span>Service charge (7.5%)</span>
                          <span>{formatNaira(tax)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-[#3D2B1F] border-t border-[#E8D8C0] pt-2 mt-2 text-base">
                          <span>Total Estimate</span>
                          <span className="text-[#C9A84C]">{formatNaira(total)}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-6 text-[#8B6344] text-sm">
                      <div className="text-3xl mb-2">🛏️</div>
                      <p>Select a room to see pricing</p>
                    </div>
                  )}
                </div>

                {/* Contact alternatives */}
                <div className="bg-[#3D2B1F] rounded-2xl p-6 text-center">
                  <p className="text-[#E8C97A] text-xs uppercase tracking-wider mb-2">
                    Prefer to Book by Phone?
                  </p>
                  <p className="text-white text-sm mb-4">
                    Call or WhatsApp us for instant confirmation.
                  </p>
                  <div className="space-y-2">
                    <a
                      href="tel:+2348068186069"
                      className="btn-gold w-full block text-center text-xs py-3"
                    >
                      📞 +234 806 818 6069
                    </a>
                    <a
                      href="https://wa.me/2348068186069?text=I%20want%20to%20book%20a%20room%20at%20Grand%20Ville%20Hotel"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-gold w-full block text-center text-xs py-3"
                    >
                      💬 WhatsApp Us
                    </a>
                  </div>
                </div>

                {/* Policies */}
                <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E8D8C0] text-sm">
                  <h4 className="font-semibold text-[#3D2B1F] mb-3">
                    Booking Policies
                  </h4>
                  <ul className="space-y-2 text-[#8B6344] text-xs">
                    <li>✓ Free cancellation up to 24 hours before check-in</li>
                    <li>✓ Payment accepted on arrival (cash & transfer)</li>
                    <li>✓ Check-in: 2:00 PM | Check-out: 12:00 PM</li>
                    <li>✓ Pets not permitted</li>
                    <li>✓ Smoking in designated areas only</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
