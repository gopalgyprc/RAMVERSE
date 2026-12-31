import { connection } from 'next/server'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { MapPageContent } from '@/components/map/map-page-content'
import 'maplibre-gl/dist/maplibre-gl.css'

export default async function MapPage() {
  await connection()
  return <><SiteNav /><MapPageContent /><SiteFooter /></>
}
