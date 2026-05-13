'use client'

import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react'
import type { CartItem } from '@/types'
import { formatPrice, generateRef } from '@/lib/utils'

interface Props {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQuantity: (id: string, qty: number) => void
  onRemoveItem: (id: string) => void
  totalPrice: number
  currency: string
  restaurantName: string
  primaryColor: string
  onCheckout: (ref: string) => void
}

export default function CartSidebar({
  isOpen, onClose, items, onUpdateQuantity, onRemoveItem,
  totalPrice, currency, restaurantName, primaryColor, onCheckout,
}: Props) {
  const handleCheckout = () => {
    if (items.length === 0) return
    const ref = generateRef('ORD')
    onCheckout(ref)
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm bg-[#111] border-l border-white/8 flex flex-col transition-transform duration-400 ease-in-out"
        style={{ transform: isOpen ? 'translateX(0)' : 'translateX(100%)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/8">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} style={{ color: primaryColor }} />
            <h3 className="font-display text-lg">Your Order</h3>
            {items.length > 0 && (
              <span
                className="w-5 h-5 rounded-full text-[11px] font-bold text-black flex items-center justify-center"
                style={{ background: primaryColor }}
              >
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/6 hover:bg-white/12 flex items-center justify-center transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 px-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <ShoppingBag size={24} className="text-white/25" />
              </div>
              <p className="font-display text-lg text-white/50 mb-2">Your cart is empty</p>
              <p className="text-sm text-white/30">Add items from the menu to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 p-3 rounded-xl bg-white/4 border border-white/6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium leading-tight truncate mb-0.5">{item.name}</h4>
                    <p className="text-xs text-white/40 mb-2">{item.categoryName}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-display" style={{ color: primaryColor }}>
                        {formatPrice(item.price * item.quantity, currency)}
                      </span>
                      <div
                        className="flex items-center gap-2 rounded-full px-2 py-1"
                        style={{
                          background: `${primaryColor}12`,
                          border: `1px solid ${primaryColor}25`,
                        }}
                      >
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-white/10"
                        >
                          <Minus size={10} style={{ color: primaryColor }} />
                        </button>
                        <span className="text-xs w-3 text-center" style={{ color: primaryColor }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-white/10"
                        >
                          <Plus size={10} style={{ color: primaryColor }} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="self-start p-1.5 rounded-lg hover:bg-red-500/10 text-white/20 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-white/8 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-white/50">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice, currency)}</span>
              </div>
              <div className="flex justify-between text-sm text-white/50">
                <span>Service charge (10%)</span>
                <span>{formatPrice(totalPrice * 0.1, currency)}</span>
              </div>
              <div className="flex justify-between font-display text-lg pt-2 border-t border-white/8">
                <span>Total</span>
                <span style={{ color: primaryColor }}>{formatPrice(totalPrice * 1.1, currency)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-full font-medium text-black text-sm transition-all"
              style={{ background: primaryColor }}
            >
              Place Order
            </button>

            <p className="text-center text-xs text-white/25">
              This is a demo. No real order will be placed.
            </p>
          </div>
        )}
      </div>
    </>
  )
}
