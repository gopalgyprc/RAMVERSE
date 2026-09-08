import type { LangText } from '@/components/language-provider'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

export type Stat = { value: string; label: LangText }

export type Destination = {
  name: LangText
  epithet: LangText
  image: string
}

export type TimelineStop = {
  date: LangText
  place: LangText
  note: LangText
  image: string
}

export type RelatedStory = {
  title: LangText
  image: string
}

export type Phase = {
  slug: string
  number: string
  title: LangText
  subtitle: LangText
  dates: LangText
  cover: string
  hero: string
  summary: LangText
  about: LangText
  stats: Stat[]
  route: LangText[]
  keyDestinations: Destination[]
  timeline: TimelineStop[]
  gallery: string[]
  reflection: LangText
  reflectionImage: string
  relatedStories: RelatedStory[]
}

export const homeStats: Stat[] = [
  { value: '48', label: T('दिन', 'Days', 'दिनानि') },
  { value: '10,000+', label: T('किलोमीटर', 'Kilometres', 'किलोमीटर') },
  { value: '03', label: T('चरण', 'Phases', 'चरणानि') },
]

export const homeGallery: { image: string; caption: LangText }[] = [
  { image: '/images/boat-river.png', caption: T('गंगा पर भोर', 'Dawn on the Ganga', 'गङ्गायां प्रभातम्') },
  { image: '/images/ayodhya.png', caption: T('अयोध्या धाम', 'Ayodhya Dham', 'अयोध्याधाम') },
  { image: '/images/kishkindha.png', caption: T('किष्किन्धा', 'Kishkindha', 'किष्किन्धा') },
  { image: '/images/mahabalipuram.png', caption: T('तट मंदिर', 'The Shore Temple', 'तटमन्दिरम्') },
  { image: '/images/stone-carving.png', caption: T('शिल्प की कथा', 'Story in stone', 'शिलायां कथा') },
  { image: '/images/misty-forest.png', caption: T('धुंध भरे वन', 'Misty forests', 'नीहारवनानि') },
]

export const phases: Phase[] = [
  {
    slug: 'northern',
    number: '01',
    title: T('उत्तर की यात्रा', 'The Northern Journey', 'उत्तरयात्रा'),
    subtitle: T('उत्तर भारत की यात्रा', 'The path of the early vanvas', 'उत्तरभारतयात्रा'),
    dates: T('16 फरवरी 2022 – 9 मार्च 2022', '16 February 2022 – 9 March 2022', '१६ फरवरी २०२२ – ९ मार्च २०२२'),
    cover: '/images/phase1-north.png',
    hero: '/images/phase1-north.png',
    summary: T(
      'वाराणसी से किष्किन्धा तक, श्री राम के आरम्भिक मार्ग का अनुसरण।',
      'From Varanasi to Kishkindha, following the early path of Shri Ram.',
      'वाराणसीतः किष्किन्धापर्यन्तम्, श्रीरामस्य आदिमार्गस्य अनुसरणम्।',
    ),
    about: T(
      'यात्रा का प्रथम चरण 16 फरवरी 2022 को हमारे गाँव से आरम्भ हुआ, जो वाराणसी, अयोध्या, शृंगवेरपुर, प्रयागराज, चित्रकूट, पंचवटी और किष्किन्धा तक फैला। हम उन्हीं मार्गों पर चले जिन पर श्री राम, सीता और लक्ष्मण ने अपने वनवास के समय पदार्पण किया था — उन स्थानों पर रुके जहाँ वे ठहरे, स्थानीय परम्पराओं को सुना, और इन पवित्र स्थलों की जीवंत विरासत का अनुभव किया।',
      'The first phase of the journey began on 16 February 2022 from our village, covering Varanasi, Ayodhya, Shringverpur, Prayagraj, Chitrakoot, Panchvati and Kishkindha. We followed the very paths on which Shri Ram, Sita and Lakshman walked during their vanvas — stepping at places where they stayed, listening to local traditions, and experiencing the living heritage of these sacred sites.',
      'यात्रायाः प्रथमं चरणं १६ फरवरी २०२२ दिने अस्माकं ग्रामात् आरब्धम्, यत् वाराणसी अयोध्या शृङ्गवेरपुरं प्रयागराजं चित्रकूटं पञ्चवटी किष्किन्धा च व्याप्नोत्। श्रीरामः सीता लक्ष्मणः च वनवासकाले येषु मार्गेषु अचरन् तेषु एव वयम् अचराम।',
    ),
    stats: [
      { value: '22', label: T('दिन', 'Days', 'दिनानि') },
      { value: '07', label: T('प्रमुख गंतव्य', 'Destinations', 'गन्तव्यानि') },
      { value: '2,500+', label: T('किलोमीटर', 'Kilometres', 'किलोमीटर') },
      { value: '04', label: T('राज्य', 'States', 'राज्यानि') },
    ],
    route: [
      T('वाराणसी', 'Varanasi', 'वाराणसी'),
      T('अयोध्या', 'Ayodhya', 'अयोध्या'),
      T('शृंगवेरपुर', 'Shringverpur', 'शृङ्गवेरपुरम्'),
      T('प्रयागराज', 'Prayagraj', 'प्रयागराजम्'),
      T('चित्रकूट', 'Chitrakoot', 'चित्रकूटम्'),
      T('पंचवटी', 'Panchvati', 'पञ्चवटी'),
      T('किष्किन्धा', 'Kishkindha', 'किष्किन्धा'),
    ],
    keyDestinations: [
      { name: T('वाराणसी', 'Varanasi', 'वाराणसी'), epithet: T('शाश्वत नगरी', 'The Eternal City', 'शाश्वतनगरी'), image: '/images/phase1-north.png' },
      { name: T('अयोध्या', 'Ayodhya', 'अयोध्या'), epithet: T('जन्मभूमि', 'The Birthplace', 'जन्मभूमिः'), image: '/images/ayodhya.png' },
      { name: T('शृंगवेरपुर', 'Shringverpur', 'शृङ्गवेरपुरम्'), epithet: T('मिलन-स्थल', 'The Meeting', 'सङ्गमस्थलम्'), image: '/images/boat-river.png' },
      { name: T('प्रयागराज', 'Prayagraj', 'प्रयागराजम्'), epithet: T('पवित्र संगम', 'The Sacred Sangam', 'पवित्रसङ्गमः'), image: '/images/chitrakoot.png' },
    ],
    timeline: [
      { date: T('16 फरवरी 2022', '16 Feb 2022', '१६ फरवरी'), place: T('वाराणसी', 'Varanasi', 'वाराणसी'), note: T('गाँव से यात्रा का आरम्भ', 'Journey begins from our village', 'ग्रामात् यात्रारम्भः'), image: '/images/phase1-north.png' },
      { date: T('17 फरवरी 2022', '17 Feb 2022', '१७ फरवरी'), place: T('अयोध्या', 'Ayodhya', 'अयोध्या'), note: T('दर्शन और अन्वेषण', 'Darshan and exploration', 'दर्शनम् अन्वेषणं च'), image: '/images/ayodhya.png' },
      { date: T('19 फरवरी 2022', '19 Feb 2022', '१९ फरवरी'), place: T('शृंगवेरपुर', 'Shringverpur', 'शृङ्गवेरपुरम्'), note: T('निषादराज और गंगा', 'Nishadraj and the Ganga', 'निषादराजः गङ्गा च'), image: '/images/boat-river.png' },
      { date: T('21 फरवरी 2022', '21 Feb 2022', '२१ फरवरी'), place: T('प्रयागराज', 'Prayagraj', 'प्रयागराजम्'), note: T('त्रिवेणी संगम और भारद्वाज आश्रम', 'Triveni Sangam and Bharadwaj Ashram', 'त्रिवेणीसङ्गमः भारद्वाजाश्रमः च'), image: '/images/chitrakoot.png' },
      { date: T('25 फरवरी 2022', '25 Feb 2022', '२५ फरवरी'), place: T('चित्रकूट', 'Chitrakoot', 'चित्रकूटम्'), note: T('प्रकृति की गोद में', 'In the lap of nature', 'प्रकृतेः क्रोडे'), image: '/images/chitrakoot.png' },
      { date: T('1 मार्च 2022', '1 Mar 2022', '१ मार्च'), place: T('पंचवटी', 'Panchvati', 'पञ्चवटी'), note: T('दक्षिण मार्ग का अनुसरण', 'Following the southern path', 'दक्षिणमार्गानुसरणम्'), image: '/images/misty-forest.png' },
      { date: T('9 मार्च 2022', '9 Mar 2022', '९ मार्च'), place: T('किष्किन्धा', 'Kishkindha', 'किष्किन्धा'), note: T('भक्ति की भूमि', 'The land of devotion', 'भक्तेः भूमिः'), image: '/images/kishkindha.png' },
    ],
    gallery: ['/images/boat-river.png', '/images/ayodhya.png', '/images/phase1-north.png', '/images/kishkindha.png', '/images/chitrakoot.png'],
    reflection: T(
      '“ये स्थान मात्र स्थल नहीं, ये श्री राम की यात्रा की जीवंत स्मृतियाँ हैं।”',
      "“These places are not just locations, they are living memories of Shri Ram's journey.”",
      '“एतानि स्थानानि न केवलं स्थलानि, श्रीरामयात्रायाः जीवन्तस्मृतयः सन्ति।”',
    ),
    reflectionImage: '/images/quote-cliff.png',
    relatedStories: [
      { title: T('तमसा का प्रथम रात्रि', 'The First Night at Tamasa', 'तमसायां प्रथमा रात्रिः'), image: '/images/chitrakoot.png' },
      { title: T('निषादराज की भक्ति', "Nishadraj's Devotion", 'निषादराजस्य भक्तिः'), image: '/images/boat-river.png' },
      { title: T('ब्रह्मकुंड में भरत', 'Bharat at Brahmakund', 'ब्रह्मकुण्डे भरतः'), image: '/images/ayodhya.png' },
      { title: T('यात्रा जारी है', 'The Journey Continues', 'यात्रा अनुवर्तते'), image: '/images/misty-forest.png' },
    ],
  },
  {
    slug: 'southern',
    number: '02',
    title: T('दक्षिण की यात्रा', 'The Southern Journey', 'दक्षिणयात्रा'),
    subtitle: T('दक्षिण भारत की यात्रा', 'Through the sacred south', 'दक्षिणभारतयात्रा'),
    dates: T('24 दिसंबर 2022 – 9 जनवरी 2023', '24 December 2022 – 9 January 2023', '२४ दिसम्बर २०२२ – ९ जनवरी २०२३'),
    cover: '/images/phase2-south.png',
    hero: '/images/phase2-south.png',
    summary: T(
      'बेंगलुरु से चेन्नई तक, दक्षिण के पवित्र नगरों से होकर।',
      'From Bengaluru to Chennai, through the sacred towns of South India.',
      'बेङ्गलूरुतः चेन्नैपर्यन्तम्, दक्षिणस्य पवित्रनगरैः।',
    ),
    about: T(
      'द्वितीय चरण 24 दिसंबर 2022 को बेंगलुरु से आरम्भ हुआ और श्रवणबेलगोला, मैसूर, ऊटी, तिरुचिरापल्ली, तंजावुर, रामेश्वरम, कोडियक्करई, वेलंकन्नी, चिदंबरम, पुदुचेरी, महाबलिपुरम और कांचीपुरम से होते हुए 9 जनवरी 2023 को चेन्नई में सम्पन्न हुआ। इस चरण ने दक्षिण भारत में श्री राम की यात्रा के गहन सांस्कृतिक और आध्यात्मिक सम्बन्धों को उजागर किया।',
      "The second phase began on 24 December 2022 from Bengaluru and took us through Shravanabelagola, Mysore, Ooty, Tiruchirappalli, Thanjavur, Rameshwaram, Kodiyakarai, Velankanni, Chidambaram, Puducherry, Mahabalipuram and Kanchipuram, ending at Chennai on 9 January 2023. This phase revealed the deep cultural and spiritual connections of Shri Ram's journey across South India.",
      'द्वितीयं चरणं २४ दिसम्बर २०२२ दिने बेङ्गलूरुतः आरब्धम्, बहूनि पवित्रनगराणि गत्वा ९ जनवरी २०२३ दिने चेन्नैनगरे समाप्तम्।',
    ),
    stats: [
      { value: '17', label: T('दिन', 'Days', 'दिनानि') },
      { value: '14', label: T('प्रमुख गंतव्य', 'Destinations', 'गन्तव्यानि') },
      { value: '4,500+', label: T('किलोमीटर', 'Kilometres', 'किलोमीटर') },
      { value: '05', label: T('राज्य', 'States', 'राज्यानि') },
    ],
    route: [
      T('बेंगलुरु', 'Bengaluru', 'बेङ्गलूरु'),
      T('श्रवणबेलगोला', 'Shravanabelagola', 'श्रवणबेलगोला'),
      T('मैसूर', 'Mysore', 'मैसूरु'),
      T('ऊटी', 'Ooty', 'ऊटी'),
      T('तिरुचिरापल्ली', 'Tiruchirappalli', 'तिरुचिरापल्ली'),
      T('तंजावुर', 'Thanjavur', 'तञ्जावुरम्'),
      T('रामेश्वरम', 'Rameshwaram', 'रामेश्वरम्'),
      T('कोडियक्करई', 'Kodiyakarai', 'कोडियक्करै'),
      T('वेलंकन्नी', 'Velankanni', 'वेलङ्कन्नी'),
      T('चिदंबरम', 'Chidambaram', 'चिदम्बरम्'),
      T('पुदुचेरी', 'Puducherry', 'पुदुचेरी'),
      T('महाबलिपुरम', 'Mahabalipuram', 'महाबलिपुरम्'),
      T('कांचीपुरम', 'Kanchipuram', 'काञ्चीपुरम्'),
      T('चेन्नई', 'Chennai', 'चेन्नै'),
    ],
    keyDestinations: [
      { name: T('रामेश्वरम', 'Rameshwaram', 'रामेश्वरम्'), epithet: T('पवित्र तट', 'The Sacred Shore', 'पवित्रतटः'), image: '/images/rameshwaram.png' },
      { name: T('तंजावुर', 'Thanjavur', 'तञ्जावुरम्'), epithet: T('मंदिरों की भूमि', 'Land of Temples', 'मन्दिराणां भूमिः'), image: '/images/phase2-south.png' },
      { name: T('चिदंबरम', 'Chidambaram', 'चिदम्बरम्'), epithet: T('ब्रह्मांडीय नृत्य', 'The Cosmic Dance', 'ब्रह्माण्डनृत्यम्'), image: '/images/stone-carving.png' },
      { name: T('कांचीपुरम', 'Kanchipuram', 'काञ्चीपुरम्'), epithet: T('सहस्र मंदिरों की नगरी', 'City of a Thousand Temples', 'सहस्रमन्दिरनगरी'), image: '/images/mahabalipuram.png' },
    ],
    timeline: [
      { date: T('24 दिसंबर 2022', '24 Dec 2022', '२४ दिसम्बर'), place: T('बेंगलुरु', 'Bengaluru', 'बेङ्गलूरु'), note: T('यात्रा का आरम्भ', 'Journey begins', 'यात्रारम्भः'), image: '/images/phase2-south.png' },
      { date: T('26 दिसंबर 2022', '26 Dec 2022', '२६ दिसम्बर'), place: T('श्रवणबेलगोला', 'Shravanabelagola', 'श्रवणबेलगोला'), note: T('भक्ति की भूमि', 'Land of devotion', 'भक्तेः भूमिः'), image: '/images/stone-carving.png' },
      { date: T('27 दिसंबर 2022', '27 Dec 2022', '२७ दिसम्बर'), place: T('मैसूर', 'Mysore', 'मैसूरु'), note: T('राजसी विरासत', 'Royal heritage', 'राजपरम्परा'), image: '/images/phase2-south.png' },
      { date: T('29 दिसंबर 2022', '29 Dec 2022', '२९ दिसम्बर'), place: T('ऊटी', 'Ooty', 'ऊटी'), note: T('नीलगिरि की पहाड़ियों में', 'In the Nilgiris', 'नीलगिरिषु'), image: '/images/misty-forest.png' },
      { date: T('31 दिसंबर 2022', '31 Dec 2022', '३१ दिसम्बर'), place: T('तिरुचिरापल्ली', 'Tiruchirappalli', 'तिरुचिरापल्ली'), note: T('मंदिर और परम्परा', 'Temples and tradition', 'मन्दिराणि परम्परा च'), image: '/images/phase2-south.png' },
      { date: T('2 जनवरी 2023', '2 Jan 2023', '२ जनवरी'), place: T('रामेश्वरम', 'Rameshwaram', 'रामेश्वरम्'), note: T('जहाँ सागर आस्था से मिलता है', 'Where the ocean meets faith', 'यत्र सागरः श्रद्धया मिलति'), image: '/images/rameshwaram.png' },
      { date: T('9 जनवरी 2023', '9 Jan 2023', '९ जनवरी'), place: T('चेन्नई', 'Chennai', 'चेन्नै'), note: T('द्वितीय चरण का समापन', 'End of the second phase', 'द्वितीयचरणसमाप्तिः'), image: '/images/mahabalipuram.png' },
    ],
    gallery: ['/images/rameshwaram.png', '/images/phase2-south.png', '/images/mahabalipuram.png', '/images/stone-carving.png', '/images/kishkindha.png'],
    reflection: T(
      '“दक्षिण में हर पग भारतीय सभ्यता का एक नया आयाम प्रकट करता है।”',
      '“Every step in the south reveals a new dimension of Bharatiya civilization.”',
      '“दक्षिणे प्रतिपदं भारतीयसभ्यतायाः नूतनं आयामं प्रकटयति।”',
    ),
    reflectionImage: '/images/rameshwaram.png',
    relatedStories: [
      { title: T('रामेश्वरम और सेतु', 'Rameshwaram and the Setu', 'रामेश्वरं सेतुः च'), image: '/images/rameshwaram.png' },
      { title: T('तंजावुर के मंदिर', 'The Temples of Thanjavur', 'तञ्जावुरस्य मन्दिराणि'), image: '/images/phase2-south.png' },
      { title: T('दिव्य चिदंबरम', 'Divine Chidambaram', 'दिव्यं चिदम्बरम्'), image: '/images/stone-carving.png' },
      { title: T('कांची की विरासत', 'The Legacy of Kanchipuram', 'काञ्च्याः परम्परा'), image: '/images/mahabalipuram.png' },
    ],
  },
  {
    slug: 'lanka',
    number: '03',
    title: T('लंका की यात्रा', 'The Sri Lanka Journey', 'लङ्कायात्रा'),
    subtitle: T('श्रीलंका की यात्रा', 'The final chapter in Lanka', 'श्रीलङ्कायात्रा'),
    dates: T('21 अगस्त 2024 – 30 अगस्त 2024', '21 August 2024 – 30 August 2024', '२१ अगस्त २०२४ – ३० अगस्त २०२४'),
    cover: '/images/phase3-lanka.png',
    hero: '/images/phase3-lanka.png',
    summary: T(
      'लंका की भूमि में अंतिम अध्याय का अन्वेषण।',
      'Exploring the final chapter in the land of Lanka.',
      'लङ्काभूमौ अन्तिमाध्यायस्य अन्वेषणम्।',
    ),
    about: T(
      'तृतीय चरण 21 से 30 अगस्त 2024 तक हुआ, जब हमने सड़क मार्ग से श्रीलंका की यात्रा की, श्री राम से जुड़े स्थानों का दर्शन किया। कोलंबो से गॉल तक, इस यात्रा ने लंका के इतिहास, संस्कृति और रामायण से इसके स्थायी सम्बन्ध की गहन अंतर्दृष्टि प्रदान की।',
      "The third phase took place from 21 to 30 August 2024, as we travelled across Sri Lanka by road, visiting places associated with Shri Ram. From Colombo to Galle, this journey offered profound insights into Lanka's history, culture and its enduring connection to the Ramayana.",
      'तृतीयं चरणं २१ तः ३० अगस्त २०२४ पर्यन्तम् अभवत्, यदा वयं मार्गेण श्रीलङ्कां गत्वा श्रीरामसम्बद्धानि स्थानानि अपश्याम।',
    ),
    stats: [
      { value: '10', label: T('दिन', 'Days', 'दिनानि') },
      { value: '11', label: T('प्रमुख गंतव्य', 'Destinations', 'गन्तव्यानि') },
      { value: '3,000+', label: T('किलोमीटर', 'Kilometres', 'किलोमीटर') },
      { value: '01', label: T('देश', 'Country', 'देशः') },
    ],
    route: [
      T('कोलंबो', 'Colombo', 'कोलम्बो'),
      T('चिलॉ', 'Chilaw', 'चिलॉ'),
      T('अनुराधापुरा', 'Anuradhapura', 'अनुराधापुरम्'),
      T('त्रिंकोमाली', 'Trincomalee', 'त्रिङ्कोमाली'),
      T('दांबुला', 'Dambulla', 'दाम्बुला'),
      T('कैंडी', 'Kandy', 'कैण्डी'),
      T('नुवारा एलिया', 'Nuwara Eliya', 'नुवाराएलिया'),
      T('वेलिमाडा', 'Welimada', 'वेलिमाडा'),
      T('एला', 'Ella', 'एला'),
      T('गॉल', 'Galle', 'गॉल'),
    ],
    keyDestinations: [
      { name: T('अनुराधापुरा', 'Anuradhapura', 'अनुराधापुरम्'), epithet: T('प्राचीन विरासत', 'Ancient Heritage', 'प्राचीनपरम्परा'), image: '/images/anuradhapura.png' },
      { name: T('सिगिरिया', 'Sigiriya', 'सिगिरिया'), epithet: T('भव्य शिला', 'The Majestic Rock', 'भव्यशिला'), image: '/images/phase3-lanka.png' },
      { name: T('कैंडी', 'Kandy', 'कैण्डी'), epithet: T('पवित्र अवशेष की भूमि', 'Land of the Sacred Relic', 'पवित्रावशेषभूमिः'), image: '/images/kandy.png' },
      { name: T('गॉल', 'Galle', 'गॉल'), epithet: T('जहाँ इतिहास मिलते हैं', 'Where Histories Meet', 'यत्र इतिहासाः मिलन्ति'), image: '/images/ella.png' },
    ],
    timeline: [
      { date: T('21 अगस्त 2024', '21 Aug 2024', '२१ अगस्त'), place: T('कोलंबो', 'Colombo', 'कोलम्बो'), note: T('श्रीलंका में आगमन', 'Arrival in Sri Lanka', 'श्रीलङ्कायां आगमनम्'), image: '/images/phase3-lanka.png' },
      { date: T('22 अगस्त 2024', '22 Aug 2024', '२२ अगस्त'), place: T('चिलॉ', 'Chilaw', 'चिलॉ'), note: T('तटीय परम्पराएँ', 'Coastal traditions', 'तटपरम्पराः'), image: '/images/ella.png' },
      { date: T('23 अगस्त 2024', '23 Aug 2024', '२३ अगस्त'), place: T('अनुराधापुरा', 'Anuradhapura', 'अनुराधापुरम्'), note: T('प्राचीन सम्बन्ध', 'Ancient connections', 'प्राचीनसम्बन्धाः'), image: '/images/anuradhapura.png' },
      { date: T('24 अगस्त 2024', '24 Aug 2024', '२४ अगस्त'), place: T('त्रिंकोमाली', 'Trincomalee', 'त्रिङ्कोमाली'), note: T('किंवदंतियों की भूमि', 'Land of legends', 'किंवदन्तीनां भूमिः'), image: '/images/kandy.png' },
      { date: T('25 अगस्त 2024', '25 Aug 2024', '२५ अगस्त'), place: T('दांबुला', 'Dambulla', 'दाम्बुला'), note: T('आस्था की गुफाएँ', 'Caves of faith', 'श्रद्धायाः गुहाः'), image: '/images/anuradhapura.png' },
      { date: T('27 अगस्त 2024', '27 Aug 2024', '२७ अगस्त'), place: T('कैंडी', 'Kandy', 'कैण्डी'), note: T('पवित्र नगरी', 'The sacred city', 'पवित्रनगरी'), image: '/images/kandy.png' },
      { date: T('30 अगस्त 2024', '30 Aug 2024', '३० अगस्त'), place: T('गॉल', 'Galle', 'गॉल'), note: T('यात्रा का समापन', 'End of the journey', 'यात्रासमाप्तिः'), image: '/images/ella.png' },
    ],
    gallery: ['/images/phase3-lanka.png', '/images/anuradhapura.png', '/images/kandy.png', '/images/ella.png', '/images/misty-forest.png'],
    reflection: T(
      '“लंका में कथा केवल कही नहीं जाती, वह भूमि, लोगों और उनकी परम्पराओं में आज भी जीवित है।”',
      '“In Lanka, the story is not just told, it is still alive in the land, the people and their traditions.”',
      '“लङ्कायां कथा न केवलं कथ्यते, सा भूमौ जनेषु परम्परासु च अद्यापि जीवति।”',
    ),
    reflectionImage: '/images/phase3-lanka.png',
    relatedStories: [
      { title: T('रामायण में लंका', 'Lanka in the Ramayana', 'रामायणे लङ्का'), image: '/images/phase3-lanka.png' },
      { title: T('अनुराधापुरा के चिह्न', 'Traces in Anuradhapura', 'अनुराधापुरे चिह्नानि'), image: '/images/anuradhapura.png' },
      { title: T('सिगिरिया की किंवदंतियाँ', 'Sigiriya and its Legends', 'सिगिरियायाः किंवदन्त्यः'), image: '/images/kandy.png' },
      { title: T('जीवंत लंका', 'The Living Lanka', 'जीवन्ती लङ्का'), image: '/images/ella.png' },
    ],
  },
]

export function getPhase(slug: string): Phase | undefined {
  return phases.find((p) => p.slug === slug)
}
