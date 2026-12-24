import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { MapPlaceDetail } from '@/components/map/map-place-detail'
import { MAP_STOPS, mapStopIndex } from '@/lib/sacred-map-data'

export function generateStaticParams() { return MAP_STOPS.map(s => ({ slug: s.slug })) }
export const dynamicParams = false
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const stop = MAP_STOPS[mapStopIndex(slug)]
  return stop ? { title: stop.name.en + ' | RAMVERSE Sacred Map', description: stop.summary.en } : { title: 'Sacred Map | RAMVERSE' }
}
export default async function MapPlaceRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = mapStopIndex(slug)
  if (index < 0) notFound()
  return <><SiteNav/><MapPlaceDetail index={index}/><SiteFooter/></>
}
