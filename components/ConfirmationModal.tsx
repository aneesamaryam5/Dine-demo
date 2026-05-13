'use client'

import { X, CheckCircle, Calendar, Users, Clock, Phone, MapPin, Package } from 'lucide-react'
import type { Restaurant } from '@/types'

interface Props {
  type: 'booking' | 'order'
  ref_: string
  details: Record<string, string>
  restaurant: Restaurant
  onClose: () => void
}

export default function ConfirmationModal({ type, ref_, details, restaurant, onClose }: Props) {
  const isBooking = type === 'booking'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-3xl overflow-hidden border border-white/10 bg-[#111]">
        {/* Top accent */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5 opacity-80"
          style={{ background: `linear-gradient(90deg, transparent, ${restaurant.primaryColor}, transparent)` }}
        />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center transition-colors"
        >
          <X size={16} />
        </button>

        <div className="p-8 text-center">
          {/* Success icon with animation */}
          <div className="relative mx-auto w-20 h-20 mb-6">
            <div
              className="absolute inset-0 rounded-full opacity-20 animate-ping"
              style={{ background: restaurant.primaryColor }}
            />
            <div
              className="relative w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: `${restaurant.primaryColor}20`, border: `2px solid ${restaurant.primaryColor}40` }}
            >
              <CheckCircle size={36} style={{ color: restaurant.primaryColor }} />
            </div>
          </div>

          <h3 className="font-display text-2xl mb-2">
            {isBooking ? 'Reservation Confirmed!' : 'Order Placed!'}
          </h3>
          <p className="text-sm text-white/50 mb-6 leading-relaxed">
            {isBooking
              ? `Your table at ${restaurant.name} has been reserved successfully.`
              : `Your order has been sent to ${restaurant.name}.`}
          </p>

          {/* Reference number */}
          <div
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-6"
            style={{
              background: `${restaurant.primaryColor}12`,
              border: `1px dashed ${restaurant.primaryColor}40`,
            }}
          >
            <span className="text-xs text-white/40 uppercase tracking-widest">Ref:</span>
            <span
              className="font-mono text-lg font-bold tracking-wider"
              style={{ color: restaurant.primaryColor }}
            >
              {ref_}
            </span>
          </div>

          {/* Details */}
          <div className="text-left bg-white/4 rounded-2xl p-5 space-y-3 mb-6">
            {isBooking ? (
              <>
                {details.name && (
                  <div className="flex items-center gap-3 text-sm">
                    <Users size={14} className="text-white/30 flex-shrink-0" />
                    <span className="text-white/50">Name:</span>
                    <span className="text-white/80">{details.name}</span>
                  </div>
                )}
                {details.date && (
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar size={14} className="text-white/30 flex-shrink-0" />
                    <span className="text-white/50">Date:</span>
                    <span className="text-white/80">{new Date(details.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                )}
                {details.time && (
                  <div className="flex items-center gap-3 text-sm">
                    <Clock size={14} className="text-white/30 flex-shrink-0" />
                    <span className="text-white/50">Time:</span>
                    <span className="text-white/80">{details.time}</span>
                  </div>
                )}
                {details.guests && (
                  <div className="flex items-center gap-3 text-sm">
                    <Users size={14} className="text-white/30 flex-shrink-0" />
                    <span className="text-white/50">Guests:</span>
                    <span className="text-white/80">{details.guests}</span>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center gap-3 text-sm">
                <Package size={14} className="text-white/30 flex-shrink-0" />
                <span className="text-white/50">Status:</span>
                <span className="text-green-400">Being Prepared</span>
              </div>
            )}

            <div className="pt-2 border-t border-white/6 mt-2">
              {details.phone && (
                <div className="flex items-center gap-3 text-sm mt-2">
                  <Phone size={14} className="text-white/30 flex-shrink-0" />
                  <span className="text-white/50">Contact:</span>
                  <span style={{ color: restaurant.primaryColor }}>{details.phone}</span>
                </div>
              )}
              {details.address && (
                <div className="flex items-start gap-3 text-sm mt-2">
                  <MapPin size={14} className="text-white/30 flex-shrink-0 mt-0.5" />
                  <span className="text-white/50">Address:</span>
                  <span className="text-white/70">{details.address}</span>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-full font-medium text-black text-sm transition-all"
            style={{ background: restaurant.primaryColor }}
          >
            Done
          </button>

          <p className="text-center text-xs text-white/20 mt-4">
            This is a demo confirmation. No real booking was made.
          </p>
        </div>
      </div>
    </div>
  )
}
