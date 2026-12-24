import type { Metadata } from 'next'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { MapPageContent } from '@/components/map/map-page-content'
import 'maplibre-gl/dist/maplibre-gl.css'

export const metadata: Metadata = {
  title: 'Sacred Journey Map | RAMVERSE',
  description: 'An illustrative geographical journey through nine milestones of the Ramayana.',
}
export default async function MapPage({ searchParams }: { searchParams: Promise<{ stop?: string | string[] }> }) {
  const { stop } = await searchParams
  return <><SiteNav /><MapPageContent initialSlug={typeof stop === 'string' ? stop : undefined}/><SiteFooter /></>
}
