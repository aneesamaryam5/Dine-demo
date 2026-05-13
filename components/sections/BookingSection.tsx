'use client'

import { useState } from 'react'
import { Calendar, Clock, Users, User, Mail, Phone, CheckCircle } from 'lucide-react'
import type { Restaurant } from '@/types'
import { generateRef } from '@/lib/utils'

interface Props {
  restaurant: Restaurant
  onConfirm: (ref: string, details: Record<string, string>) => void
}

export default function BookingSection({ restaurant, onConfirm }: Props) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '2',
    date: '',
    time: '',
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const times = [
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
    '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM',
    '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM',
  ]

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.includes('@')) errs.email = 'Valid email required'
    if (!form.phone.trim()) errs.phone = 'Phone is required'
    if (!form.date) errs.date = 'Date is required'
    if (!form.time) errs.time = 'Time is required'
    return errs
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1200))
    const ref = generateRef('BOOK')
    onConfirm(ref, {
      name: form.name,
      date: form.date,
      time: form.time,
      guests: form.guests,
      restaurant: restaurant.name,
      phone: restaurant.phone,
      address: restaurant.location,
    })
    setSubmitting(false)
    setForm({ name: '', email: '', phone: '', guests: '2', date: '', time: '', notes: '' })
  }

  return (
    <section id="booking" className="py-24 px-4 md:px-6 relative">
      {/* BG */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url(${restaurant.interiorImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(4px)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: restaurant.primaryColor }}>
            Reservations
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4">Reserve Your Table</h2>
          <p className="text-white/50 max-w-md mx-auto text-sm leading-relaxed">
            Secure your dining experience at {restaurant.name}. We look forward to welcoming you.
          </p>
          <div className="mx-auto mt-4 w-16 h-px opacity-60"
            style={{ background: `linear-gradient(90deg, transparent, ${restaurant.primaryColor}, transparent)` }}
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-white/3 border border-white/8">
              <h3 className="font-display text-lg mb-4">Opening Hours</h3>
              <div className="space-y-2.5">
                {restaurant.openingHours.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm">
                    <span className="text-white/50">{h.day}</span>
                    <span className="text-white/80">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-white/3 border border-white/8">
              <h3 className="font-display text-lg mb-4">Contact</h3>
              <div className="space-y-3 text-sm text-white/60">
                <p>{restaurant.location}</p>
                <p style={{ color: restaurant.primaryColor }}>{restaurant.phone}</p>
                <p>{restaurant.email}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-white/40 mb-1.5 tracking-wide">Full Name *</label>
                <div className="relative">
                  <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pl-9 py-3 text-sm text-white placeholder-white/25 focus:border-white/30 transition-colors"
                    style={{ outline: 'none' }}
                    onFocus={(e) => (e.target.style.borderColor = `${restaurant.primaryColor}70`)}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5 tracking-wide">Email *</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pl-9 py-3 text-sm text-white placeholder-white/25 transition-colors"
                    onFocus={(e) => (e.target.style.borderColor = `${restaurant.primaryColor}70`)}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-white/40 mb-1.5 tracking-wide">Phone *</label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pl-9 py-3 text-sm text-white placeholder-white/25 transition-colors"
                    onFocus={(e) => (e.target.style.borderColor = `${restaurant.primaryColor}70`)}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5 tracking-wide">Guests</label>
                <div className="relative">
                  <Users size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pl-9 py-3 text-sm text-white transition-colors appearance-none"
                    onFocus={(e) => (e.target.style.borderColor = `${restaurant.primaryColor}70`)}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  >
                    {[1,2,3,4,5,6,7,8,10,12].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-white/40 mb-1.5 tracking-wide">Date *</label>
                <div className="relative">
                  <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
                  <input
                    type="date"
                    value={form.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pl-9 py-3 text-sm text-white transition-colors"
                    onFocus={(e) => (e.target.style.borderColor = `${restaurant.primaryColor}70`)}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                  {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1.5 tracking-wide">Time *</label>
                <div className="relative">
                  <Clock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none z-10" />
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pl-9 py-3 text-sm text-white transition-colors appearance-none"
                    onFocus={(e) => (e.target.style.borderColor = `${restaurant.primaryColor}70`)}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  >
                    <option value="">Select time</option>
                    {times.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs text-white/40 mb-1.5 tracking-wide">Special Requests</label>
              <textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Dietary restrictions, special occasions, seating preferences..."
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 transition-colors resize-none"
                onFocus={(e) => (e.target.style.borderColor = `${restaurant.primaryColor}70`)}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-full font-medium text-black text-sm tracking-wide transition-all duration-300 relative overflow-hidden"
              style={{
                background: submitting ? '#666' : restaurant.primaryColor,
                boxShadow: submitting ? 'none' : `0 0 30px ${restaurant.primaryColor}30`,
              }}
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Confirming Reservation...
                </span>
              ) : (
                'Confirm Reservation'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
