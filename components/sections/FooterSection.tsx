import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react'
import type { Restaurant } from '@/types'

interface Props {
  restaurant: Restaurant
  onLeadOpen: () => void
}

export default function FooterSection({ restaurant, onLeadOpen }: Props) {
  return (
    <footer className="bg-[#080808] border-t border-white/6 pt-16 pb-8 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-black font-display text-lg font-bold mb-4"
              style={{ background: restaurant.primaryColor }}
            >
              {restaurant.logoText}
            </div>
            <h3 className="font-display text-2xl mb-2">{restaurant.name}</h3>
            <p className="font-accent text-sm text-white/40 italic mb-6">{restaurant.tagline}</p>
            <button
              onClick={onLeadOpen}
              className="text-xs font-medium px-5 py-2.5 rounded-full transition-all"
              style={{
                background: `${restaurant.primaryColor}15`,
                color: restaurant.primaryColor,
                border: `1px solid ${restaurant.primaryColor}30`,
              }}
            >
              Get Exclusive Offers
            </button>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg mb-5 text-white/80">Contact</h4>
            <div className="space-y-3 text-sm text-white/50">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 flex-shrink-0" style={{ color: restaurant.primaryColor }} />
                <span>{restaurant.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} style={{ color: restaurant.primaryColor }} />
                <a href={`tel:${restaurant.phone}`} className="hover:text-white transition-colors">
                  {restaurant.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} style={{ color: restaurant.primaryColor }} />
                <a href={`mailto:${restaurant.email}`} className="hover:text-white transition-colors">
                  {restaurant.email}
                </a>
              </div>
            </div>
          </div>

          {/* Hours + Social */}
          <div>
            <h4 className="font-display text-lg mb-5 text-white/80">Hours</h4>
            <div className="space-y-2 mb-6">
              {restaurant.openingHours.map((h) => (
                <div key={h.day} className="text-sm flex justify-between gap-4">
                  <span className="text-white/40 flex-shrink-0">{h.day}</span>
                  <span className="text-white/70 text-right">{h.hours}</span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-4">
              {restaurant.socialLinks.instagram && (
                <a href={restaurant.socialLinks.instagram} target="_blank" rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Instagram size={16} className="text-white/50" />
                </a>
              )}
              {restaurant.socialLinks.facebook && (
                <a href={restaurant.socialLinks.facebook} target="_blank" rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Facebook size={16} className="text-white/50" />
                </a>
              )}
              {restaurant.socialLinks.twitter && (
                <a href={restaurant.socialLinks.twitter} target="_blank" rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Twitter size={16} className="text-white/50" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Powered by <span style={{ color: restaurant.primaryColor }} className="opacity-70">DineDemo Platform</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
