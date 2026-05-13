'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingBag, Menu, X, ArrowLeft, Phone } from 'lucide-react'
import type { Restaurant } from '@/types'

interface Props {
  restaurant: Restaurant
  cartCount: number
  onCartOpen: () => void
  onLeadOpen: () => void
}

const navItems = [
  { label: 'Menu', href: '#menu' },
  { label: 'Specials', href: '#specials' },
  { label: 'Deals', href: '#deals' },
  { label: 'Book Table', href: '#booking' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar({ restaurant, cartCount, onCartOpen, onLeadOpen }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(8,8,8,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          {/* Back to home */}
          <Link
            href="/demos"
            className="flex items-center gap-2 text-xs text-white/40 hover:text-white/70 transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="hidden sm:block">All Demos</span>
          </Link>

          {/* Logo / Name */}
          <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-black text-xs font-bold font-display"
              style={{ background: restaurant.primaryColor }}
            >
              {restaurant.logoText}
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className="text-xs tracking-widest uppercase text-white/50 hover:text-white transition-colors animated-underline"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onCartOpen}
              className="relative p-2 rounded-full hover:bg-white/8 transition-colors"
              aria-label="Open cart"
            >
              <ShoppingBag size={18} className="text-white/70" />
              {cartCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] font-bold text-black flex items-center justify-center"
                  style={{ background: restaurant.primaryColor }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            <button
              className="hidden sm:flex items-center gap-1.5 text-xs text-black font-medium px-4 py-2 rounded-full transition-all hover:opacity-90"
              style={{ background: restaurant.primaryColor }}
              onClick={() => scrollTo('#booking')}
            >
              Book Now
            </button>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 rounded-full hover:bg-white/8 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-0 right-0 bottom-0 w-72 bg-[#111] border-l border-white/8 flex flex-col pt-20 pb-8 px-6">
            <div className="mb-8">
              <p className="text-xs text-white/30 tracking-widest uppercase mb-1">{restaurant.cuisine}</p>
              <h3 className="font-display text-xl">{restaurant.name}</h3>
            </div>

            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className="text-left text-sm py-3 px-4 rounded-xl hover:bg-white/5 text-white/70 hover:text-white transition-all"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-white/8">
              <a
                href={`tel:${restaurant.phone}`}
                className="flex items-center gap-2 text-sm text-white/50"
              >
                <Phone size={14} />
                {restaurant.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
