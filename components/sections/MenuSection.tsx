'use client'

import { useState } from 'react'
import { Plus, Minus, ShoppingBag, Star } from 'lucide-react'
import type { Restaurant, MenuItem } from '@/types'
import { formatPrice } from '@/lib/utils'

interface CartHook {
  items: Array<MenuItem & { quantity: number; categoryName: string }>
  addItem: (item: MenuItem, categoryName: string) => void
  updateQuantity: (id: string, qty: number) => void
}

interface Props {
  restaurant: Restaurant
  cart: CartHook
  currency: string
}

export default function MenuSection({ restaurant, cart, currency }: Props) {
  const [activeCategory, setActiveCategory] = useState(restaurant.menu[0]?.id)

  const currentCategory = restaurant.menu.find((c) => c.id === activeCategory)

  const getItemQuantity = (itemId: string) => {
    return cart.items.find((i) => i.id === itemId)?.quantity || 0
  }

  return (
    <section id="menu" className="py-24 px-4 md:px-6 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: restaurant.primaryColor }}
          >
            Our Menu
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4">Curated Selections</h2>
          <div
            className="mx-auto w-16 h-px opacity-60"
            style={{ background: `linear-gradient(90deg, transparent, ${restaurant.primaryColor}, transparent)` }}
          />
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {restaurant.menu.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm transition-all duration-300"
              style={
                activeCategory === category.id
                  ? {
                      background: restaurant.primaryColor,
                      color: '#000',
                      fontWeight: 600,
                    }
                  : {
                      background: 'rgba(255,255,255,0.04)',
                      color: 'rgba(255,255,255,0.6)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }
              }
            >
              <span>{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu items grid */}
        {currentCategory && (
          <div className="grid sm:grid-cols-2 gap-4">
            {currentCategory.items.map((item) => {
              const qty = getItemQuantity(item.id)
              return (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 rounded-2xl bg-white/3 border border-white/8 hover:border-white/14 transition-all duration-300 group"
                >
                  {/* Image */}
                  <div className="relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden img-zoom">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    {item.popular && (
                      <div
                        className="absolute top-1 left-1 flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full text-black"
                        style={{ background: restaurant.primaryColor }}
                      >
                        <Star size={8} className="fill-black" />
                        HOT
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="font-display text-base leading-tight mb-1 truncate">{item.name}</h4>
                        {item.tags && item.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-1.5">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[9px] tracking-wide uppercase px-1.5 py-0.5 rounded border text-white/50 border-white/15"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        <p className="text-xs text-white/45 leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <span
                        className="font-display text-lg"
                        style={{ color: restaurant.primaryColor }}
                      >
                        {formatPrice(item.price, currency)}
                      </span>

                      {qty === 0 ? (
                        <button
                          onClick={() => cart.addItem(item, currentCategory.name)}
                          className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all"
                          style={{
                            background: `${restaurant.primaryColor}18`,
                            color: restaurant.primaryColor,
                            border: `1px solid ${restaurant.primaryColor}35`,
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = restaurant.primaryColor
                            e.currentTarget.style.color = '#000'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = `${restaurant.primaryColor}18`
                            e.currentTarget.style.color = restaurant.primaryColor
                          }}
                        >
                          <Plus size={13} />
                          Add
                        </button>
                      ) : (
                        <div
                          className="flex items-center gap-2 rounded-full px-2 py-1"
                          style={{
                            background: `${restaurant.primaryColor}18`,
                            border: `1px solid ${restaurant.primaryColor}35`,
                          }}
                        >
                          <button
                            onClick={() => cart.updateQuantity(item.id, qty - 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
                          >
                            <Minus size={11} style={{ color: restaurant.primaryColor }} />
                          </button>
                          <span
                            className="text-sm font-semibold w-4 text-center"
                            style={{ color: restaurant.primaryColor }}
                          >
                            {qty}
                          </span>
                          <button
                            onClick={() => cart.addItem(item, currentCategory.name)}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
                          >
                            <Plus size={11} style={{ color: restaurant.primaryColor }} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
