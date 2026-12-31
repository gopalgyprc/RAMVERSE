import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { useState } from 'react'
import { useLang } from '@/components/language-provider'
import type { MapStop } from '@/lib/sacred-map-data'

export function StopPhoto({ stop, detail = false }: { stop: MapStop; detail?: boolean }) {
  const { t } = useLang()
  const [failed, setFailed] = useState(false)
  const src = stop.image.trim()

  return (
    <span className={detail ? 'absolute inset-0 grid place-items-center bg-[#20261f]' : 'sacred-map-photo'}>
      {src && !failed ? <Image
        src={src} alt={t(stop.name)} fill unoptimized loading="eager"
        className="object-cover" onError={() => setFailed(true)}
      /> : <MapPin className="text-[#bca679]" size={24} aria-hidden />}
    </span>
  )
}
