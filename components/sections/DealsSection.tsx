'use client'

import { useState } from 'react'
import { Tag, Copy, CheckCheck, Clock } from 'lucide-react'
import type { Restaurant } from '@/types'

interface Props { restaurant: Restaurant }

export default function DealsSection({ restaurant }: Props) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code).catch(() => {})
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  return (
    <section id="deals" className="py-24 px-4 md:px-6 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: restaurant.primaryColor }}>
            Exclusive Offers
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4">Deals & Promotions</h2>
          <div className="mx-auto w-16 h-px opacity-60"
            style={{ background: `linear-gradient(90deg, transparent, ${restaurant.primaryColor}, transparent)` }}
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurant.deals.map((deal, idx) => (
            <div
              key={deal.id}
              className="group relative rounded-2xl overflow-hidden border border-white/8 hover:border-white/20 transition-all duration-500 card-lift"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-44 img-zoom">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

                {/* Badge */}
                {deal.badge && (
                  <div
                    className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-black"
                    style={{ background: restaurant.primaryColor }}
                  >
                    {deal.badge}
                  </div>
                )}

                {/* Discount overlay */}
                <div className="absolute bottom-3 left-4">
                  <span
                    className="font-display text-3xl font-bold"
                    style={{ color: restaurant.primaryColor }}
                  >
                    {deal.discount}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 bg-[#111]">
                <h3 className="font-display text-xl mb-1.5">{deal.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-4">{deal.description}</p>

                {/* Promo code */}
                <div
                  className="flex items-center justify-between p-3 rounded-xl mb-4"
                  style={{
                    background: `${restaurant.primaryColor}10`,
                    border: `1px dashed ${restaurant.primaryColor}40`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Tag size={14} style={{ color: restaurant.primaryColor }} />
                    <span className="font-mono text-sm font-semibold tracking-widest" style={{ color: restaurant.primaryColor }}>
                      {deal.promoCode}
                    </span>
                  </div>
                  <button
                    onClick={() => copyCode(deal.promoCode)}
                    className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    {copiedCode === deal.promoCode
                      ? <CheckCheck size={14} className="text-green-400" />
                      : <Copy size={14} className="text-white/40" />
                    }
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-white/35">
                    <Clock size={12} />
                    <span>Valid until {new Date(deal.validUntil).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <button
                    onClick={() => copyCode(deal.promoCode)}
                    className="text-xs font-medium px-4 py-2 rounded-full transition-all"
                    style={{
                      background: restaurant.primaryColor,
                      color: '#000',
                    }}
                  >
                    {copiedCode === deal.promoCode ? 'Copied!' : 'Claim Offer'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
