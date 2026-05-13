import { notFound } from 'next/navigation'
import { getRestaurantBySlug, getAllSlugs } from '@/lib/restaurants'
import RestaurantApp from '@/components/RestaurantApp'
import type { Metadata } from 'next'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  const slugs = getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const restaurant = getRestaurantBySlug(params.slug)
  if (!restaurant) return { title: 'Restaurant Not Found' }
  return {
    title: `${restaurant.name} — ${restaurant.cuisine}`,
    description: restaurant.description,
  }
}

export default function RestaurantPage({ params }: Props) {
  const restaurant = getRestaurantBySlug(params.slug)
  if (!restaurant) return notFound()
  return <RestaurantApp restaurant={restaurant} />
}
