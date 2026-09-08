'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, MapPin, Sparkles, X, Compass, ExternalLink } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { useLang, type LangText } from '@/components/language-provider'
import { ui } from '@/lib/i18n'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import { ForestParticles } from '@/components/journey/forest-particles'

interface SacredPlace {
  id: string
  name: LangText
  epithet: LangText
  region: 'north' | 'south' | 'lanka'
  phaseSlug: string
  phaseNumber: string
  image: string
  description: LangText
  significance: LangText
  coordinates?: string
  ramayanaEvent?: LangText
}

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

const PLACES: SacredPlace[] = [
  {
    id: 'ayodhya',
    name: T('अयोध्या धाम', 'Ayodhya Dham', 'अयोध्याधाम'),
    epithet: T('श्री राम की जन्मभूमि', 'The Sacred Birthplace', 'श्रीरामस्य जन्मभूमिः'),
    region: 'north',
    phaseSlug: 'northern',
    phaseNumber: '01',
    image: '/images/ayodhya.png',
    description: T(
      'सरयू नदी के पावन तट पर स्थित इक्ष्वाकु वंश की प्राचीन राजधानी, जहाँ श्री राम का प्राकट्य, बाल्यकाल और विवाह उपरांत कनक भवन में निवास हुआ।',
      'The ancient capital of the Solar Ikshvaku Dynasty on the Sarayu River, where Shri Ram was born and spent his early years.',
      'सरयूतटे इक्ष्वाकुवंशस्य राजधानी, यत्र श्रीरामस्य जन्म बाल्यं कनकभवनिवासः च अभवत्।',
    ),
    significance: T('सरयू आरती, कनक भवन, हनुमान गढ़ी, राम जन्मभूमि', 'Sarayu Ghats, Kanak Bhavan, Hanuman Garhi, Ram Janmabhoomi', 'सरयूतटः, कनकभवनम्, हनुमद्गढ़ी'),
    coordinates: '26.7922° N, 82.1998° E',
    ramayanaEvent: T('श्री राम का प्राकट्य, बाल्यलीला एवं 14-वर्षीय वनवास प्रस्थान।', 'Appearance of Lord Ram and departure for the 14-year forest exile.', 'श्रीरामस्य जन्म वनवासप्रस्थानं च।'),
  },
  {
    id: 'shringverpur',
    name: T('शृंगवेरपुर', 'Shringverpur', 'शृङ्गवेरपुरम्'),
    epithet: T('निषादराज की भूमि व केवट मिलन', 'Land of Nishadraj & Kewat', 'निषादराजस्य भूमिः'),
    region: 'north',
    phaseSlug: 'northern',
    phaseNumber: '01',
    image: '/images/boat-river.png',
    description: T(
      'पवित्र गंगा का वह तट जहाँ श्री राम ने निषादराज गुह को गले लगाया और केवट ने चरण पखारकर नाव से गंगा पार कराया।',
      'The sacred banks of Ganga where Shri Ram embraced tribal king Nishadraj and Kewat washed his lotus feet before ferrying.',
      'यत्र श्रीरामेण निषादराजः आलिङ्गितः केवटेन च पादौ प्रक्षाल्य गङ्गा तारिता।',
    ),
    significance: T('रामचौरा घाट, गंगा तट, निषादराज दुर्ग', 'Ramchaura Ghat, Ganga Banks, Nishadraj Fort', 'रामचौराघटः, गङ्गातटः'),
    coordinates: '25.5861° N, 81.6425° E',
    ramayanaEvent: T('केवट संवाद, चरणामृत पान एवं वट-क्षीर से जटा-बंधन।', 'Kewat washing feet and assuming the ascetic Jata locks with banyan milk.', 'केवटभक्तिः जटाबन्धनं च।'),
  },
  {
    id: 'prayagraj',
    name: T('प्रयागराज (त्रिवेणी संगम)', 'Prayagraj (Triveni Sangam)', 'प्रयागराजः (त्रिवेणीसङ्गमः)'),
    epithet: T('तीर्थराज एवं भारद्वाज आश्रम', 'King of Pilgrimages & Bharadwaj Hermitage', 'तीर्थराजः भारद्वाजाश्रमः च'),
    region: 'north',
    phaseSlug: 'northern',
    phaseNumber: '01',
    image: '/images/chitrakoot.png',
    description: T(
      'गंगा, यमुना और सरस्वती का पावन संगम जहाँ महर्षि भारद्वाज ने श्री राम, सीता और लक्ष्मण को चित्रकूट निवास का मार्ग सुझाया।',
      'The confluence of the three holy rivers where Sage Bharadwaj welcomed the exiles and guided them toward Chitrakoot.',
      'गंगा-यमुना-सरस्वतीनां सङ्गमः यत्र भारद्वाजमुनिः श्रीरामं चित्रकूटमार्गम् उपदिष्टवान्।',
    ),
    significance: T('त्रिवेणी संगम, भारद्वाज आश्रम, अक्षयवट', 'Triveni Sangam, Bharadwaj Ashram, Akshayavat', 'त्रिवेणीसङ्गमः, अक्षयवटः'),
    coordinates: '25.4358° N, 81.8463° E',
    ramayanaEvent: T('महर्षि भारद्वाज सान्निध्य, यमुना पार बेड़ा निर्माण एवं अक्षयवट पूजन।', 'Sage Bharadwaj counsel and crossing the Yamuna on a timber raft.', 'भारद्वाजाश्रमः अक्षयवटदर्शनं च।'),
  },
  {
    id: 'chitrakoot',
    name: T('चित्रकूट धाम', 'Chitrakoot Dham', 'चित्रकूटधाम'),
    epithet: T('मंदाकिनी तट एवं पर्णकुटी', 'Mandakini Banks & The Leaf Cottage', 'मन्दाकिनीतटः पर्णकुटी च'),
    region: 'north',
    phaseSlug: 'northern',
    phaseNumber: '01',
    image: '/images/chitrakoot.png',
    description: T(
      'मंदाकिनी के तट पर लक्ष्मण द्वारा निर्मित पर्णकुटी, महर्षि वाल्मीकि संवाद और भरत-मिलाप व चरण पादुका अर्पण का साक्षी पावन पर्वत।',
      'The sacred retreat where Lakshman built the leaf cottage, Valmiki gave counsel, and Bharat received Ram’s holy wooden sandals.',
      'मन्दाकिनीतटे लक्ष्मणेन निर्मिता पर्णकुटी, भरतमिलापः पादुकासमर्पणं च यत्र अभवत्।',
    ),
    significance: T('रामघाट, कामदगिरि, जानकी कुण्ड, स्फटिक शिला, अनसूया आश्रम', 'Ramghat, Kamadgiri, Janaki Kund, Sphatik Shila, Anasuya Ashram', 'रामघाटः, कामदगिरिः, जानकीकुण्डम्'),
    coordinates: '25.1777° N, 80.8653° E',
    ramayanaEvent: T('लक्ष्मण द्वारा पर्णकुटी निर्माण, भरत-मिलाप एवं पादुका समर्पण।', 'Parnakuti construction, Bharat reunion, and sacred Paduka handover.', 'पर्णकुटीनिर्माणं भरताय पादुकासमर्पणं च।'),
  },
  {
    id: 'kishkindha',
    name: T('किष्किन्धा (हम्पी)', 'Kishkindha (Hampi)', 'किष्किन्धा'),
    epithet: T('वानर साम्राज्य एवं सुग्रीव-हनुमान मिलन', 'Vanara Kingdom & Hanuman Meeting', 'वानरसाम्राज्यं हनुमन्मिलनं च'),
    region: 'north',
    phaseSlug: 'northern',
    phaseNumber: '01',
    image: '/images/kishkindha.png',
    description: T(
      'तुंगभद्रा के तट पर ऋष्यमूक पर्वत, जहाँ हनुमान जी ने विप्र वेष में श्री राम के दर्शन किए और सुग्रीव से मित्रता स्थापित हुई।',
      'The boulder-strewn kingdom along Tungabhadra where Lord Hanuman first met Shri Ram and forged the alliance with Sugriva.',
      'ऋष्यमूकपर्वते यत्र श्रीरामेण सह हनुमान् सुग्रीवः च मिलितवन्तौ।',
    ),
    significance: T('अंजनाद्रि पर्वत, पंपा सरोवर, ऋष्यमूक, मातंग पर्वत', 'Anjanadri Hill, Pampa Sarovar, Rishyamukha, Matanga Hill', 'अञ्जनाद्रिपर्वतः, पम्पासरोवरम्'),
    coordinates: '15.3350° N, 76.4600° E',
    ramayanaEvent: T('शबरी के बेर, हनुमान जी से प्रथम मिलन एवं सुग्रीव से अग्नि-साक्षी मित्रता।', 'Tasting Shabari’s berries and forging the sacred fire alliance with Sugriva.', 'शबरीभक्तिः हनुमन्मिलनं वानरमैत्री च।'),
  },
  {
    id: 'rameshwaram',
    name: T('रामेश्वरम धाम', 'Rameshwaram Dham', 'रामेश्वरम्'),
    epithet: T('पवित्र ज्योतिर्लिंग एवं रामसेतु', 'Sacred Jyotirlinga & Ram Setu', 'पवित्रज्योतिर्लिङ्गं रामसेतुः च'),
    region: 'south',
    phaseSlug: 'southern',
    phaseNumber: '02',
    image: '/images/rameshwaram.png',
    description: T(
      'दक्षिण का महातीर्थ जहाँ श्री राम ने शिव-आराधना कर ज्योतिर्लिंग की स्थापना की और वानर सेना ने लंका तक सेतु का निर्माण किया।',
      'The ocean sanctuary where Shri Ram consecrated the Shiva Jyotirlinga and the Vanara army built the floating stone bridge.',
      'यत्र श्रीरामेण शिवलिङ्गं प्रतिष्ठापितं वानरसेनया च सेतुः निर्मितः।',
    ),
    significance: T('रामनाथस्वामी मंदिर, धनुषकोटि, रामसेतु, अग्नि तीर्थम', 'Ramanathaswamy Temple, Dhanushkodi, Ram Setu, Agni Theertham', 'रामनाथमन्दिरम्, धनुष्कोटिः'),
    coordinates: '9.2876° N, 79.3129° E',
    ramayanaEvent: T('पार्थिव शिव ज्योतिर्लिंग प्रतिष्ठा, समुद्र याचना एवं 100 योजन रामसेतु निर्माण।', 'Consecrating the Jyotirlinga and constructing the 100-yojana floating stone bridge.', 'शिवलिङ्गप्रतिष्ठा सेतुबन्धनं च।'),
  },
  {
    id: 'mahabalipuram',
    name: T('महाबलिपुरम एवं कांचीपुरम', 'Mahabalipuram & Kanchipuram', 'महाबलिपुरं काञ्चीपुरं च'),
    epithet: T('प्राचीन शिल्प व सहस्र मंदिर', 'Ancient Stone Carvings & Temple Glory', 'शिल्पकला मन्दिरवैभवं च'),
    region: 'south',
    phaseSlug: 'southern',
    phaseNumber: '02',
    image: '/images/mahabalipuram.png',
    description: T(
      'दक्षिण भारतीय सांस्कृतिक विरासत के केंद्र, जहाँ रामायण कालीन प्रसंगों की अद्वितीय प्रस्तर नक्काशी और आध्यात्मिक परम्पराएं हैं।',
      'Magnificent shore temples and sacred pilgrimage centers preserving classical stone sculptures of the epic.',
      'दक्षिणभारतस्य प्राचीनशिल्पकला मन्दिराणि च।',
    ),
    significance: T('तट मंदिर, पञ्च रथ, एकाम्रेश्वर मंदिर, वरदराज पेरुमल', 'Shore Temple, Pancha Rathas, Ekambareswarar, Varadharaja Perumal', 'तटमन्दिरम्, पञ्चरथाः'),
    coordinates: '12.6269° N, 80.1927° E',
    ramayanaEvent: T('प्राचीन पल्लव प्रस्तर मूर्तियों में रामायण दृश्यों का अंकन।', 'Classical stone sculptural records of the epic preserved across centuries.', 'शिलासु रामायणदृश्योत्कीर्णनम्।'),
  },
  {
    id: 'thanjavur',
    name: T('तंजावुर एवं चिदंबरम', 'Thanjavur & Chidambaram', 'तञ्जावुरं चिदम्बरं च'),
    epithet: T('चोल कालीन स्थापत्य व भक्ति', 'Chola Architecture & Cosmic Dance', 'चोलपरम्परा मन्दिरसंस्कृतिः च'),
    region: 'south',
    phaseSlug: 'southern',
    phaseNumber: '02',
    image: '/images/phase2-south.png',
    description: T(
      'कावेरी डेल्टा का सांस्कृतिक हृदय, जहाँ भव्य बृहदीश्वर मंदिर और चिदंबरम में नटराज के ब्रह्मांडीय स्वरूप की वंदना होती है।',
      'The cultural heartland of the Kaveri delta, renowned for majestic temple architecture and living traditions.',
      'कावेरीतटे बृहदीश्वरमन्दिरं चिदम्बरं च।',
    ),
    significance: T('बृहदीश्वर मंदिर, नटराज मंदिर, कावेरी तट', 'Brihadisvara Temple, Nataraja Temple, Kaveri Delta', 'बृहदीश्वरमन्दिरम्'),
    coordinates: '10.7870° N, 79.1378° E',
    ramayanaEvent: T('कावेरी बेसिन के प्राचीन रामायण मन्दिर एवं चोल अभिलेख।', 'Ancient temple inscriptions celebrating Shri Ram in the Kaveri basin.', 'कावेरीतटमन्दिराणि।'),
  },
  {
    id: 'anuradhapura',
    name: T('अनुराधापुरा (श्रीलंका)', 'Anuradhapura (Sri Lanka)', 'अनुराधापुरम् (श्रीलङ्का)'),
    epithet: T('प्राचीन राजधानी एवं रामायण साक्ष्य', 'Ancient Capital & Historical Traces', 'प्राचीनराजधानी रामायणसाक्ष्याणि च'),
    region: 'lanka',
    phaseSlug: 'lanka',
    phaseNumber: '03',
    image: '/images/anuradhapura.png',
    description: T(
      'श्रीलंका की प्राचीनतम राजधानी, जहाँ रामायण कालीन राजा रावण और प्राचीन लंका सभ्यता के महत्वपूर्ण पुरातात्विक साक्ष्य विद्यमान हैं।',
      'Sri Lanka’s ancient royal capital, housing profound archaeological and cultural links to the Ramayana epoch.',
      'श्रीलङ्कायाः प्राचीना राजधानी पुरातात्विकसाक्ष्याणि च।',
    ),
    significance: T('श्री महाबोधि, रुवनवेलीसाया, प्राचीन अवशेष, इसुरुमुनिया', 'Sri Maha Bodhi, Ruwanwelisaya, Ancient Stupas, Isurumuniya', 'महाबोधिः, स्तूपखण्डाः'),
    coordinates: '8.3114° N, 80.4037° E',
    ramayanaEvent: T('प्राचीन लंका कालीन पुरातात्विक अवशेष एवं स्थापत्य।', 'Ancient archaeological structures and traditions of Lanka.', 'प्राचीनावशेषाः।'),
  },
  {
    id: 'kandy-nuwara',
    name: T('कैंडी एवं अशोक वाटिका (नुवारा एलिया)', 'Kandy & Ashoka Vatika (Nuwara Eliya)', 'कैण्डी अशोकवाटिका च'),
    epithet: T('सीता अम्मन मंदिर एवं पर्वतमालाएँ', 'Seetha Amman Temple & Sacred Highlands', 'सीतामन्दिरं पर्वतमालाः च'),
    region: 'lanka',
    phaseSlug: 'lanka',
    phaseNumber: '03',
    image: '/images/kandy.png',
    description: T(
      'मध्य श्रीलंका की सुरम्य पहाड़ियों में स्थित अशोक वाटिका (हकगाला), जहाँ माता सीता ने रावण के बंदीगृह में अगाध धैर्य का परिचय दिया था।',
      'The serene highland gardens of Nuwara Eliya where Mata Sita was held captive, persevering with divine devotion.',
      'यत्र अशोकवाटिकायां सीता राक्षसगृहे धैर्यपूर्वकं न्यवसत्।',
    ),
    significance: T('सीता अम्मन मंदिर, अशोक वाटिका (हकगाला), रावण जलप्रपात, रावण गुफा', 'Seetha Amman Temple, Ashoka Vatika (Hakgala), Ravana Falls, Ravana Cave', 'सीतामन्दिरम्, अशोकवाटिका'),
    coordinates: '6.9497° N, 80.7891° E',
    ramayanaEvent: T('हनुमान जी द्वारा सीता दर्शन, मुद्रिका समर्पण एवं अशोक वाटिका विध्वंस।', 'Hanuman discovering Mata Sita, delivering Ram’s signet ring, and the burning of Lanka.', 'हनुमद्दर्शनं मुद्रिकासमर्पणं च।'),
  },
  {
    id: 'galle',
    name: T('गॉल एवं रुमासला पर्वत', 'Galle & Rumassala Hill (Sanjeevani)', 'गॉल रुमासलापर्वतः च'),
    epithet: T('संजीवनी बूटी का पावन स्थल', 'The Sanjeevani Hillock', 'सञ्जीवनीपर्वतखण्डः'),
    region: 'lanka',
    phaseSlug: 'lanka',
    phaseNumber: '03',
    image: '/images/ella.png',
    description: T(
      'श्रीलंका के दक्षिणी तट पर स्थित रुमासला पर्वत, जिसके विषय में लोक-मान्यता है कि यह हनुमान जी द्वारा लाए गए द्रोणागिरि का अंश है।',
      'The coastal promontory believed to be a fallen piece of the Himalayan Dronagiri mountain brought by Hanuman with Sanjeevani herbs.',
      'हनूमता आनीतः सञ्जीवनीपर्वतभागः यत्र पतितः।',
    ),
    significance: T('रुमासला अभयारण्य, शांति शिवालय, दक्षिण तट, संजीवनी औषधियाँ', 'Rumassala Sanctuary, Japanese Peace Pagoda, South Coast, Rare Himalayan Flora', 'रुमासलापर्वतः'),
    coordinates: '6.0234° N, 80.2458° E',
    ramayanaEvent: T('हनुमान जी द्वारा द्रोणागिरि पर्वत लाना एवं लक्ष्मण का प्राण-रक्षण।', 'Hanuman lifting Mount Dronagiri to revive Lakshman with Sanjeevani herbs.', 'सञ्जीवनीपर्वतानयनं लक्ष्मणप्राणरक्षणं च।'),
  },
]

export default function PlacesPage() {
  const { t, lang } = useLang()
  const [activeFilter, setActiveFilter] = useState<'all' | 'north' | 'south' | 'lanka'>('all')
  const [selectedPlace, setSelectedPlace] = useState<SacredPlace | null>(null)

  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const filteredPlaces = useMemo(() => {
    if (activeFilter === 'all') return PLACES
    return PLACES.filter((p) => p.region === activeFilter)
  }, [activeFilter])

  return (
    <>
      <SiteNav />
      <main className="pt-20 bg-background text-foreground min-h-screen relative overflow-hidden">
        {/* Dynamic Background Particles */}
        <ForestParticles atmosphere="morning" intensity={25} />

        {/* Header Banner */}
        <section className="relative overflow-hidden border-b border-border/40 py-16 lg:py-24 text-center">
          <div className="mx-auto max-w-4xl px-5 relative z-10">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-xs text-primary backdrop-blur-md shadow-[0_0_20px_rgba(234,179,8,0.25)] mb-4">
                <Sparkles className="size-3.5 text-primary animate-pulse" />
                <span className={deva}>{t(ui.placesPage.kicker)}</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className={`text-4xl font-extrabold tracking-tight sm:text-6xl text-foreground ${titleFont}`}>
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 drop-shadow-[0_4px_20px_rgba(234,179,8,0.35)]">
                  {t(ui.placesPage.heading)}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className={`mx-auto mt-5 max-w-2xl text-base sm:text-lg text-foreground/85 leading-relaxed ${deva}`}>
                {t(ui.placesPage.subtitle)}
              </p>
            </Reveal>

            {/* Filter Tabs */}
            <Reveal delay={0.3}>
              <div className="mt-10 inline-flex items-center rounded-full border border-border/80 bg-card/70 p-1.5 backdrop-blur-md shadow-lg">
                {(
                  [
                    { key: 'all', label: ui.placesPage.filterAll },
                    { key: 'north', label: ui.placesPage.filterNorth },
                    { key: 'south', label: ui.placesPage.filterSouth },
                    { key: 'lanka', label: ui.placesPage.filterLanka },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveFilter(tab.key)}
                    className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                      activeFilter === tab.key
                        ? 'bg-primary text-primary-foreground shadow-[0_0_16px_rgba(234,179,8,0.4)] scale-[1.02]'
                        : 'text-foreground/75 hover:text-primary hover:bg-primary/10'
                    } ${deva}`}
                  >
                    {t(tab.label)}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Places Grid */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
              {filteredPlaces.map((place) => (
                <StaggerItem key={place.id} className="h-full">
                  <article
                    onClick={() => setSelectedPlace(place)}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/50 bg-card/85 transition-all duration-500 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 cursor-pointer backdrop-blur-md"
                  >
                    {/* Place Image */}
                    <div className="relative h-60 w-full overflow-hidden bg-black">
                      <Image
                        src={place.image}
                        alt={t(place.name)}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110 brightness-[0.7] group-hover:brightness-[0.85]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

                      <span className={`absolute left-4 top-4 rounded-full border border-primary/50 bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary backdrop-blur ${deva}`}>
                        Phase {place.phaseNumber}
                      </span>

                      {place.coordinates && (
                        <span className="absolute bottom-3 right-4 rounded-md bg-background/75 px-2 py-0.5 text-[10px] font-mono text-muted-foreground backdrop-blur">
                          {place.coordinates}
                        </span>
                      )}
                    </div>

                    {/* Place Details */}
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex items-center gap-1.5 text-xs text-primary mb-1">
                        <MapPin className="size-3.5" />
                        <span className={deva}>{t(place.epithet)}</span>
                      </div>

                      <h3 className={`text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                        {t(place.name)}
                      </h3>

                      <p className={`mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground flex-1 ${deva}`}>
                        {t(place.description)}
                      </p>

                      <div className="mt-4 pt-4 border-t border-border/40">
                        <p className={`text-xs text-foreground/80 font-medium ${deva}`}>
                          ✦ {t(place.significance)}
                        </p>
                      </div>

                      <div className="mt-6 pt-2 flex items-center justify-between">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:underline ${deva}`}>
                          <span>{lang === 'en' ? 'Quick View & Shrines' : 'विस्तृत तीर्थ विवरण'}</span>
                          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                        <Sparkles className="size-4 text-primary/60 group-hover:text-primary group-hover:rotate-45 transition-all" />
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* SPOTLIGHT MODAL POPUP FOR SACRED PLACE */}
        <AnimatePresence>
          {selectedPlace && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPlace(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-primary/50 bg-card p-6 sm:p-8 shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPlace(null)}
                  className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <X className="size-5" />
                </button>

                <div className="relative h-56 w-full overflow-hidden rounded-2xl mb-6">
                  <Image
                    src={selectedPlace.image}
                    alt={t(selectedPlace.name)}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="font-mono text-xs font-bold text-primary bg-background/80 px-2.5 py-1 rounded-md">
                      {selectedPlace.coordinates || 'Sacred Heritage'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-primary mb-1">
                  <MapPin className="size-3.5" />
                  <span className={deva}>{t(selectedPlace.epithet)}</span>
                </div>

                <h3 className={`text-2xl sm:text-3xl font-bold text-foreground ${titleFont}`}>
                  {t(selectedPlace.name)}
                </h3>

                <div className="space-y-4 mt-6">
                  <div className="rounded-xl border border-border/60 bg-background/60 p-4">
                    <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                      {lang === 'en' ? 'Sacred Description' : 'पावन तीर्थ परिचय'}
                    </p>
                    <p className={`text-sm text-foreground/90 mt-1 leading-relaxed ${deva}`}>
                      {t(selectedPlace.description)}
                    </p>
                  </div>

                  {selectedPlace.ramayanaEvent && (
                    <div className="rounded-xl border border-primary/30 bg-primary/10 p-4">
                      <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                        {lang === 'en' ? 'Ramayana Historic Event' : 'रामायण कालीन पावन प्रसंग'}
                      </p>
                      <p className={`text-sm text-foreground font-medium mt-1 ${deva}`}>
                        ✦ {t(selectedPlace.ramayanaEvent)}
                      </p>
                    </div>
                  )}

                  <div className="rounded-xl border border-border/60 bg-background/60 p-4">
                    <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                      {lang === 'en' ? 'Key Shrines & Temples' : 'प्रमुख दर्शनीय स्थल एवं मंदिर'}
                    </p>
                    <p className={`text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed ${deva}`}>
                      {t(selectedPlace.significance)}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/phase/${selectedPlace.phaseSlug}`}
                      className={`inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-md transition-transform hover:scale-105 ${deva}`}
                    >
                      <span>{t(ui.placesPage.viewPhase)}</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <SiteFooter />
    </>
  )
}
