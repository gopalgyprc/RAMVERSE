import type { Metadata } from 'next'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { StoryReader } from '@/components/story/story-reader'

export const metadata: Metadata = {
  title: 'श्री राम वनवास कथा — RAMVERSE Step-by-Step Storytelling',
  description:
    'An interactive, step-by-step digital storytelling experience of the complete Ramayana and Ram Vanvas journey, featuring 16 major chapters, character dialogues, sacred shlokas, and original artwork from Parichaya.',
}

export default function StoryExperiencePage() {
  return (
    <>
      <SiteNav />
      <main className="pt-20">
        <StoryReader />
      </main>
      <SiteFooter />
    </>
  )
}
