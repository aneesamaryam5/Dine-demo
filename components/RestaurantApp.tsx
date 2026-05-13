'use client'

import { useState } from 'react'
import type { Restaurant } from '@/types'
import { useCart } from '@/hooks/useCart'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import SpecialsSection from '@/components/sections/SpecialsSection'
import MenuSection from '@/components/sections/MenuSection'
import BookingSection from '@/components/sections/BookingSection'
import DealsSection from '@/components/sections/DealsSection'
import FAQSection from '@/components/sections/FAQSection'
import FooterSection from '@/components/sections/FooterSection'
import CartSidebar from '@/components/CartSidebar'
import LeadModal from '@/components/LeadModal'
import ConfirmationModal from '@/components/ConfirmationModal'

interface Props {
  restaurant: Restaurant
}

export default function RestaurantApp({ restaurant }: Props) {
  const cart = useCart(restaurant.slug)
  const [showLeadModal, setShowLeadModal] = useState(false)
  const [confirmation, setConfirmation] = useState<{
    type: 'booking' | 'order'
    ref: string
    details: Record<string, string>
  } | null>(null)

  const currency = restaurant.slug === 'spice-route-dubai' ? 'AED' : 'USD'

  const cssVars = {
    '--primary': restaurant.primaryColor,
    '--accent': restaurant.accentColor,
  } as React.CSSProperties

  return (
    <div
      style={cssVars}
      className="min-h-screen bg-[#080808] text-[#f5f0e8] overflow-x-hidden"
    >
      {/* Noise grain overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[60] opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <Navbar
        restaurant={restaurant}
        cartCount={cart.totalItems}
        onCartOpen={() => cart.setIsOpen(true)}
        onLeadOpen={() => setShowLeadModal(true)}
      />

      <main>
        <HeroSection restaurant={restaurant} onBookingClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })} />
        <SpecialsSection restaurant={restaurant} currency={currency} onAddToCart={(item) => cart.addItem(item, 'Specials')} />
        <MenuSection restaurant={restaurant} cart={cart} currency={currency} />
        <BookingSection restaurant={restaurant} onConfirm={(ref, details) => setConfirmation({ type: 'booking', ref, details })} />
        <DealsSection restaurant={restaurant} />
        <FAQSection restaurant={restaurant} />
        <FooterSection restaurant={restaurant} onLeadOpen={() => setShowLeadModal(true)} />
      </main>

      <CartSidebar
        isOpen={cart.isOpen}
        onClose={() => cart.setIsOpen(false)}
        items={cart.items}
        onUpdateQuantity={cart.updateQuantity}
        onRemoveItem={cart.removeItem}
        totalPrice={cart.totalPrice}
        currency={currency}
        restaurantName={restaurant.name}
        primaryColor={restaurant.primaryColor}
        onCheckout={(ref) => {
          cart.clearCart()
          cart.setIsOpen(false)
          setConfirmation({
            type: 'order',
            ref,
            details: {
              restaurant: restaurant.name,
              address: restaurant.location,
              phone: restaurant.phone,
            },
          })
        }}
      />

      {showLeadModal && (
        <LeadModal
          restaurant={restaurant}
          onClose={() => setShowLeadModal(false)}
        />
      )}

      {confirmation && (
        <ConfirmationModal
          type={confirmation.type}
          ref_={confirmation.ref}
          details={confirmation.details}
          restaurant={restaurant}
          onClose={() => setConfirmation(null)}
        />
      )}
    </div>
  )
}
