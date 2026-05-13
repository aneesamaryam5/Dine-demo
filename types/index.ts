export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  tags?: string[]
  popular?: boolean
}

export interface MenuCategory {
  id: string
  name: string
  icon: string
  items: MenuItem[]
}

export interface Deal {
  id: string
  title: string
  description: string
  discount: string
  promoCode: string
  validUntil: string
  image: string
  badge?: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
}

export interface OpeningHours {
  day: string
  hours: string
}

export interface Restaurant {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  primaryColor: string
  accentColor: string
  cuisine: string
  location: string
  phone: string
  email: string
  rating: number
  reviewCount: number
  openingHours: OpeningHours[]
  heroImage: string
  interiorImage: string
  logoText: string
  menu: MenuCategory[]
  specials: MenuItem[]
  deals: Deal[]
  faqs: FAQ[]
  features: string[]
  socialLinks: {
    instagram?: string
    facebook?: string
    twitter?: string
  }
}

export interface CartItem extends MenuItem {
  quantity: number
  categoryName: string
}
