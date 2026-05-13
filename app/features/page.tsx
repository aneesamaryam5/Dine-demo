import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const features = [
  {
    icon: '🎨',
    title: 'Dynamic Theming',
    desc: 'Every restaurant gets fully custom colors, typography, and branding — applied automatically from a single JSON data file. No code changes needed.',
    detail: 'CSS custom properties (--primary, --accent) are injected per-restaurant, making every page feel uniquely branded.'
  },
  {
    icon: '🍽️',
    title: 'Interactive Menu & Cart',
    desc: 'Beautiful food cards with images, categories, popular badges, and dietary tags. Inline quantity controls, cart sidebar, and running totals.',
    detail: 'Built with React state management. Cart persists throughout the session with add/remove/quantity updates.'
  },
  {
    icon: '📅',
    title: 'Table Reservations',
    desc: 'Full booking form with validation, date/time selectors, guest count, special requests, and a unique booking reference on confirmation.',
    detail: 'Generates unique references like BOOK-1748392 for each reservation with animated confirmation screen.'
  },
  {
    icon: '🏷️',
    title: 'Deals & Promo Codes',
    desc: 'Animated deal cards with discount badges, expiry dates, and one-click copy-to-clipboard promo codes.',
    detail: 'Each deal has a unique promo code, visual copy feedback, and a claim offer button.'
  },
  {
    icon: '❓',
    title: 'FAQ Accordion',
    desc: 'Smooth animated accordion for frequently asked questions plus opening hours displayed in an elegant panel.',
    detail: 'Fully accessible expand/collapse with CSS transitions. Opening hours auto-displayed per restaurant.'
  },
  {
    icon: '📬',
    title: 'Lead Capture',
    desc: 'Popup modal with name/email form, exclusive discount offer, animated submission, and a success confirmation.',
    detail: 'Triggered from the footer CTA. Shows a personalized 15% discount offer with success animation on submit.'
  },
  {
    icon: '🌐',
    title: 'Multi-Restaurant System',
    desc: 'One codebase powers unlimited restaurants via dynamic routing. Each restaurant at /demo/[slug] loads its own data automatically.',
    detail: 'Built on Next.js App Router with generateStaticParams for full SSG. Adding a restaurant = one JSON object.'
  },
  {
    icon: '📱',
    title: 'Fully Responsive',
    desc: 'Pixel-perfect on every device from 375px mobile to 4K desktop. Sticky navbar, mobile drawer menu, adaptive grids.',
    detail: 'Mobile-first Tailwind CSS layout. Cart sidebar slides in on mobile. All sections reflow beautifully.'
  },
]

export default function FeaturesPage() {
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
        <Link href="/demos" className="text-[11px] tracking-[0.2em] uppercase text-[#C9A84C] border border-[#C9A84C]/40 px-4 py-2 hover:bg-[#C9A84C]/10 transition-colors">
          View Demos
        </Link>
      </header>

      {/* Hero */}
      <section className="pt-36 pb-16 px-6 text-center">
        <div className="flex items-center justify-center gap-4 mb-5">
          <div className="h-px w-12 bg-[#C9A84C]/40" />
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#C9A84C]">Platform Features</p>
          <div className="h-px w-12 bg-[#C9A84C]/40" />
        </div>
        <h1 className="font-display text-5xl md:text-6xl mb-4">Built for Restaurants</h1>
        <p className="text-white/45 max-w-lg mx-auto text-sm leading-relaxed">
          Everything a restaurant website needs, built in — from menus and bookings to deals and lead capture.
        </p>
      </section>

      {/* Features Grid */}
      <section className="px-6 md:px-16 pb-24">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {features.map((f) => (
            <div key={f.title} className="bg-[#0c0a08] p-8 hover:bg-[#111] transition-colors group">
              <div className="text-3xl mb-5">{f.icon}</div>
              <h3 className="font-display text-xl mb-3 group-hover:text-[#C9A84C] transition-colors">{f.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed mb-3">{f.desc}</p>
              <p className="text-xs text-white/25 leading-relaxed">{f.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="px-6 md:px-16 pb-24 bg-[#0a0806] py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#C9A84C]/40" />
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#C9A84C]">Tech Stack</p>
            <div className="h-px w-12 bg-[#C9A84C]/40" />
          </div>
          <h2 className="font-display text-4xl mb-10">Built With Modern Tools</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {['Next.js 14 App Router','React 18','TypeScript','Tailwind CSS','Lucide React','Google Fonts','Vercel Ready','SSG + ISR'].map(t => (
              <span key={t} className="px-5 py-2.5 border border-white/10 text-sm text-white/60 hover:border-[#C9A84C]/40 hover:text-white transition-all">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center border-t border-white/5">
        <h2 className="font-display text-4xl md:text-5xl mb-5">See It In Action</h2>
        <p className="text-white/40 mb-8 text-sm">Explore the live demo restaurants to see all these features working together.</p>
        <Link href="/demos" className="inline-flex items-center gap-3 bg-[#C9A84C] text-[#0c0a08] font-medium px-10 py-4 tracking-[0.15em] uppercase text-xs hover:bg-[#f0d078] transition-all">
          View Live Demos
          <ArrowRight size={14} />
        </Link>
      </section>

      <footer className="border-t border-white/6 py-8 px-6 text-center">
        <p className="text-xs text-white/25">DineDemo Platform — Production-ready restaurant website system.</p>
      </footer>
    </main>
  )
}
