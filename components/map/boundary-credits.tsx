import { useLang } from '@/components/language-provider'

const label = {
  en: 'Modern administrative boundaries',
  hi: 'आधुनिक प्रशासनिक सीमाएँ',
  sa: 'आधुनिकाः प्रशासनिकसीमाः',
}

export function BoundaryCredits() {
  const { t } = useLang()
  const credit = t(label)
  return (
    <p className="sacred-map-disclaimer sacred-map-boundaryCredits">
      {credit} · <a href="https://nwdp.nwic.gov.in/dataset/state-boundary">Survey of India / NWIC</a>
      {' · '}<a href="https://data.humdata.org/dataset/cod-ab-lka">Survey Department of Sri Lanka / UN OCHA</a>
      {' · '}<a href="https://creativecommons.org/licenses/by/3.0/igo/">CC BY 3.0 IGO</a>
    </p>
  )
}
