'use client'

import { ShoppingBag, Flame } from 'lucide-react'
import type { Restaurant, MenuItem } from '@/types'
import { formatPrice } from '@/lib/utils'

interface Props {
  restaurant: Restaurant
  currency: string
  onAddToCart: (item: MenuItem) => void
}

export default function SpecialsSection({ restaurant, currency, onAddToCart }: Props) {
  return (
    <section id="specials" className="py-24 px-4 md:px-6 relative">
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 blur-[120px] opacity-10 pointer-events-none"
        style={{ background: restaurant.primaryColor }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Flame size={16} style={{ color: restaurant.primaryColor }} />
            <p
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: restaurant.primaryColor }}
            >
              Today's Specials
            </p>
            <Flame size={16} style={{ color: restaurant.primaryColor }} />
          </div>
          <h2 className="font-display text-4xl md:text-5xl mb-4">Chef's Recommendations</h2>
          <div
            className="mx-auto w-16 h-px opacity-60"
            style={{ background: `linear-gradient(90deg, transparent, ${restaurant.primaryColor}, transparent)` }}
          />
        </div>

        {/* Specials grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurant.specials.map((item, idx) => (
            <div
              key={item.id}
              className="group relative rounded-2xl overflow-hidden bg-white/3 border border-white/8 hover:border-white/16 transition-all duration-500 card-lift"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden img-zoom">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Tags */}
                {item.tags && item.tags.length > 0 && (
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-medium px-2.5 py-1 rounded-full text-black"
                        style={{ background: restaurant.primaryColor }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-display text-xl mb-1.5">{item.name}</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-4 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="font-display text-2xl"
                    style={{ color: restaurant.primaryColor }}
                  >
                    {formatPrice(item.price, currency)}
                  </span>
                  <button
                    onClick={() => onAddToCart(item)}
                    className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full transition-all"
                    style={{
                      background: `${restaurant.primaryColor}20`,
                      color: restaurant.primaryColor,
                      border: `1px solid ${restaurant.primaryColor}40`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = restaurant.primaryColor
                      e.currentTarget.style.color = '#000'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = `${restaurant.primaryColor}20`
                      e.currentTarget.style.color = restaurant.primaryColor
                    }}
                  >
                    <ShoppingBag size={13} />
                    Add to Order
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
