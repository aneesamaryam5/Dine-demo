import restaurantsData from '@/data/restaurants.json'
import type { Restaurant } from '@/types'

const restaurants = restaurantsData as Restaurant[]

export function getAllRestaurants(): Restaurant[] {
  return restaurants
}

export function getRestaurantBySlug(slug: string): Restaurant | null {
  return restaurants.find((r) => r.slug === slug) || null
}

export function getAllSlugs(): string[] {
  return restaurants.map((r) => r.slug)
}
