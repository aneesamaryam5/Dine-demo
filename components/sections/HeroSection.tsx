'use client'

import { useEffect, useRef } from 'react'
import { Star, ChevronDown, MapPin } from 'lucide-react'
import type { Restaurant } from '@/types'

interface Props {
  restaurant: Restaurant
  onBookingClick: () => void
}

export default function HeroSection({ restaurant, onBookingClick }: Props) {
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToMenu = () => {
    document.getElementById('specials')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax background */}
      <div ref={bgRef} className="absolute inset-0 -top-16 bottom-0 will-change-transform">
        <img
          src={restaurant.heroImage}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/90" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(ellipse at center bottom, ${restaurant.primaryColor}30 0%, transparent 70%)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Cuisine badge */}
        <div
          className="inline-flex items-center gap-2 border rounded-full px-4 py-1.5 mb-8 text-xs tracking-[0.2em] uppercase"
          style={{
            borderColor: `${restaurant.primaryColor}50`,
            color: restaurant.primaryColor,
            background: `${restaurant.primaryColor}10`,
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: restaurant.primaryColor }} />
          {restaurant.cuisine}
        </div>

        {/* Restaurant name */}
        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-none tracking-tight mb-4"
          style={{ textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}
        >
          {restaurant.name.split(' ').map((word, i) => (
            <span key={i} className={i % 2 === 1 ? 'italic' : ''}>
              {word}{' '}
            </span>
          ))}
        </h1>

        {/* Tagline */}
        <p className="font-accent text-xl md:text-2xl text-white/60 italic mb-8 tracking-wide">
          {restaurant.tagline}
        </p>

        {/* Rating + location */}
        <div className="flex items-center justify-center gap-6 mb-10">
          <div className="flex items-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < Math.floor(restaurant.rating) ? 'fill-current' : 'fill-transparent'}
                style={{ color: restaurant.primaryColor }}
              />
            ))}
            <span className="text-sm text-white/60 ml-1">
              {restaurant.rating} ({restaurant.reviewCount.toLocaleString()} reviews)
            </span>
          </div>
          <div className="w-px h-4 bg-white/20" />
          <div className="flex items-center gap-1 text-sm text-white/50">
            <MapPin size={13} />
            <span>{restaurant.location.split(',').slice(-2).join(',').trim()}</span>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onBookingClick}
            className="group flex items-center gap-2 font-medium px-8 py-4 rounded-full transition-all duration-300 text-sm tracking-wide text-black"
            style={{
              background: restaurant.primaryColor,
              boxShadow: `0 0 40px ${restaurant.primaryColor}40`,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 0 60px ${restaurant.primaryColor}60`)}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = `0 0 40px ${restaurant.primaryColor}40`)}
          >
            Reserve a Table
          </button>
          <button
            onClick={scrollToMenu}
            className="flex items-center gap-2 text-sm text-white/70 border border-white/20 px-8 py-4 rounded-full hover:bg-white/10 hover:border-white/30 transition-all backdrop-blur-sm"
          >
            View Menu
          </button>
        </div>

        {/* Feature badges */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {restaurant.features.map((feature) => (
            <span
              key={feature}
              className="text-xs px-3 py-1 rounded-full bg-white/8 border border-white/10 text-white/50"
            >
              {feature}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToMenu}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 hover:text-white/60 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={18} className="animate-bounce" />
      </button>

      {/* Bottom glow line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-30"
        style={{ background: `linear-gradient(90deg, transparent, ${restaurant.primaryColor}, transparent)` }}
      />
    </section>
  )
}
