import { join } from 'node:path'
import sharp from 'sharp'
import { MAP_STOPS } from '@/lib/sacred-map-data'
import { MAP_POPUP_IMAGE_WIDTHS } from '@/lib/sacred-map-image'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return MAP_STOPS.flatMap(({ slug }) => MAP_POPUP_IMAGE_WIDTHS.map(width => ({ slug, width: String(width) })))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string; width: string }> }) {
  const { slug, width } = await params
  const size = MAP_POPUP_IMAGE_WIDTHS.find(candidate => String(candidate) === width)
  const stop = MAP_STOPS.find(stop => stop.slug === slug)
  if (!stop || !size) return new Response(null, { status: 404 })

  const source = join(process.cwd(), 'public', stop.image.slice(1))
  const image = await sharp(source).resize({ width: size, withoutEnlargement: true }).webp().toBuffer()
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/webp' } })
}
