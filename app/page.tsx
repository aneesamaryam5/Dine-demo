'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100)
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <main className="min-h-screen bg-[#0c0a08] text-[#f5f0e8] overflow-x-hidden">

      {/* ── NAVBAR ── */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" stroke="#C9A84C" strokeWidth="1"/>
            <path d="M10 11 L16 8 L22 11 L22 21 L16 24 L10 21 Z" stroke="#C9A84C" strokeWidth="0.8" fill="none"/>
            <circle cx="16" cy="16" r="2" fill="#C9A84C"/>
          </svg>
          <span className="font-display text-base tracking-[0.15em] uppercase text-[#f5f0e8]">DineDemo</span>
        </div>
        <nav className="hidden md:flex items-center gap-10">
          <Link href="#about" className="text-[11px] tracking-[0.25em] uppercase text-white/50 hover:text-[#C9A84C] transition-colors duration-300">About</Link>
          <Link href="/demos" className="text-[11px] tracking-[0.25em] uppercase text-white/50 hover:text-[#C9A84C] transition-colors duration-300">Live Demos</Link>
          <Link href="/features" className="text-[11px] tracking-[0.25em] uppercase text-white/50 hover:text-[#C9A84C] transition-colors duration-300">Features</Link>
        </nav>
        <Link href="/demos" className="hidden md:flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-[#C9A84C] border border-[#C9A84C]/40 px-6 py-2.5 hover:bg-[#C9A84C]/10 transition-all duration-300">
          View Demos
        </Link>
      </header>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 scale-110"
          style={{ transform: `translateY(${scrollY * 0.3}px) scale(1.1)` }}
        >
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=90" alt="Restaurant ambiance" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-[#0c0a08]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0a08]/40 via-transparent to-[#0c0a08]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a08]/60 via-transparent to-[#0c0a08]/60" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(12,10,8,0.7) 100%)' }} />

        <div className={`relative z-10 text-center px-6 max-w-5xl mx-auto transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C9A84C]/60" />
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#C9A84C]">Amazing &amp; Delicious</p>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C9A84C]/60" />
          </div>

          <h1 className="font-display leading-[0.9] tracking-tight mb-6" style={{ fontSize: 'clamp(3.5rem,10vw,8.5rem)', textShadow: '0 4px 40px rgba(0,0,0,0.6)' }}>
            Where every<br />
            <em className="not-italic" style={{ background: 'linear-gradient(135deg,#C9A84C 0%,#f0d078 40%,#C9A84C 80%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>flavor</em> tells<br />
            a story
          </h1>

          <div className="flex items-center justify-center gap-3 my-7">
            <div className="h-px w-10 bg-[#C9A84C]/40" />
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
              <path d="M1 7 L7 7 M15 7 L21 7" stroke="#C9A84C" strokeWidth="0.8"/>
              <rect x="8" y="3.5" width="6" height="7" stroke="#C9A84C" strokeWidth="0.8" transform="rotate(45 11 7)"/>
            </svg>
            <div className="h-px w-10 bg-[#C9A84C]/40" />
          </div>

          <p className="text-base md:text-lg text-white/55 mb-10 max-w-lg mx-auto leading-relaxed font-light tracking-wide">
            Come experience the future of restaurant websites — elegant, fast, and built for every cuisine.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/demos" className="group relative flex items-center gap-3 bg-[#C9A84C] text-[#0c0a08] font-medium px-10 py-4 tracking-[0.15em] uppercase text-xs transition-all duration-300 hover:bg-[#f0d078] hover:shadow-[0_0_40px_rgba(201,168,76,0.4)]">
              Explore Live Demos
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none" className="group-hover:translate-x-1 transition-transform">
                <path d="M1 6h14M10 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link href="/features" className="flex items-center gap-3 border border-white/25 text-white/70 px-10 py-4 tracking-[0.15em] uppercase text-xs hover:border-[#C9A84C]/50 hover:text-white hover:bg-white/5 transition-all duration-300">
              View Features
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-[9px] tracking-[0.3em] uppercase">Scroll</span>
          <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
            <rect x="1" y="1" width="12" height="20" rx="6" stroke="currentColor" strokeWidth="1"/>
            <circle cx="7" cy="7" r="2" fill="currentColor">
              <animate attributeName="cy" values="7;14;7" dur="1.5s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="1;0.2;1" dur="1.5s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="relative py-28 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="overflow-hidden aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80" alt="Restaurant" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a08]/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#C9A84C] p-6 w-36 text-center text-[#0c0a08] z-10">
              <p className="font-display text-4xl font-bold">10+</p>
              <p className="text-[10px] tracking-[0.2em] uppercase mt-1 font-medium">Years of<br/>Excellence</p>
            </div>
            <div className="absolute -top-3 -left-3 w-16 h-16 border border-[#C9A84C]/30" />
          </div>

          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-[#C9A84C]/60" />
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#C9A84C]">Our Platform</p>
            </div>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.05] mb-6">
              Crafted for the<br /><em className="italic">finest</em> restaurants
            </h2>
            <p className="text-white/50 leading-relaxed mb-4 text-sm">
              DineDemo is a premium restaurant website platform that dynamically adapts to any cuisine, brand identity, and cultural aesthetic — from Michelin-starred fine dining to cozy neighbourhood bistros.
            </p>
            <p className="text-white/35 leading-relaxed mb-8 text-sm">
              Every detail is controlled through a single data file, making updates instant and effortless while delivering a world-class guest experience.
            </p>
            <div className="h-px bg-gradient-to-r from-[#C9A84C]/40 via-[#C9A84C]/10 to-transparent mb-8" />
            <div className="grid grid-cols-2 gap-6 mb-8">
              {[{ num: '2+', label: 'Live Demos' },{ num: '100%', label: 'Responsive' },{ num: '∞', label: 'Restaurants' },{ num: '0', label: 'Hardcoded Data' }].map(s => (
                <div key={s.label}>
                  <p className="font-display text-3xl text-[#C9A84C]">{s.num}</p>
                  <p className="text-xs text-white/40 tracking-widest uppercase mt-1">{s.label}</p>
                </div>
              ))}
            </div>
            <Link href="/demos" className="inline-flex items-center gap-3 text-[#C9A84C] text-xs tracking-[0.25em] uppercase border-b border-[#C9A84C]/40 pb-1 hover:border-[#C9A84C] transition-colors">
              Explore Live Demos
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5h12M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOD GALLERY ── */}
      <section className="py-20 px-6 md:px-16 bg-[#0a0806]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-[#C9A84C]/40" />
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#C9A84C]">Our Cuisine</p>
              <div className="h-px w-12 bg-[#C9A84C]/40" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl">A Taste of What Awaits</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { src: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80', label: 'Signature Steaks' },
              { src: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', label: 'Aromatic Biryanis' },
              { src: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80', label: 'Artisan Pastas' },
              { src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80', label: 'Eastern Sweets' },
            ].map(item => (
              <div key={item.label} className="group relative overflow-hidden aspect-[3/4]">
                <img src={item.src} alt={item.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <p className="absolute bottom-3 left-0 right-0 text-center text-xs tracking-[0.2em] uppercase text-white/70">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative py-32 px-6 text-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80" alt="" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0a08] via-[#0c0a08]/50 to-[#0c0a08]" />
        </div>
        <div className="relative max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#C9A84C]/40" />
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
              <path d="M1 7 L7 7 M15 7 L21 7" stroke="#C9A84C" strokeWidth="0.8"/>
              <rect x="8" y="3.5" width="6" height="7" stroke="#C9A84C" strokeWidth="0.8" transform="rotate(45 11 7)"/>
            </svg>
            <div className="h-px w-12 bg-[#C9A84C]/40" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl mb-6 leading-tight">
            Ready to See Your<br />
            <em className="italic text-[#C9A84C]">Restaurant</em> Come Alive?
          </h2>
          <p className="text-white/45 mb-10 leading-relaxed">
            Explore our live demo restaurants and experience the full platform — menus, bookings, deals and more.
          </p>
          <Link href="/demos" className="inline-flex items-center gap-3 bg-[#C9A84C] text-[#0c0a08] font-medium px-12 py-4 tracking-[0.15em] uppercase text-xs hover:bg-[#f0d078] transition-all duration-300">
            View Live Demos
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M1 6h14M10 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/6 py-10 px-6 md:px-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="15" stroke="#C9A84C" strokeWidth="1"/>
              <circle cx="16" cy="16" r="2" fill="#C9A84C"/>
            </svg>
            <span className="font-display text-sm tracking-widest uppercase">DineDemo</span>
          </div>
          <p className="text-xs text-white/25 tracking-wide">© {new Date().getFullYear()} DineDemo. All restaurant data is fictional and for demonstration only.</p>
          <div className="flex items-center gap-6">
            <Link href="/demos" className="text-[11px] tracking-[0.2em] uppercase text-white/35 hover:text-[#C9A84C] transition-colors">Demos</Link>
            <Link href="/features" className="text-[11px] tracking-[0.2em] uppercase text-white/35 hover:text-[#C9A84C] transition-colors">Features</Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
