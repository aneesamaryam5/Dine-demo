'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import type { Restaurant } from '@/types'

interface Props { restaurant: Restaurant }

export default function FAQSection({ restaurant }: Props) {
  const [openId, setOpenId] = useState<string | null>(restaurant.faqs[0]?.id || null)

  const toggle = (id: string) => setOpenId(openId === id ? null : id)

  return (
    <section id="faq" className="py-24 px-4 md:px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: restaurant.primaryColor }}>
            FAQ
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4">Common Questions</h2>
          <div className="mx-auto w-16 h-px opacity-60"
            style={{ background: `linear-gradient(90deg, transparent, ${restaurant.primaryColor}, transparent)` }}
          />
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {restaurant.faqs.map((faq) => {
            const isOpen = openId === faq.id
            return (
              <div
                key={faq.id}
                className="rounded-2xl overflow-hidden border transition-all duration-300"
                style={{
                  borderColor: isOpen ? `${restaurant.primaryColor}40` : 'rgba(255,255,255,0.08)',
                  background: isOpen ? `${restaurant.primaryColor}06` : 'rgba(255,255,255,0.02)',
                }}
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-display text-base pr-4">{faq.question}</span>
                  <div
                    className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      background: isOpen ? restaurant.primaryColor : 'rgba(255,255,255,0.06)',
                    }}
                  >
                    {isOpen
                      ? <Minus size={13} className="text-black" />
                      : <Plus size={13} className="text-white/60" />
                    }
                  </div>
                </button>

                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: isOpen ? '300px' : '0' }}
                >
                  <p className="px-5 pb-5 text-sm text-white/55 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Opening hours */}
        <div
          className="mt-12 p-6 rounded-2xl border"
          style={{ borderColor: `${restaurant.primaryColor}20`, background: `${restaurant.primaryColor}06` }}
        >
          <h3 className="font-display text-xl mb-5" style={{ color: restaurant.primaryColor }}>
            Opening Hours
          </h3>
          <div className="space-y-3">
            {restaurant.openingHours.map((h) => (
              <div key={h.day} className="flex items-center justify-between">
                <span className="text-sm text-white/50">{h.day}</span>
                <span className="text-sm font-medium text-white/80">{h.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
