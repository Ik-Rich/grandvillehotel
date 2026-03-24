import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: 'Contact Us | Grand Ville Hotel & Majestic Lounge | Gombe' },
      {
        name: 'description',
        content:
          'Get in touch with Grand Ville Hotel & Majestic Lounge. Call, WhatsApp, or send us a message. Located in Labour Quarters, Gombe 771104, Nigeria.',
      },
    ],
  }),
})

type FormErrors = {
  name?: string
  email?: string
  phone?: string
  subject?: string
  message?: string
}

function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const validate = (): boolean => {
    const newErrors: FormErrors = {}
    if (!form.name.trim()) newErrors.name = 'Please enter your full name.'
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      newErrors.email = 'Please enter a valid email address.'
    if (!form.phone.trim() || form.phone.trim().length < 7)
      newErrors.phone = 'Please enter a valid phone number.'
    if (!form.subject.trim()) newErrors.subject = 'Please select a subject.'
    if (!form.message.trim() || form.message.trim().length < 20)
      newErrors.message = 'Message must be at least 20 characters.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1200))
    setSubmitting(false)
    setSubmitted(true)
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
            Get in Touch
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white mb-4">
            Contact Us
          </h1>
          <p className="font-cormorant text-xl italic text-[#E8D8C0] max-w-2xl mx-auto">
            Our team is available 24/7 to assist with reservations, enquiries, and event planning.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '📞',
                title: 'Call Us',
                primary: '+234 806 818 6069',
                secondary: '24/7 Front Desk',
                href: 'tel:+2348068186069',
                cta: 'Click to Call',
              },
              {
                icon: '💬',
                title: 'WhatsApp',
                primary: '+234 806 818 6069',
                secondary: 'Fastest response',
                href: 'https://wa.me/2348068186069',
                cta: 'Open WhatsApp',
                external: true,
              },
              {
                icon: '✉️',
                title: 'Email',
                primary: 'info@grandvillehotel.ng',
                secondary: 'Response within 2 hours',
                href: 'mailto:info@grandvillehotel.ng',
                cta: 'Send Email',
              },
            ].map((c) => (
              <div
                key={c.title}
                className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#E8D8C0] text-center hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-3">{c.icon}</div>
                <h3 className="font-display font-bold text-[#3D2B1F] text-lg mb-1">
                  {c.title}
                </h3>
                <p className="font-semibold text-[#C9A84C] mb-1">{c.primary}</p>
                <p className="text-[#8B6344] text-xs mb-4">{c.secondary}</p>
                <a
                  href={c.href}
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noopener noreferrer' : undefined}
                  className="btn-gold text-xs px-5 py-2.5 inline-block"
                >
                  {c.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Address */}
      <section className="py-16 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3D2B1F] mb-2">
              Send Us a Message
            </h2>
            <p className="text-[#8B6344] text-sm mb-6">
              Fill out the form below and we'll get back to you within 2 hours.
            </p>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-display text-xl font-bold text-green-800 mb-2">
                  Message Sent!
                </h3>
                <p className="text-green-700 text-sm">
                  Thank you for reaching out. A member of our team will contact
                  you within 2 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`form-input ${errors.name ? 'error' : ''}`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name}</p>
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
                      className={`form-input ${errors.phone ? 'error' : ''}`}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={`form-input ${errors.email ? 'error' : ''}`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label className="form-label">Subject *</label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={`form-input ${errors.subject ? 'error' : ''}`}
                  >
                    <option value="">Select a subject…</option>
                    <option>Room Reservation Enquiry</option>
                    <option>Lounge VIP Reservation</option>
                    <option>Event & Conference Booking</option>
                    <option>Group Booking</option>
                    <option>Feedback & Complaints</option>
                    <option>General Enquiry</option>
                  </select>
                  {errors.subject && (
                    <p className="text-red-500 text-xs mt-1">{errors.subject}</p>
                  )}
                </div>
                <div>
                  <label className="form-label">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us how we can help you…"
                    className={`form-input resize-none ${errors.message ? 'error' : ''}`}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold w-full py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          {/* Address / Info */}
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3D2B1F] mb-6">
              Visit Us in Gombe
            </h2>

            <div className="bg-white rounded-2xl p-6 border border-[#E8D8C0] mb-6">
              <h3 className="font-semibold text-[#3D2B1F] mb-4">Address</h3>
              <div className="space-y-3 text-sm text-[#5C3D2E]">
                <div className="flex gap-3">
                  <span className="text-[#C9A84C] text-lg">📍</span>
                  <div>
                    <p className="font-medium">Grand Ville Hotel & Majestic Lounge</p>
                    <p>Labour Quarters</p>
                    <p>Gombe 771104</p>
                    <p>Gombe State, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#E8D8C0] mb-6">
              <h3 className="font-semibold text-[#3D2B1F] mb-4">Operating Hours</h3>
              <div className="space-y-2 text-sm">
                {[
                  { label: 'Hotel (Front Desk)', value: '24 hours, 7 days' },
                  { label: 'Restaurant', value: '6:00 AM – 10:00 PM' },
                  { label: 'Room Service', value: '24 hours' },
                  { label: 'Majestic Lounge', value: '5:00 PM – 2:00 AM' },
                  { label: 'Conference Facilities', value: '8:00 AM – 8:00 PM' },
                ].map((h) => (
                  <div key={h.label} className="flex justify-between">
                    <span className="text-[#8B6344]">{h.label}</span>
                    <span className="font-medium text-[#3D2B1F]">{h.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#3D2B1F] rounded-2xl p-6 text-center">
              <p className="text-[#E8C97A] text-xs uppercase tracking-wider mb-2">
                Need Immediate Help?
              </p>
              <p className="text-white font-display text-xl font-bold mb-4">
                Call or WhatsApp Us Now
              </p>
              <div className="flex gap-3 justify-center">
                <a
                  href="tel:+2348068186069"
                  className="btn-gold text-xs px-4 py-2.5 flex items-center gap-1.5"
                >
                  📞 Call
                </a>
                <a
                  href="https://wa.me/2348068186069"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold text-xs px-4 py-2.5 flex items-center gap-1.5"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
