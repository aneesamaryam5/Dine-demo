import Link from 'next/link'
import { UtensilsCrossed, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#080808] text-[#f5f0e8] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
          <UtensilsCrossed size={32} className="text-white/30" />
        </div>

        <p className="text-xs tracking-[0.3em] uppercase text-amber-400/70 mb-4">404 — Not Found</p>
        <h1 className="font-display text-4xl md:text-5xl mb-4">
          Restaurant Not Found
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          The restaurant you're looking for doesn't exist in our system. It may have been moved or the URL might be incorrect.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-amber-500 text-black font-medium px-6 py-3 rounded-full hover:bg-amber-400 transition-all text-sm"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </main>
  )
}
