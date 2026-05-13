import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateRef(prefix: string): string {
  const timestamp = Date.now().toString().slice(-7)
  return `${prefix}-${timestamp}`
}

export function formatPrice(price: number, currency = 'USD'): string {
  if (currency === 'AED') {
    return `AED ${price}`
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function getCurrencyBySlug(slug: string): string {
  const aedRestaurants = ['spice-route-dubai']
  return aedRestaurants.includes(slug) ? 'AED' : 'USD'
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
