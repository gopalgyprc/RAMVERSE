import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { useState } from 'react'
import { useLang } from '@/components/language-provider'
import type { MapStop, MapText } from '@/lib/sacred-map-data'
import { popupImageSources } from '@/lib/sacred-map-image'

const unavailableLabel: MapText = {
  en: 'Illustration unavailable',
  hi: 'चित्रण उपलब्ध नहीं है',
  sa: 'चित्रं नोपलभ्यते',
}
const illustrationAlt: MapText = {
  en: 'Artistic depiction of {destination}',
  hi: '{destination} का कलात्मक चित्रण',
  sa: '{destination} इति स्थलस्य कलात्मकं चित्रणम्',
}

export function StopIllustration({ stop, detail = false, responsive = false }: {
  stop: MapStop
  detail?: boolean
  responsive?: boolean
}) {
  const { t } = useLang()
  const [failed, setFailed] = useState(false)

  return (
    <figure className={detail ? 'sacred-map-detailIllustration' : 'sacred-map-popupIllustration'}>
      <span className="sacred-map-photo">
        {failed ? <MapPin className="text-[#bca679]" size={24} aria-hidden /> : (
          <picture>
            {responsive && <source type="image/webp" {...popupImageSources(stop.slug)} />}
            <Image
              src={stop.image}
              alt={t(illustrationAlt).replace('{destination}', t(stop.name))}
              fill
              loading="eager"
              fetchPriority="high"
              onError={() => setFailed(true)}
            />
          </picture>
        )}
      </span>
      {failed && <figcaption className="sacred-map-illustrationCaption">{t(unavailableLabel)}</figcaption>}
    </figure>
  )
}
