'use client'

import { useState } from 'react'
import { X, Sparkles, CheckCircle } from 'lucide-react'
import type { Restaurant } from '@/types'

interface Props {
  restaurant: Restaurant
  onClose: () => void
}

export default function LeadModal({ restaurant, onClose }: Props) {
  const [form, setForm] = useState({ name: '', email: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />

      {/* Modal */}
      <div
        className="relative w-full max-w-md rounded-3xl overflow-hidden border border-white/10"
        style={{ background: '#111' }}
      >
        {/* Top accent */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5 opacity-70"
          style={{ background: `linear-gradient(90deg, transparent, ${restaurant.primaryColor}, transparent)` }}
        />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors z-10"
        >
          <X size={16} />
        </button>

        <div className="p-8">
          {!submitted ? (
            <>
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: `${restaurant.primaryColor}20`, border: `1px solid ${restaurant.primaryColor}30` }}
              >
                <Sparkles size={24} style={{ color: restaurant.primaryColor }} />
              </div>

              <h3 className="font-display text-2xl mb-2">
                Get Exclusive Offers
              </h3>
              <p className="text-sm text-white/50 mb-6 leading-relaxed">
                Join {restaurant.name}'s VIP list and receive first access to deals, seasonal menus, and special events.
              </p>

              {/* Offer badge */}
              <div
                className="flex items-center gap-3 p-4 rounded-xl mb-6"
                style={{ background: `${restaurant.primaryColor}10`, border: `1px dashed ${restaurant.primaryColor}30` }}
              >
                <span className="font-display text-3xl" style={{ color: restaurant.primaryColor }}>15%</span>
                <div>
                  <p className="text-sm font-medium">OFF your first visit</p>
                  <p className="text-xs text-white/40">Code sent to your email upon signup</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 transition-colors"
                  onFocus={(e) => (e.target.style.borderColor = `${restaurant.primaryColor}60`)}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 transition-colors"
                  onFocus={(e) => (e.target.style.borderColor = `${restaurant.primaryColor}60`)}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl font-medium text-black text-sm transition-all mt-2"
                  style={{ background: loading ? '#666' : restaurant.primaryColor }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Joining...
                    </span>
                  ) : (
                    'Claim My 15% Offer'
                  )}
                </button>
              </form>

              <p className="text-center text-xs text-white/25 mt-4">
                No spam. Unsubscribe anytime. This is a demo.
              </p>
            </>
          ) : (
            <div className="text-center py-8">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: `${restaurant.primaryColor}20` }}
              >
                <CheckCircle size={32} style={{ color: restaurant.primaryColor }} />
              </div>
              <h3 className="font-display text-2xl mb-3">Welcome to the VIP list!</h3>
              <p className="text-sm text-white/50 mb-6 leading-relaxed">
                Thanks, {form.name}! Your 15% discount code has been sent to {form.email}.
              </p>
              <button
                onClick={onClose}
                className="px-8 py-3 rounded-full font-medium text-black text-sm"
                style={{ background: restaurant.primaryColor }}
              >
                Start Exploring
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
