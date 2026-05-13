import Link from 'next/link'
import { Star, ArrowLeft, ArrowRight } from 'lucide-react'

const demos = [
  {
    slug: 'golden-gate-grill',
    name: 'Golden Gate Grill',
    cuisine: 'Contemporary American',
    location: 'San Francisco, CA',
    color: '#C9A84C',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=85',
    rating: 4.9,
    reviewCount: 2847,
    description: 'A legendary dining destination perched above the bay, offering contemporary American cuisine with breathtaking views.',
    features: ['Bay Views', 'Private Dining', 'Full Bar', 'Live Jazz'],
  },
  {
    slug: 'spice-route-dubai',
    name: 'Spice Route Dubai',
    cuisine: 'Pan-Asian & Middle Eastern',
    location: 'Downtown Dubai, UAE',
    color: '#C0392B',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=85',
    rating: 4.8,
    reviewCount: 3612,
    description: 'An immersive journey through the aromatic kitchens of the Middle East, India, and Southeast Asia.',
    features: ['Burj View', 'Shisha Lounge', 'Halal Certified', 'Live Oud Music'],
  },
]

export default function DemosPage() {
  return (
    <main className="min-h-screen bg-[#0c0a08] text-[#f5f0e8]">

      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between bg-[#0c0a08]/90 backdrop-blur-sm border-b border-white/5">
        <Link href="/" className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors group text-xs tracking-[0.2em] uppercase">
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          Home
        </Link>
        <div className="flex items-center gap-3">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" stroke="#C9A84C" strokeWidth="1"/>
            <circle cx="16" cy="16" r="2" fill="#C9A84C"/>
          </svg>
          <span className="font-display text-sm tracking-[0.15em] uppercase">DineDemo</span>
        </div>
        <Link href="/features" className="text-[11px] tracking-[0.2em] uppercase text-white/40 hover:text-[#C9A84C] transition-colors">
          Features
        </Link>
      </header>

      {/* Hero */}
      <section className="pt-36 pb-16 px-6 text-center">
        <div className="flex items-center justify-center gap-4 mb-5">
          <div className="h-px w-12 bg-[#C9A84C]/40" />
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#C9A84C]">Live Demos</p>
          <div className="h-px w-12 bg-[#C9A84C]/40" />
        </div>
        <h1 className="font-display text-5xl md:text-6xl mb-4">Experience the Platform</h1>
        <p className="text-white/45 max-w-lg mx-auto text-sm leading-relaxed">
          Each demo restaurant showcases unique branding, menus, deals and booking flows — all powered by one system.
        </p>
      </section>

      {/* Demo Cards */}
      <section className="px-6 md:px-16 pb-28">
        <div className="max-w-6xl mx-auto space-y-8">
          {demos.map((demo, idx) => (
            <Link
              key={demo.slug}
              href={`/demo/${demo.slug}`}
              className="group block"
            >
              <div className={`grid lg:grid-cols-2 gap-0 overflow-hidden border border-white/8 hover:border-white/20 transition-all duration-500 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>

                {/* Image */}
                <div className={`relative h-64 lg:h-80 overflow-hidden ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={demo.image}
                    alt={demo.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a08] via-transparent to-transparent lg:bg-none" />
                  <div className="absolute inset-0 lg:hidden bg-gradient-to-t from-[#0c0a08]/90 to-transparent" />

                  {/* Color dot */}
                  <div className="absolute top-4 right-4 w-3 h-3 rounded-full ring-2 ring-black" style={{ background: demo.color }} />

                  {/* Rating */}
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1.5 text-xs">
                    <Star size={11} className="fill-[#C9A84C] text-[#C9A84C]" />
                    <span>{demo.rating}</span>
                    <span className="text-white/40">({demo.reviewCount.toLocaleString()})</span>
                  </div>
                </div>

                {/* Info */}
                <div className={`bg-[#111] p-8 md:p-12 flex flex-col justify-center ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="text-[10px] tracking-[0.35em] uppercase mb-3" style={{ color: demo.color }}>
                    {demo.cuisine}
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl mb-3">{demo.name}</h2>
                  <p className="text-sm text-white/40 mb-2 flex items-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1C4.3 1 3 2.3 3 4c0 2.5 3 7 3 7s3-4.5 3-7c0-1.7-1.3-3-3-3z" stroke="currentColor" strokeWidth="0.8" fill="none"/><circle cx="6" cy="4" r="1" fill="currentColor"/></svg>
                    {demo.location}
                  </p>
                  <p className="text-sm text-white/50 leading-relaxed mb-6">{demo.description}</p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {demo.features.map(f => (
                      <span key={f} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50">{f}</span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium tracking-[0.15em] uppercase group-hover:gap-3 transition-all" style={{ color: demo.color }}>
                    View Full Demo
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/6 py-8 px-6 text-center">
        <p className="text-xs text-white/25">All restaurant data is fictional and for demonstration purposes only.</p>
      </footer>
    </main>
  )
}
