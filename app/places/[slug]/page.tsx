import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAllPlaces, getPlaceBySlug, getAdjacentPlaces } from '@/lib/places-data'
import { PlaceDetailPage } from '@/components/places/place-detail-page'

export function generateStaticParams() {
  const places = getAllPlaces()
  return places.map((place) => ({
    slug: place.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const place = getPlaceBySlug(slug)

  if (!place) {
    return {
      title: 'Sacred Place — RAMVERSE',
    }
  }

  return {
    title: `${place.name.hi} (${place.name.en}) — RAMVERSE Sacred Places`,
    description: place.summary.en,
    openGraph: {
      title: `${place.name.hi} — ${place.epithet.hi} | RAMVERSE`,
      description: place.summary.hi,
      images: [place.image],
    },
  }
}

export default async function PlaceDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const place = getPlaceBySlug(slug)

  if (!place) {
    notFound()
  }

  const { prev, next } = getAdjacentPlaces(slug)

  return <PlaceDetailPage place={place} prevPlace={prev} nextPlace={next} />
}
