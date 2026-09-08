import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PhaseDetail } from '@/components/phase/phase-detail'
import { getPhase, phases } from '@/lib/journey-data'

export function generateStaticParams() {
  return phases.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const phase = getPhase(slug)
  if (!phase) return { title: 'RAMVERSE' }
  return {
    title: `${phase.title.en} — RAMVERSE`,
    description: phase.summary.en,
  }
}

export default async function PhasePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const phase = getPhase(slug)
  if (!phase) notFound()

  const index = phases.findIndex((p) => p.slug === slug)

  return <PhaseDetail phase={phase} index={index} />
}
