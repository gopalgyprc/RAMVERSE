'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BookOpen,
  Compass,
  Globe2,
  Layers,
  Search,
  Sparkles,
  Map,
  Landmark,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Waves,
  X,
  Eye,
  FileText,
} from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { useLang, type LangText } from '@/components/language-provider'
import { ui } from '@/lib/i18n'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import { ForestParticles } from '@/components/journey/forest-particles'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

interface ResearchPillar {
  id: string
  icon: typeof BookOpen
  num: string
  title: LangText
  subtitle: LangText
  summary: LangText
  details: LangText
  evidenceList: LangText[]
  citation: string
  image: string
  tag: LangText
}

interface RiverCorroboration {
  id: string
  name: LangText
  ancientName: string
  ramayanaEvent: LangText
  gisFinding: LangText
  image: string
}

interface AstronomicalDatum {
  id: string
  event: LangText
  shlokaRef: string
  planetaryAlignment: LangText
  modernDating: string
  significance: LangText
}

const PILLARS: ResearchPillar[] = [
  {
    id: 'literary',
    icon: BookOpen,
    num: '01',
    title: T('साहित्यिक एवं अभिलेखीय साक्ष्य', 'Literary & Epigraphical Records', 'साहित्यिकाः शिलालेखाः च'),
    subtitle: T('2500+ प्राचीन ग्रन्थों एवं शिलालेखों में उल्लेख', 'Corroboration across 2,500+ Ancient Texts', '२५००+ प्राचीनग्रन्थेषु उल्लेखः'),
    summary: T(
      'वाल्मीकि रामायण, महाभारत, कालिदास के रघुवंशम्, भवभूति के उत्तररामचरितम्, जैन पउमचरियु और बौद्ध जातक कथाओं में एकसमान भौगोलिक मार्ग का साक्ष्य।',
      'Unified subcontinental geographic corroboration across Sanskrit classics, regional epics, Jain narratives, and Buddhist Jatakas.',
      'वाल्मीकिरामायण-महाभारत-रघुवंश-जैन-बौद्धग्रन्थेषु समानभौगोलिकमार्गस्य प्रामाणिकता।',
    ),
    details: T(
      'उत्तर भारत से लेकर श्रीलंका तक के विभिन्न शताब्दियों में रचे गए ग्रन्थों में नदियों के संगम, पर्वत श्रेणियों, और दिशाओं का उल्लेख आश्चर्यजनक रूप से एकसमान है। अशोक कालीन शिलालेखों और चोल-पल्लव ताम्रपत्रों में भी इन तीर्थों का ऐतिहासिक प्रमाण मिलता है।',
      'From 5th-century BCE texts down to medieval Chola and Pallava copper-plate inscriptions, river confluences, mountain passes, and directional coordinates match seamlessly without contradiction.',
      'शिलालेखेषु ग्रन्थेषु च नद्यः पर्वताः मार्गाः च यथार्थरूपेण वर्णिताः।',
    ),
    evidenceList: [
      T('वाल्मीकि रामायण (अयोध्या, अरण्य, किष्किन्धा, युद्ध काण्ड)', 'Valmiki Ramayana (All 6 Primary Kandas)', 'वाल्मीकिरामायणम्'),
      T('कालिदास कृत ‘रघुवंशम्’ (पुष्पक विमान यात्रा भूगोल)', 'Kalidasa’s Raghuvamsham (Aerial Route)', 'रघुवंशम्'),
      T('कम्बन, कृत्तिवास एवं तोरवे रामायण के क्षेत्रीय प्रमाण', 'Kamban & Regional Epigraphical Traditions', 'कम्बरामायणम्'),
    ],
    citation: '“वाल्मीकिरामायणम् — इतिहास-भूगोलयोः सेतुः।”',
    image: '/images/stone-carving.png',
    tag: T('प्राचीन ग्रन्थ', 'Ancient Texts', 'प्राचीनग्रन्थाः'),
  },
  {
    id: 'satellite',
    icon: Map,
    num: '02',
    title: T('उपग्रह एवं जीआईएस मानचित्रण', 'Satellite & GIS Terrain Mapping', 'उपग्रहमानचित्रणम्'),
    subtitle: T('नदी प्रवाह, वनस्पति व पहाड़ी दर्रों का अचूक मिलान', 'Precise Match with ISRO / NASA Satellite Imagery', 'नदीप्रवाहाः नक्षत्रमेलनं च'),
    summary: T(
      'तमसा, गंगा, यमुना, मंदाकिनी, नर्मदा, गोदावरी, तुंगभद्रा और कावेरी के ऐतिहासिक जलमार्गों और पहाड़ी दर्रों का आधुनिक उपग्रह डेटा से अचूक मिलान।',
      'Scientific GIS spatial tracking confirming that the exact river crossings, ridgelines, and mountain gaps described in Sanskrit verses correspond to physical terrain.',
      'उपग्रहदत्तांशैः सह प्राचीननदीमार्गाणां पर्वतानां च यथार्थमेलनम्।',
    ),
    details: T(
      'इसरो और नासा के डिजिटल एलिवेशन मॉडल (DEM) और उपग्रह चित्रों के अध्ययन से स्पष्ट होता है कि विंध्य और दंडकारण्य के जिन प्राचीन घाटियों का वाल्मीकि ने वर्णन किया है, वे आज भी प्राकृतिक रूप से सबसे सहज पैदल मार्ग हैं।',
      'Digital Elevation Modeling (DEM) demonstrates that the ancient valley passes across the Vindhyas, Dandakaranya, and Western Ghats described by Valmiki remain the single most optimal topographical walking routes.',
      'भौगोलिकमानचित्रेण सह रामायणोक्तमार्गाणां पूर्णतया सामञ्जस्यं दृश्यते।',
    ),
    evidenceList: [
      T('इसरो / नासा उपग्रह डिजिटल एलिवेशन मॉडल (DEM)', 'ISRO/NASA Satellite Elevation Modeling', 'उपग्रहदत्तांशाः'),
      T('प्राचीन शुष्क नदी तल एवं प्रवाह विश्लेषण', 'Paleochannel & River Morphology Studies', 'पुरातनप्रवाहविश्लेषणम्'),
      T('वानस्पतिक वन क्षेत्र (दंडकारण्य एवं पंपा सरोवर)', 'Botanical Corroboration of Ancient Flora', 'वनस्पतिसाक्ष्याणि'),
    ],
    citation: '“ऋषिदृष्टो मार्गः उपग्रहेणापि प्रमाणीकृतः।”',
    image: '/images/misty-forest.png',
    tag: T('जीआईएस मैपिंग', 'GIS Satellite', 'उपग्रहभूगोलः'),
  },
  {
    id: 'archaeology',
    icon: Landmark,
    num: '03',
    title: T('पुरातात्विक उत्खनन एवं भौतिक तीर्थ', 'Archaeological Excavations & Living Shrines', 'पुरातात्विकउत्खननानि'),
    subtitle: T('290+ भौतिक पावन स्थल एवं जलमग्न प्रस्तर साक्ष्य', 'Over 290+ Living Physical Sites & Marine Artifacts', '२९०+ भौतिकस्थानानि'),
    summary: T(
      'अयोध्या, शृंगवेरपुर में ईंटों के प्राचीन घाट, प्रयागराज भारद्वाज आश्रम, चित्रकूट गुफाएं और रामेश्वरम सेतु के जलमग्न प्रस्तर अवशेष।',
      'Excavations revealing ancient brick ghats at Shringverpur, stone tool cultures in Chitrakoot, rock shelters in Dandakaranya, and submarine limestone formations at Ram Setu.',
      'शृङ्गवेरपुरे प्राचीनघटाः, चित्रकूटशिलाः, रामेश्वरसेतुशिलाः च।',
    ),
    details: T(
      'भारतीय पुरातत्व सर्वेक्षण (ASI) द्वारा शृंगवेरपुर में किए गए उत्खनन में ईसा पूर्व काल के विशाल ईंट निर्मित स्नान कुण्ड और घाट मिले हैं। इसी प्रकार मन्नार की खाड़ी में रामसेतु के प्रस्तर नमूनों के भूगर्भीय परीक्षण में मानवीय अभियांत्रिकी के साक्ष्य प्राप्त हुए हैं।',
      'ASI excavations at Shringverpur revealed ancient brick tanks and ghats matching scriptural accounts. Geological and marine core-sampling of Ram Setu indicates a continuous chain of limestone boulders resting atop marine sand bars.',
      'पुरातात्विकउत्खननेषु प्राचीनस्नानकुण्डानि मन्दिरावशेषाः च प्राप्ताः।',
    ),
    evidenceList: [
      T('शृंगवेरपुर उत्खनन — ईसा पूर्व ईंटों के घाट एवं जलाशय', 'Shringverpur Excavation of Ancient Brick Ghats', 'शृङ्गवेरपुरोत्खननम्'),
      T('रामसेतु समुद्री भूगर्भीय नमूने (कोर सैंपलिंग)', 'Ram Setu Sub-Marine Core Sampling & Geology', 'रामसेतुभूगर्भसाक्ष्याणि'),
      T('दंडकारण्य एवं भीमबेटका गुफा शैलचित्र', 'Pre-historic Cave Shelters Across Dandakaranya', 'शैलचित्राणि'),
    ],
    citation: '“शिलासु उत्कीर्णा इतिहासकथा।”',
    image: '/images/phase2-south.png',
    tag: T('पुरातत्व साक्ष्य', 'Archaeology', 'पुरातत्वम्'),
  },
  {
    id: 'folklore',
    icon: Globe2,
    num: '04',
    title: T('जीवंत लोक-परम्परा एवं मानवशास्त्र', 'Living Folklore & Anthropological Heritage', 'जीवन्तपरम्परा लोकसंस्कृतिः च'),
    subtitle: T('हजारों वर्षों से अविरल मौखिक स्मृति एवं जनजाति परम्परा', 'Unbroken Living Memory Across Millennia', 'सहस्रवर्षेभ्यः अविच्छिन्नस्मृतिः'),
    summary: T(
      'उत्तर प्रदेश, मध्य प्रदेश, छत्तीसगढ़, महाराष्ट्र, कर्नाटक, तमिलनाडु और श्रीलंका के स्थानीय जनजातीय समुदायों में आज भी जीवित पदचिह्न और कथाएं।',
      'Unbroken oral traditions, sacred groves, folk ballads, and annual pilgrimage processions preserved by indigenous forest communities across 7 Indian states and Sri Lanka.',
      'ग्रामेषु जनसमुदायेषु च अद्यापि जीवन्त्यः परम्पराः कथाः च।',
    ),
    details: T(
      'गोंड, भील, कोल और बैगा जनजातियों के लोकगीतों में श्री राम के वन गमन का सजीव वर्णन है। प्रत्येक पड़ाव पर आज भी स्थानीय लोग उन पेड़ों, जलस्रोतों और शिलाओं को पूजते हैं जिनका उल्लेख वाल्मीकि रामायण में हुआ है।',
      'Indigenous Bhil, Gond, Kol, and Baiga communities preserve localized ballads of Shri Ram’s footfalls. Sacred groves, ancient wells, and boulder landmarks retain exact names mentioned in Sanskrit texts.',
      'जनजातीनां लोकगीतेषु श्रीरामस्य वनवासकथा जीवति।',
    ),
    evidenceList: [
      T('भील एवं गोंड जनजातीय वाचिक परम्परा', 'Oral Traditions of Bhil, Gond, and Kol Tribes', 'जनजातीयपरम्परा'),
      T('तीर्थ यात्रा मेले एवं स्थानीय देव-स्थान', 'Millennia-Old Annual Pilgrimage Melas', 'तीर्थयात्रापरम्परा'),
      T('श्रीलंका के सिंहली एवं तमिल रामायण साक्ष्य', 'Sinhala & Tamil Cultural Ramayana Sites', 'श्रीलङ्कासंस्कृतिः'),
    ],
    citation: '“जनहृदयेषु संजीविता श्रीरामगाथा।”',
    image: '/images/boat-river.png',
    tag: T('लोक परम्परा', 'Living Heritage', 'लोकपरम्परा'),
  },
]

const RIVERS: RiverCorroboration[] = [
  {
    id: 'tamasa',
    name: T('तमसा नदी', 'Tamasa River (Tons)', 'तमसानदी'),
    ancientName: 'तमसा',
    ramayanaEvent: T('अयोध्या प्रस्थान के उपरांत प्रथम रात्रि विश्राम एवं प्रजा से विदा।', 'First night camp after leaving Ayodhya before crossing into deep forest.', 'अयोध्यात्यागोपरान्तं प्रथमरात्रिनिवासः।'),
    gisFinding: T('अयोध्या से 20 किमी दक्षिण-पूर्व में आज भी यह नदी प्रवाहित होती है।', 'Flows 20 km southeast of Ayodhya, matching ancient route.', 'अयोध्यायाः दक्षिणपूर्वभागे अद्यापि प्रवहति।'),
    image: '/images/boat-river.png',
  },
  {
    id: 'ganga',
    name: T('पावन गंगा नदी', 'Holy Ganga at Shringverpur', 'गङ्गानदी'),
    ancientName: 'गङ्गा / जाह्नवी',
    ramayanaEvent: T('शृंगवेरपुर में निषादराज मिलन एवं केवट द्वारा नाव से पार कराना।', 'Meeting Nishadraj and the sacred Kewat boat crossing.', 'शृङ्गवेरपुरे केवटेन सह गङ्गातारणम्।'),
    gisFinding: T('शृंगवेरपुर में गंगा का मोड़ और रामचौरा घाट पुरातात्विक साक्ष्यों से प्रमाणित है।', 'Excavated brick ghats and ancient meanders confirmed by ASI.', 'रामचौराघटस्य प्राचीनता प्रामाणिकीकृता।'),
    image: '/images/boat-river.png',
  },
  {
    id: 'yamuna',
    name: T('यमुना नदी एवं संगम', 'Yamuna River & Confluence', 'यमुनानदी'),
    ancientName: 'कालिन्दी / यमुना',
    ramayanaEvent: T('प्रयागराज भारद्वाज आश्रम के उपरांत लकड़ी के बेड़े (प्लव) से यमुना पार करना।', 'Crossing Yamuna on a timber raft crafted by Lakshman.', 'भारद्वाजाश्रमोपरान्तं प्लवेन यमुनातरणम्।'),
    gisFinding: T('प्रयागराज संगम से चित्रकूट की ओर जाने वाला ऐतिहासिक जलमार्ग।', 'Historical waterway leading directly toward Chitrakoot.', 'प्रयागराजतः चित्रकूटमार्गः।'),
    image: '/images/chitrakoot.png',
  },
  {
    id: 'mandakini',
    name: T('मंदाकिनी नदी (पयस्विनी)', 'Mandakini River at Chitrakoot', 'मन्दाकिनी'),
    ancientName: 'मन्दाकिनी',
    ramayanaEvent: T('कामदगिरि के पावन तट पर पर्णकुटी निवास एवं भरत-मिलाप।', 'Parnakuti hermitage on Kamadgiri and the tearful Bharat reunion.', 'कामदगिरितटे पर्णकुटी भरतमिलापः च।'),
    gisFinding: T('चित्रकूट की सुरम्य वादियों में अनसूया आश्रम से निकलती मंदाकिनी।', 'Continuous river course originating from Sati Anasuya hills.', 'अनसूयापर्वतात् उद्भूता मन्दाकिनी।'),
    image: '/images/chitrakoot.png',
  },
  {
    id: 'godavari',
    name: T('गोदावरी नदी (पंचवटी)', 'Godavari River at Panchavati', 'गोदावरी'),
    ancientName: 'गौतमी / गोदावरी',
    ramayanaEvent: T('नासिक पंचवटी में कुटी निवास, शूर्पणखा प्रसंग एवं स्वर्णमृग लीला।', 'Hermitage at Nasik, golden deer episode, and Jatayu sacrifice.', 'पञ्चवट्यां गोदावरीतटे कुटीनिवासः।'),
    gisFinding: T('त्र्यंबकेश्वर से निकलने वाली दक्षिण भारत की जीवनदायिनी गोदावरी।', 'Major river basin of the Deccan plateau, exactly as mapped by Valmiki.', 'त्र्यम्बकेश्वरात् प्रवहन्ती पावननदी।'),
    image: '/images/overview-ram.png',
  },
  {
    id: 'tungabhadra',
    name: T('तुंगभद्रा एवं पंपा सरोवर', 'Tungabhadra & Pampa Lake', 'तुङ्गभद्रा'),
    ancientName: 'पम्पा / तुङ्गभद्रा',
    ramayanaEvent: T('किष्किन्धा में शबरी आश्रम, सुग्रीव मित्रता एवं ऋष्यमूक पर्वत।', 'Pampa Lake, Shabari hermitage, Hanuman meeting, and Rishyamukha.', 'किष्किन्धायां शबरीभक्तिः हनुमन्मिलनं च।'),
    gisFinding: T('हम्पी (कर्नाटक) के विशाल ग्रेनाइट शैलखंड और पंपा सरोवर आज भी विद्यमान हैं।', 'Pre-Cambrian granite boulders and sacred Pampa Sarovar in Hampi.', 'हम्पीनगरे प्राचीनशिलाखण्डाः सन्ति।'),
    image: '/images/kishkindha.png',
  },
]

const ASTRONOMY_DATA: AstronomicalDatum[] = [
  {
    id: 'birth',
    event: T('श्री राम का प्राकट्य (जन्म लग्न)', 'Appearance of Shri Ram (Birth Planetary Chart)', 'श्रीरामस्य जन्मलग्नम्'),
    shlokaRef: 'बालकाण्डम् १८.८-१०',
    planetaryAlignment: T(
      'चैत्र मास, शुक्ल पक्ष, नवमी तिथि, पुनर्वसु नक्षत्र, कर्क लग्न, पांच ग्रह (सूर्य, मंगल, गुरु, शुक्र, शनि) अपने उच्च स्थान में।',
      'Chaitra Shukla Navami, Punarvasu constellation, Cancer ascendant, with 5 planets exalted in their highest cosmic houses.',
      'चैत्रे नवम्यां तिथौ पुष्यपुनर्वसौ पञ्च ग्रहाः उच्चस्थाः।',
    ),
    modernDating: 'Planetarium Gold Software: 10 Jan 5114 BCE (Astronomical match)',
    significance: T(
      'आधुनिक प्लेनेटेरियम सॉफ्टवेयर में यह अद्वितीय खगोलीय विन्यास पूर्णतः सटीक सिद्ध होता है।',
      'Planetarium astronomical simulation confirms this ultra-rare alignment occurred with mathematical precision.',
      'खगोलविज्ञानेन अयं योगः यथार्थः सिद्धः।',
    ),
  },
  {
    id: 'vanvas-departure',
    event: T('वनवास प्रस्थान का खगोलीय समय', 'Celestial Alignment at Vanvas Departure', 'वनवासप्रस्थानकालः'),
    shlokaRef: 'अयोध्याकाण्डम् ४.१८',
    planetaryAlignment: T(
      'पुष्य नक्षत्र में प्रवेश, चंद्र-गुरु युति, सूर्य का मेष राशि में संक्रमण।',
      'Moon entering Pushya Nakshatra, Jupiter conjunct, Sun entering Aries.',
      'पुष्यनक्षत्रे चन्द्र-गुरुसंयोगः।',
    ),
    modernDating: 'Astronomical match at 5089 BCE',
    significance: T(
      'महाराज दशरथ द्वारा राम के राज्याभिषेक का मुहूर्त पुष्य नक्षत्र में निर्धारित करने का वाल्मीकि विवरण।',
      'Validates Valmiki’s precise notation of planetary transits on the day of departure.',
      'दशरथेन पुष्ययोगे एव मुहूर्तः निश्चितः।',
    ),
  },
  {
    id: 'war-victory',
    event: T('अमावस्या एवं लंका विजय तिथि', 'Amavasya Solar Eclipse & Final Victory', 'लङ्काविजयकालः'),
    shlokaRef: 'युद्धकाण्डम् ९२.६५',
    planetaryAlignment: T(
      'अमावस्या तिथि, मंगल-राहु खगोलीय स्थिति, सूर्य ग्रहण के उपरांत रावण संहार।',
      'New Moon (Amavasya), Mars-Rahu transit, solar eclipse preceding final battle.',
      'अमावास्यायां युद्धसमाप्तिः।',
    ),
    modernDating: 'Astronomical match: Vijayadashami epoch',
    significance: T(
      'खगोलीय घटनाओं का ऐसा सूक्ष्म विवरण केवल वास्तविक चक्षु-साक्षी द्वारा ही लिखा जाना संभव है।',
      'Such exact celestial descriptions could only be penned by an eyewitness observer of that epoch.',
      'प्रत्यक्षद्रष्टुः लेखनेनैव सम्भवः।',
    ),
  },
]

export default function ResearchPage() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const [activeTab, setActiveTab] = useState<'pillars' | 'rivers' | 'astronomy'>('pillars')
  const [selectedPillar, setSelectedPillar] = useState<ResearchPillar | null>(null)

  return (
    <>
      <SiteNav />
      <main className="pt-20 bg-background text-foreground min-h-screen relative overflow-hidden">
        {/* Dynamic Background Particles */}
        <ForestParticles atmosphere="morning" intensity={25} />

        {/* HERO HEADER BANNER */}
        <section className="relative overflow-hidden border-b border-border/40 py-14 sm:py-16 lg:py-20 text-center">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-xs text-primary backdrop-blur-md shadow-[0_0_20px_rgba(234,179,8,0.25)] mb-3 sm:mb-4">
                <Search className="size-3.5 text-primary animate-pulse" />
                <span className={deva}>{t(ui.researchPage.kicker)}</span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="w-full flex justify-center text-center">
              <h1 className={`mx-auto max-w-4xl text-center text-3xl sm:text-5xl lg:text-6xl font-black ${lang === 'en' ? 'tracking-tight' : 'tracking-normal'} text-foreground ${titleFont} pt-2 pb-2 leading-[1.2] sm:leading-[1.25]`}>
                <span className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 filter drop-shadow-[0_4px_20px_rgba(234,179,8,0.35)]">
                  {t(ui.researchPage.heading)}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2} className="w-full flex justify-center text-center">
              <p className={`mx-auto mt-3 sm:mt-4 max-w-3xl px-2 text-center text-sm sm:text-base md:text-lg font-medium text-foreground/85 leading-relaxed ${deva}`}>
                {t(ui.researchPage.subtitle)}
              </p>
            </Reveal>

            {/* INTERACTIVE NAVIGATION TABS */}
            <Reveal delay={0.3}>
              <div className="mt-10 inline-flex items-center rounded-full border border-border/80 bg-card/70 p-1.5 backdrop-blur-md shadow-lg">
                {[
                  { key: 'pillars', label: T('४ शोध आधारस्तंभ', '4 Core Research Pillars', 'चत्वारः आधारस्तम्भाः'), icon: Layers },
                  { key: 'rivers', label: T('नदी मार्ग एवं जीआईएस', 'River Systems & GIS', 'नदीमार्गाः'), icon: Waves },
                  { key: 'astronomy', label: T('खगोलीय नक्षत्र मिलान', 'Astronomical Dating', 'खगोलनक्षत्रमेलनम्'), icon: Calendar },
                ].map((tab) => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key as typeof activeTab)}
                      className={`flex items-center gap-2 rounded-full px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-primary text-primary-foreground shadow-[0_0_16px_rgba(234,179,8,0.45)] scale-[1.02]'
                          : 'text-foreground/75 hover:text-primary hover:bg-primary/10'
                      } ${deva}`}
                    >
                      <Icon className="size-4" />
                      <span>{t(tab.label)}</span>
                    </button>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* TAB 1: 4 CORE RESEARCH PILLARS WITH IMAGE PARALLAX */}
        {activeTab === 'pillars' && (
          <section className="py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <Stagger className="grid gap-8 sm:grid-cols-2" stagger={0.1}>
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon
                  return (
                    <StaggerItem key={pillar.id} className="h-full">
                      <div
                        onClick={() => setSelectedPillar(pillar)}
                        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/50 bg-card/85 transition-all duration-500 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 cursor-pointer backdrop-blur-md"
                      >
                        {/* Top Visual Image Header */}
                        <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-black">
                          <Image
                            src={pillar.image}
                            alt={t(pillar.title)}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover object-center brightness-[0.6] transition-transform duration-[1.2s] ease-out group-hover:scale-110 group-hover:brightness-[0.8]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />

                          {/* Number & Tag Badge */}
                          <div className="absolute left-4 top-4 flex items-center gap-2">
                            <span className="flex size-9 items-center justify-center rounded-xl border border-primary/50 bg-background/85 font-mono text-sm font-bold text-primary shadow-md backdrop-blur">
                              {pillar.num}
                            </span>
                            <span className={`rounded-full border border-primary/40 bg-background/80 px-3 py-1 text-[11px] font-semibold text-primary backdrop-blur ${deva}`}>
                              {t(pillar.tag)}
                            </span>
                          </div>

                          <div className="absolute bottom-3 left-4 right-4">
                            <p className="font-deva text-xs sm:text-sm font-semibold text-amber-200 drop-shadow-md">
                              {pillar.citation}
                            </p>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="flex flex-1 flex-col p-6 sm:p-7">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="flex size-10 items-center justify-center rounded-xl border border-primary/40 bg-primary/15 text-primary">
                              <Icon className="size-5" />
                            </div>
                            <div>
                              <h3 className={`text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                                {t(pillar.title)}
                              </h3>
                              <p className={`text-xs text-primary font-medium ${deva}`}>
                                {t(pillar.subtitle)}
                              </p>
                            </div>
                          </div>

                          <p className={`mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground flex-1 ${deva}`}>
                            {t(pillar.summary)}
                          </p>

                          {/* Evidence Bullets */}
                          <div className="mt-4 space-y-1.5 border-t border-border/40 pt-4">
                            {pillar.evidenceList.map((item, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-xs text-foreground/80">
                                <CheckCircle2 className="size-3.5 text-primary shrink-0" />
                                <span className={deva}>{t(item)}</span>
                              </div>
                            ))}
                          </div>

                          {/* Footer CTA */}
                          <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between">
                            <span className={`text-xs font-semibold text-primary group-hover:underline inline-flex items-center gap-1.5 ${deva}`}>
                              <span>{lang === 'en' ? 'View Full Academic Report' : 'विस्तृत शोध एवं साक्ष्य देखें'}</span>
                              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                            </span>
                            <Sparkles className="size-4 text-primary/60 group-hover:text-primary group-hover:rotate-45 transition-all" />
                          </div>
                        </div>
                      </div>
                    </StaggerItem>
                  )
                })}
              </Stagger>
            </div>
          </section>
        )}

        {/* TAB 2: RIVER SYSTEMS & GIS CORROBORATION */}
        {activeTab === 'rivers' && (
          <section className="py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <Reveal>
                <div className="text-center max-w-3xl mx-auto mb-14">
                  <span className="text-xs uppercase tracking-brand text-primary font-deva font-bold">
                    जलमार्ग एवं जीआईएस साक्ष्य
                  </span>
                  <h2 className={`mt-2 text-3xl sm:text-4xl font-bold text-foreground ${titleFont}`}>
                    {lang === 'en'
                      ? 'Historical River Systems & Satellite Flow Corroboration'
                      : 'रामायण कालीन पवित्र नदियाँ एवं उपग्रह प्रवाह साक्ष्य'}
                  </h2>
                  <p className={`mt-3 text-sm sm:text-base text-muted-foreground ${deva}`}>
                    {lang === 'en'
                      ? 'Every river crossing recorded in Valmiki Ramayana matches modern hydrogeological and satellite tracking.'
                      : 'वाल्मीकि रामायण में उल्लिखित प्रत्येक नदी संगम, पारगमन और तटवर्ती वन आज भी उपग्रह मानचित्र पर हूबहू विद्यमान हैं।'}
                  </p>
                </div>
              </Reveal>

              <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
                {RIVERS.map((river) => (
                  <StaggerItem key={river.id} className="h-full">
                    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/50 bg-card p-6 shadow-lg transition-all hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
                      <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-black mb-5">
                        <Image
                          src={river.image}
                          alt={t(river.name)}
                          fill
                          className="object-cover transition-transform duration-[1.2s] group-hover:scale-105 brightness-75 group-hover:brightness-90"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 rounded-full border border-primary/50 bg-background/80 px-2.5 py-0.5 text-[10px] font-semibold text-primary backdrop-blur font-deva">
                          {river.ancientName}
                        </span>
                      </div>

                      <h3 className={`text-xl font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                        {t(river.name)}
                      </h3>

                      <div className="mt-3 space-y-2.5 flex-1">
                        <div className="rounded-xl border border-border/60 bg-background/60 p-3">
                          <p className={`text-[11px] font-bold text-primary uppercase tracking-wider ${deva}`}>
                            {lang === 'en' ? 'Ramayana Event' : 'रामायण प्रसंग'}
                          </p>
                          <p className={`text-xs text-foreground/85 mt-0.5 leading-relaxed ${deva}`}>
                            {t(river.ramayanaEvent)}
                          </p>
                        </div>

                        <div className="rounded-xl border border-primary/20 bg-primary/5 p-3">
                          <p className={`text-[11px] font-bold text-primary uppercase tracking-wider ${deva}`}>
                            {lang === 'en' ? 'Modern GIS Finding' : 'उपग्रह जीआईएस मिलान'}
                          </p>
                          <p className={`text-xs text-muted-foreground mt-0.5 leading-relaxed ${deva}`}>
                            ✦ {t(river.gisFinding)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        )}

        {/* TAB 3: ASTRONOMICAL PLANETARIUM & DATING */}
        {activeTab === 'astronomy' && (
          <section className="py-16 lg:py-24">
            <div className="mx-auto max-w-5xl px-5 lg:px-8">
              <Reveal>
                <div className="text-center max-w-3xl mx-auto mb-14">
                  <span className="text-xs uppercase tracking-brand text-primary font-deva font-bold">
                    खगोल विज्ञान एवं तिथि मिलान
                  </span>
                  <h2 className={`mt-2 text-3xl sm:text-4xl font-bold text-foreground ${titleFont}`}>
                    {lang === 'en'
                      ? 'Archaeo-Astronomy & Planetary Alignment in Ramayana'
                      : 'वाल्मीकि रामायण में वर्णित खगोलीय विन्यास एवं नक्षत्र साक्ष्य'}
                  </h2>
                  <p className={`mt-3 text-sm sm:text-base text-muted-foreground ${deva}`}>
                    {lang === 'en'
                      ? 'Computer simulation of planetary positions recorded in Sanskrit shlokas matches real astronomical epochs.'
                      : 'महर्षि वाल्मीकि द्वारा उल्लिखित ग्रहों, नक्षत्रों और ग्रहणों की स्थितियाँ आधुनिक कंप्यूटर प्लेनेटेरियम सॉफ़्टवेयर में पूर्णतः गणितीय रूप से सिद्ध होती हैं।'}
                  </p>
                </div>
              </Reveal>

              <Stagger className="space-y-6" stagger={0.1}>
                {ASTRONOMY_DATA.map((item) => (
                  <StaggerItem key={item.id}>
                    <div className="group rounded-3xl border border-border/50 bg-card/90 p-6 sm:p-8 backdrop-blur-md shadow-xl transition-all hover:border-primary/60 hover:shadow-2xl">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border/40 pb-4 mb-4">
                        <div>
                          <h3 className={`text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                            {t(item.event)}
                          </h3>
                          <span className="font-mono text-xs font-semibold text-primary">
                            वाल्मीकि रामायण संदर्भ: {item.shlokaRef}
                          </span>
                        </div>
                        <span className="rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1 text-xs font-mono font-bold text-primary self-start sm:self-auto">
                          {item.modernDating}
                        </span>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-border/60 bg-background/60 p-4">
                          <p className={`text-xs font-bold uppercase tracking-wider text-primary ${deva}`}>
                            {lang === 'en' ? 'Sanskrit Planetary Notation' : 'ग्रहीय एवं नक्षत्र विन्यास'}
                          </p>
                          <p className={`text-xs sm:text-sm text-foreground/90 mt-1 leading-relaxed ${deva}`}>
                            {t(item.planetaryAlignment)}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
                          <p className={`text-xs font-bold uppercase tracking-wider text-primary ${deva}`}>
                            {lang === 'en' ? 'Scientific Significance' : 'वैज्ञानिक एवं ऐतिहासिक महत्व'}
                          </p>
                          <p className={`text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed ${deva}`}>
                            ✦ {t(item.significance)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        )}

        {/* SPOTLIGHT MODAL FOR RESEARCH PILLARS */}
        <AnimatePresence>
          {selectedPillar && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPillar(null)}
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
                  onClick={() => setSelectedPillar(null)}
                  className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <X className="size-5" />
                </button>

                <div className="relative h-48 w-full overflow-hidden rounded-2xl mb-6">
                  <Image
                    src={selectedPillar.image}
                    alt={t(selectedPillar.title)}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="font-mono text-xs font-bold text-primary bg-background/80 px-2.5 py-1 rounded-md">
                      Pillar #{selectedPillar.num}
                    </span>
                  </div>
                </div>

                <h3 className={`text-2xl sm:text-3xl font-bold text-foreground ${titleFont}`}>
                  {t(selectedPillar.title)}
                </h3>
                <p className={`text-xs text-primary font-semibold mt-1 ${deva}`}>
                  {t(selectedPillar.subtitle)}
                </p>

                <div className="space-y-4 mt-6">
                  <div className="rounded-xl border border-border/60 bg-background/60 p-4">
                    <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                      {lang === 'en' ? 'Comprehensive Analysis' : 'विस्तृत वैज्ञानिक एवं ऐतिहासिक विश्लेषण'}
                    </p>
                    <p className={`text-sm text-foreground/90 mt-1 leading-relaxed ${deva}`}>
                      {t(selectedPillar.details)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-primary/30 bg-primary/10 p-4">
                    <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                      {lang === 'en' ? 'Documented Artifacts & Citations' : 'प्रमाणित साक्ष्य एवं स्रोत'}
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {selectedPillar.evidenceList.map((ev, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-foreground/90">
                          <CheckCircle2 className="size-3.5 text-primary shrink-0" />
                          <span className={deva}>{t(ev)}</span>
                        </div>
                      ))}
                    </div>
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
