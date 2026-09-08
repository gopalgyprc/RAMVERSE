'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  Heart,
  Shield,
  Star,
  Users,
  CheckCircle2,
  Compass,
  ArrowRight,
  BookOpen,
  Quote,
  Lightbulb,
  X,
  RefreshCw,
  Image as ImageIcon,
} from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { useLang, type LangText } from '@/components/language-provider'
import { ShlokaGeneratorModal } from '@/components/ui/shloka-generator-modal'
import { ui } from '@/lib/i18n'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import { ForestParticles } from '@/components/journey/forest-particles'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

interface VirtueData {
  num: string
  name: LangText
  sanskritTerm: string
  meaning: LangText
  explanation: LangText
  episode: LangText
  modernLesson: LangText
  shloka: string
  image: string
  tag: LangText
}

interface SocialBond {
  id: string
  name: LangText
  character: LangText
  image: string
  title: LangText
  lesson: LangText
  quote: string
}

const VIRTUES: VirtueData[] = [
  {
    num: '01',
    name: T('धृति (धैर्य व अडिगता)', 'Dhriti (Fortitude & Patience)', 'धृतिः (धैर्यम्)'),
    sanskritTerm: 'धृतिः',
    meaning: T(
      'प्रतिकूल एवं दारुण परिस्थितियों में भी मन का अडिग, शांत एवं स्थिर रहना',
      'Unwavering steadiness of consciousness in times of trial, crisis and adversity',
      'विपत्तौ धैर्यधारणम् अविचलचित्तता च',
    ),
    explanation: T(
      'चौदह वर्ष के कठोर वनवास, कंटीले मार्गों और सीता विरह के दारुण कष्टों में भी श्री राम ने धैर्य का कभी त्याग नहीं किया और शांत चित्त से धर्म का पालन किया।',
      'Even across fourteen years of harsh exile, forest thorns, and profound sorrow, Shri Ram remained serenely unshaken, exemplifying supreme spiritual patience.',
      'सर्वकष्टेषु अपि श्रीरामः धैर्यं न तत्याज, शान्तचित्तेन धर्मम् अपालयत्।',
    ),
    episode: T(
      'राज्याभिषेक के स्थान पर वनवास का आदेश मिलने पर भी श्री राम के मुख-मंडल पर किंचित् भी विषाद नहीं आया, अपितु चंद्रवत् प्रशांत कांति बनी रही।',
      'When commanded into exile on the eve of his coronation, not a shadow of sorrow touched Ram’s countenance, shining with radiant equanimity.',
      'वनवासाज्ञायां सत्यामपि श्रीरामस्य मुखे प्रसन्नतैव आसीत्।',
    ),
    modernLesson: T(
      'जीवन के अप्रत्याशित संकटों और असफलताओं में अवसादग्रस्त हुए बिना शांत रहकर विवेकपूर्ण निर्णय लेना।',
      'Staying calm and centered during sudden crises or professional setbacks rather than reacting impulsively.',
      'संकटसमये धैर्यं रक्षित्वा सम्यक् निर्णयस्वीकरणम्।',
    ),
    shloka: '“धृत्या स्वधर्मं न जहाति वीरः।”',
    image: '/images/quote-cliff.png',
    tag: T('मानसिक संतुलन', 'Mental Fortitude', 'चित्तस्थैर्यम्'),
  },
  {
    num: '02',
    name: T('क्षमा (सहनशीलता व दया)', 'Kshama (Forgiveness & Grace)', 'क्षमा (सहनशीलता)'),
    sanskritTerm: 'क्षमा',
    meaning: T(
      'सामर्थ्यवान् होकर भी प्रतिशोध की भावना का सर्वथा त्याग और करुणामयी क्षमा',
      'Total absence of malice or vengefulness despite possessing the absolute power to punish',
      'अपराधिनः प्रति अपि द्वेषत्यागः क्षमादानं च',
    ),
    explanation: T(
      'माता कैकेयी द्वारा दिए गए दारुण वनवास के उपरांत भी श्री राम के मन में उनके प्रति केवल अगाध आदर, क्षमा और मातृ-प्रेम रहा।',
      'Despite the harsh exile caused by Kaikeyi, Ram harbored only unconditional reverence, forgiveness, and childlike affection for her.',
      'कैकेयीं प्रति अपि श्रीरामस्य हृदये मातृस्नेहः क्षमा च आसीत्।',
    ),
    episode: T(
      'वन से लौटने के उपरांत श्री राम सबसे पहले माता कैकेयी के चरण स्पर्श करने उनके भवन में गए ताकि उनके मन में कोई ग्लानि न रहे।',
      'Upon returning from exile, Shri Ram visited Kaikeyi first to touch her feet, absolving her of all lingering sorrow or guilt.',
      'प्रत्यागमने श्रीरामः प्रथमतः कैकेयीं प्रणम्य तस्याः संतापम् अनयत्।',
    ),
    modernLesson: T(
      'कटुता और बैर को भुलाकर क्षमा भाव अपनाना, जो मानसिक शांति और संबंधों को सुधारने का मूल मंत्र है।',
      'Releasing resentments and grudges to foster emotional freedom, reconciliation, and inner peace.',
      'शत्रुतायाः परित्यागः क्षमया सम्बन्धसुधारः।',
    ),
    shloka: '“क्षमा शस्त्रं करे यस्य दुर्जनः किं करिष्यति।”',
    image: '/images/story/kaikeyi-boon.jpg',
    tag: T('करुणा व क्षमादान', 'Grace & Forgiveness', 'करुणा'),
  },
  {
    num: '03',
    name: T('दम (मन व इच्छाओं पर नियंत्रण)', 'Dama (Self-Restraint)', 'दमः (मनोनियन्त्रणम्)'),
    sanskritTerm: 'दमः',
    meaning: T(
      'मन, वासनाओं और प्रलोभनों को सदा विवेक, नीति और मर्यादा के अधीन रखना',
      'Mastering selfish desires and worldly impulses under the guidance of higher wisdom',
      'इच्छानां वासनानां च मर्यादायां संयमनम्',
    ),
    explanation: T(
      'राजपाट, स्वर्णिम लंका और सांसारिक ऐश्वर्य के प्रलोभन को क्षणार्ध में तृणवत त्याग देना दम का सर्वोच्च प्रमाण है।',
      'Effortlessly renouncing the golden kingdom and worldly luxuries in an instant stands as the pinnacle of self-restraint.',
      'सर्वभोगविलासस्य तृणवत् परित्यागः दमस्य पराकाष्ठा।',
    ),
    episode: T(
      'शूर्पणखा के कामासक्त प्रलोभन और लंका के स्वर्णिम वैभव को प्रभु राम ने एक पल में ठुकरा दिया और एकपत्नीव्रत का पालन किया।',
      'Firmly rejecting illicit advances and golden treasures, remaining steadfast in the vow of Eka-Patni-Vrata.',
      'एकपत्नीव्रतं पालयित्वा श्रीरामः संयमस्य आदर्शं स्थापितवान्।',
    ),
    modernLesson: T(
      'उपभोक्तावादी युग में अनियंत्रित इच्छाओं पर संयम रखना और चरित्र की पवित्रता बनाए रखना।',
      'Practicing ethical self-restraint and discipline against digital addictions and materialistic impulses.',
      'भोगलोभसंयमः चारित्र्यसंरक्षणं च।',
    ),
    shloka: '“दमेन सदृशं मित्रं नान्यदस्ति जगत्त्रये।”',
    image: '/images/story/ayodhya-palace.jpg',
    tag: T('आत्म-संयम', 'Self Mastery', 'आत्मसंयमः'),
  },
  {
    num: '04',
    name: T('अस्तेय (अचौर्य एवं निर्लोभता)', 'Asteya (Non-Covetousness)', 'अस्तेयम् (अचौर्यम्)'),
    sanskritTerm: 'अस्तेयम्',
    meaning: T(
      'दूसरों की संपत्ति, अधिकार या वैभव पर कभी लोभ न करना और अपने धर्म में संतुष्ट रहना',
      'Never coveting, stealing, or desiring what rightfully belongs to another entity',
      'परद्रव्येषु अनभिलाषा परस्वहरणत्यागः',
    ),
    explanation: T(
      'रावण पर विजय प्राप्त करने के उपरांत भी स्वर्णिम लंका से एक तिनका भी न लेकर विभीषण को सम्पूर्ण राज्य सौंप दिया।',
      'Even after conquering the glittering wealth of golden Lanka, Ram did not claim a speck of gold, handing it to Vibhishana.',
      'लङ्काविजये अपि स्वर्णे लोभो न कृतः, विभीषणाय राज्यं दत्तम्।',
    ),
    episode: T(
      'लक्ष्मण द्वारा लंका के सौंदर्य की प्रशंसा करने पर श्री राम ने कहा— “जननी जन्मभूमिश्च स्वर्गादपि गरीयसी” — मुझे सोने की लंका नहीं अपनी अयोध्या ही प्रिय है।',
      'When Lakshman admired Lanka’s gold, Ram proclaimed: Mother and Motherland are superior even to Heaven—Lanka belongs to its people.',
      '“जननी जन्मभूमिश्च स्वर्गादपि गरीयसी।”',
    ),
    modernLesson: T(
      'व्यापारिक, बौद्धिक और सामाजिक जीवन में ईमानदारी बरतना और दूसरों के अधिकारों का सम्मान करना।',
      'Upholding deep integrity, intellectual honesty, and respecting others’ rightful property and credit.',
      'सत्यनिष्ठा परस्वसम्मानं च।',
    ),
    shloka: '“अस्तेयं सर्वधर्माणां मूलं भवति पावनम्।”',
    image: '/images/anuradhapura.png',
    tag: T('निर्लोभ आचरण', 'Integrity & Contentment', 'निर्लोभता'),
  },
  {
    num: '05',
    name: T('शौच (आंतरिक व बाह्य शुद्धि)', 'Shaucha (Purity of Thought & Body)', 'शौचम् (शुद्धता)'),
    sanskritTerm: 'शौचम्',
    meaning: T(
      'तन की बाह्य स्वच्छता के साथ मन, वचन और कर्म की निष्कलंक आंतरिक पवित्रता',
      'Total purity of consciousness, word, deed, and external physical body',
      'कायिक-वाचिक-मानसिकी त्रिविधा शुद्धिः',
    ),
    explanation: T(
      'श्री राम का प्रत्येक विचार, वचन और कर्म सर्वदा निष्कलंक, निर्मल और समस्त चराचर के कल्याण से ओतप्रोत रहा।',
      'Every thought, utterance, and deed of Shri Ram was immaculately pure and dedicated to the welfare of all beings.',
      'मनसा वाचा कर्मणा च श्रीरामस्य परमशुद्धता आसीत्।',
    ),
    episode: T(
      'गंगा, मंदाकिनी और सरयू के पावन जल में नित्य प्रातः स्नान कर संध्योपासन और पवित्र अंतःकरण से जीवन यापन।',
      'Beginning every morning with sacred river ablutions, Vedic prayers, and immaculate purity of intention.',
      'नित्यं पावननदीषु स्नात्वा सन्ध्योपासनं कृतम्।',
    ),
    modernLesson: T(
      'पर्यावरणीय स्वच्छता के साथ-साथ विचारों की नकारात्मकता और वैमनस्य से मन को शुद्ध रखना।',
      'Maintaining environmental cleanliness alongside purifying mental feed from toxicity and negativity.',
      'पर्यावरणशुद्धिः मानसिकशुद्धिः च।',
    ),
    shloka: '“शौचेन लभते सौख्यं मनसः शुद्धिरुत्तमा।”',
    image: '/images/boat-river.png',
    tag: T('पवित्रता', 'Immaculate Purity', 'पवित्रता'),
  },
  {
    num: '06',
    name: T('इन्द्रिय-निग्रह (संयम व एकाग्रता)', 'Indriya-Nigraha (Sensory Mastery)', 'इन्द्रियनिग्रहः (संयमः)'),
    sanskritTerm: 'इन्द्रियनिग्रहः',
    meaning: T(
      'ज्ञानेन्द्रियों और कर्मेन्द्रियों को भटकाव से रोककर धर्म एवं लोक-कल्याण में लगाना',
      'Mastering the senses and sublimating sensory drives in selfless service to humanity',
      'इन्द्रियाणां विषयान् निरुध्य सद्धर्मे नियोजनम्',
    ),
    explanation: T(
      'चौदह वर्ष वन के कठोर वातावरण में मुनि-वेष में रहकर एकाग्र तपस्वी जीवन बिताना।',
      'Living as a focused ascetic throughout fourteen years in the wilderness without sensory distraction.',
      'मुनिवृत्त्या जितेन्द्रियजीवनं यापितम्।',
    ),
    episode: T(
      'कंद, मूल और फलों का अल्पाहार करते हुए भूमि पर शयन कर भी श्री राम सर्वदा ऊर्जावान् और तेजस्वी रहे।',
      'Sleeping on forest grass and partaking of simple roots and wild fruits while radiating divine energy.',
      'भूमिगतशयनेन अपि तेजस्वी श्रीरामः।',
    ),
    modernLesson: T(
      'डिजिटल विकर्षणों और क्षणिक सुखों के प्रलोभन से बचकर अपने उच्च लक्ष्यों पर एकाग्र रहना।',
      'Mastering attention against digital dopamine traps to focus on profound personal and spiritual goals.',
      'एकाग्रता रक्षणं लक्ष्यानुशीलनं च।',
    ),
    shloka: '“इन्द्रियाणां जयेनैव सर्वसिद्धिः प्रजायते।”',
    image: '/images/misty-forest.png',
    tag: T('एकाग्र साधना', 'Disciplined Focus', 'इन्द्रियजयः'),
  },
  {
    num: '07',
    name: T('धी (सद्बुद्धि एवं विवेक)', 'Dhee (Discerning Wisdom)', 'धीः (सद्बुद्धिः)'),
    sanskritTerm: 'धीः',
    meaning: T(
      'उचित और अनुचित का सूक्ष्म विवेक और कठिन परिस्थितियों में सही निर्णय लेने की क्षमता',
      'Clear moral discernment of righteous duty in complex crises and ethical dilemmas',
      'सदसद्विवेकज्ञानं यथार्थनिर्णयक्षमता',
    ),
    explanation: T(
      'भरत के सेना सहित चित्रकूट आने पर लक्ष्मण के संदेह को शांत कर भरत के पावन भ्रातृ-प्रेम को पहचानना धी का प्रमाण है।',
      'Seeing the pure soul of Bharat when Lakshman suspected war shows the clarity of divine discernment.',
      'लक्ष्मणस्य क्रोधं निवार्य भरतस्य पावनस्नेहः परिज्ञातः।',
    ),
    episode: T(
      'विभीषण के शरणागत होने पर सुग्रीव आदि के विरोध के बावजूद धर्म की रक्षा हेतु विभीषण को स्वीकार किया।',
      'Welcoming Vibhishana despite military suspicions, discerning his noble intention to protect Dharma.',
      'विभीषणस्य धर्मनिष्ठां ज्ञात्वा अभयं दत्तम्।',
    ),
    modernLesson: T(
      'पूर्वाग्रहों से मुक्त होकर निष्पक्ष दृष्टि से सत्य को परखना और सम्यक् निर्णय लेना।',
      'Cultivating objective critical thinking free of biases to make fair, ethical, and wise decisions.',
      'निष्पक्षविवेकः सम्यग्विचारः च।',
    ),
    shloka: '“धीमान् स एव विज्ञेयो यः सदसद्विवेचकः।”',
    image: '/images/chitrakoot.png',
    tag: T('सूक्ष्म विवेक', 'Discerning Wisdom', 'विवेकबुद्धिः'),
  },
  {
    num: '08',
    name: T('विद्या (आत्म-ज्ञान एवं कौशल)', 'Vidya (Spiritual Knowledge)', 'विद्या (आत्मज्ञानम्)'),
    sanskritTerm: 'विद्या',
    meaning: T(
      'शास्त्रों का गूढ़ ज्ञान, आत्म-तत्व का प्रत्यक्ष बोध और ज्ञान का लोक-कल्याण में उपयोग',
      'Profound comprehension of Vedic sciences, spiritual truth, and skills applied for upliftment',
      'वेदशास्त्रज्ञानम् आत्मबोधः लोककल्याणार्थं च प्रयोगः',
    ),
    explanation: T(
      'ऋषि वशिष्ठ, विश्वामित्र और भारद्वाज से प्राप्त विद्या का प्रयोग अहंकार हेतु नहीं, अपितु समाज-कल्याण में किया।',
      'Applying profound wisdom received from master sages for the protection and enlightenment of humanity.',
      'ऋषिप्रदत्तविद्यायाः लोकरक्षणाय प्रयोगः।',
    ),
    episode: T(
      'धनुर्वेद के साथ-साथ राजनीति, वनस्पति शास्त्र और नक्षत्र विज्ञान के ज्ञाता मर्यादा पुरुषोत्तम श्री राम।',
      'Master of sacred weaponry, diplomatic statecraft, botano-geography, and cosmic astronomy.',
      'सर्वविद्यापारङ्गतः श्रीरामः।',
    ),
    modernLesson: T(
      'शिक्षा को केवल आजीविका का साधन न बनाकर उसे समाज सेवा और आत्म-विकास का माध्यम बनाना।',
      'Using education not just for livelihood, but as a noble tool for service, character, and enlightenment.',
      'ज्ञानस्य सदुपयोगः लोकोपकाराय।',
    ),
    shloka: '“सा विद्या या विमुक्तये।”',
    image: '/images/stone-carving.png',
    tag: T('ज्ञान व चेतना', 'Sacred Enlightenment', 'विद्या'),
  },
  {
    num: '09',
    name: T('सत्य (सत्यनिष्ठा व वचन-पालन)', 'Satya (Uncompromising Truth)', 'सत्यम् (सत्यनिष्ठा)'),
    sanskritTerm: 'सत्यम्',
    meaning: T(
      'मन, वचन और कर्म से सत्य का निष्ठापूर्वक पालन करना, चाहे प्राणों का ही संकट क्यों न हो',
      'Upholding truth at all costs without compromise—the bedrock of righteous character',
      'मनसा वाचा कर्मणा च सत्यस्य अक्षुण्णं पालनम्',
    ),
    explanation: T(
      '“रघुकुल रीति सदा चलि आई, प्राण जाहुँ बरु बचनु न जाई।” — पिता के सत्य की रक्षा हेतु सिंहासन का परित्याग।',
      '“Life may depart, but a sacred word of truth shall never be broken”—honoring father’s truth above empire.',
      'पितुः सत्यपालनार्थं सर्वसुखपरित्यागः।',
    ),
    episode: T(
      'भरत और प्रजा के बारंबार अनुरोध के बावजूद श्री राम ने 14 वर्ष का वनवास पूर्ण करने का अपना सत्य वचन नहीं तोड़ा।',
      'Despite intense pleadings from mother, ministers, and Bharat, Ram refused to break his 14-year vow.',
      'सत्यव्रतपालनाय चतुर्दशवर्षाणि यावत् वने एव स्थितः।',
    ),
    modernLesson: T(
      'अपने वचनों और प्रतिबद्धताओं पर खरा उतरना, जो व्यक्ति की विश्वसनीयता और सम्मान का आधार है।',
      'Remaining trustworthy and committed to one’s word in relationships, promises, and professional duty.',
      'सत्यवादिता विश्वासार्हता च।',
    ),
    shloka: '“सत्यमेव जयते नानृतम्।”',
    image: '/images/hero-main.png',
    tag: T('सत्यमेव जयते', 'Truth Above All', 'सत्यव्रतम्'),
  },
  {
    num: '10',
    name: T('अक्रोध (क्रोध का अभाव व शांति)', 'Akrodha (Freedom from Malice)', 'अक्रोधः (शान्तिः)'),
    sanskritTerm: 'अक्रोधः',
    meaning: T(
      'अपमान, विरोध और कटुता के समय भी क्रोध पर पूर्ण विजय प्राप्त कर शांत व प्रसन्न रहना',
      'Remaining calm, gentle, and free from fury even in the face of grave provocation',
      'अपमाने निन्दायां वा जातेऽपि क्रोधरहितत्वम्',
    ),
    explanation: T(
      'रावण के दूतों (शुक-सारण) के पकड़े जाने पर भी क्रोध न कर उन्हें वानर सेना का निरीक्षण कराकर सकुशल विदा किया।',
      'When enemy spies Shuk and Saran were captured, Ram did not punish them; he showed them the army and released them safely.',
      'शत्रुदूतानपि क्षमयित्वा सकुशलं विसर्जितवान्।',
    ),
    episode: T(
      'समुद्र द्वारा प्रार्थना न सुनने पर केवल मर्यादा स्थापनार्थ शस्त्र संधान किया, किंतु समुद्र के झुकते ही अभय प्रदान किया।',
      'Displaying stern resolve only when necessary for justice, but instantly forgiving when surrendered.',
      'समुद्रस्य शरणागतौ सद्यः एव अभयं दत्तम्।',
    ),
    modernLesson: T(
      'आवेग और क्रोध पर नियंत्रण रखकर विवादों को बातचीत, समझदारी और शांति से सुलझाना।',
      'Diffusing anger and toxic conflicts through composure, dialogue, empathy, and active listening.',
      'क्रोधनिग्रहः शान्त्या समस्यासमाधानम्।',
    ),
    shloka: '“अक्रोधेन जयेत् क्रोधमसाधुं साधुना जयेत्।”',
    image: '/images/rameshwaram.png',
    tag: T('परम शांति', 'Supreme Serenity', 'अक्रोधः'),
  },
]

const SOCIAL_BONDS: SocialBond[] = [
  {
    id: 'guha',
    name: T('निषादराज गुह', 'Nishadraj Guha', 'निषादराजगुहः'),
    character: T('भीलराज / आदिवासी सखा', 'Tribal Chieftain', 'निषादपतिः'),
    image: '/images/boat-river.png',
    title: T('सहोदर भ्राता का दर्जा', 'Fraternal Equality', 'भ्रातृसमानं सम्मानम्'),
    lesson: T(
      'राजकुमार राम ने वनवासी भीलराज को गले लगाकर अपने सहोदर भ्राता लक्ष्मण जैसा स्नेह और सम्मान दिया।',
      'Prince Ram embraced the tribal chieftain as an equal brother, erasing all social hierarchies.',
      'श्रीरामेण निषादराजः भ्रातृवत् आलिङ्गितः।',
    ),
    quote: '“गुहहिं भेंटि कुशल बूझी। प्रेम मगन मन नहिं कछु सूझी॥”',
  },
  {
    id: 'kewat',
    name: T('केवट नाविक', 'Kewat the Boatman', 'भक्तनाविकः केवटः'),
    character: T('निर्मल भक्त', 'Humble Ferryman', 'नाविकः'),
    image: '/images/boat-river.png',
    title: T('चरण पखारने का पावन अधिकार', 'Innocent Devotion Honored', 'भक्तिस्वीकरणम्'),
    lesson: T(
      'भगवान् ने एक साधारण नाविक के भोले प्रेम और श्रद्धा को सर्वोच्च स्थान देकर उसके कुल का उद्धार किया।',
      'Honoring the humble boatman’s simple love, granting salvation to his entire lineage.',
      'केवटस्य पादप्रक्षालनभक्तिं स्वीकृतवान्।',
    ),
    quote: '“पद पखारि जलु पान करि, आपु सहित परिवार। पितर पारि करि प्रभुहि पुनि, मुदित गयउ लेइ पार॥”',
  },
  {
    id: 'shabari',
    name: T('माता शबरी', 'Mata Shabari', 'माता शबरी'),
    character: T('वनवासी तपस्विनी', 'Elderly Forest Ascetic', 'शबरी तपस्विनी'),
    image: '/images/kishkindha.png',
    title: T('प्रेम-भरे जूठे बेरों का भोग', 'Transcending All Status', 'प्रेमफलस्वीकारः'),
    lesson: T(
      'उच्च-नीच, जाति और कुल का भेद मिटाकर शबरी के चखे हुए मीठे बेरों को प्रभु ने अमृत मानकर खाया।',
      'Tasting forest berries with divine delight, proclaiming that only pure Bhakti connects soul to God.',
      'शबर्याः भक्तानि फलानि अमृतरूपेण भुक्तानि।',
    ),
    quote: '“मानउँ एक भगति कर नाता। जाति पांति कुल धर्म बड़ाई॥”',
  },
  {
    id: 'jatayu',
    name: T('गृध्रराज जटायु', 'King Jatayu', 'गृध्रराजः जटायुः'),
    character: T('पक्षीराज / धर्म-शहीद', 'Noble Bird Martyr', 'पक्षीराजः'),
    image: '/images/overview-ram.png',
    title: T('पिता के समान अंतिम संस्कार', 'Filial Rites for a Bird', 'पितृवत् अन्त्येष्टिः'),
    lesson: T(
      'माता सीता की रक्षा में वीरगति पाने वाले जटायु को प्रभु राम ने अपनी गोद में रखकर पिता दशरथ जैसा तर्पण दिया।',
      'Performing last rites for the heroic bird as his own father, conferring supreme spiritual Moksha.',
      'जटायवे स्वपितृवत् तर्पणं मोक्षं च दत्तम्।',
    ),
    quote: '“परहित बस जिन्ह के मन माहीं। तिन्ह कहुँ जग दुर्लभ कछु नाहीं॥”',
  },
  {
    id: 'vibhishana',
    name: T('विभीषण व सुग्रीव', 'Vibhishana & Sugriva', 'विभीषणः सुग्रीवः च'),
    character: T('शरणागत भक्त', 'Seeking Sacred Refuge', 'शरणागतभक्तौ'),
    image: '/images/ella.png',
    title: T('शरणागत को अभयदान', 'Universal Sanctuary', 'अभयदानम्'),
    lesson: T(
      'शत्रु का भ्राता होने पर भी विभीषण की शरणागति स्वीकार कर लंका का राजा घोषित किया।',
      'Granting immediate fearless refuge to the surrendered, proving divine grace knows no boundaries.',
      'शत्रुसहोदराय अपि अभयं दत्त्वा राज्यं समर्पितम्।',
    ),
    quote: '“सकृदेव प्रपन्नाय तवास्मीति च याचते। अभयं सर्वभूतेभ्यो ददाम्येतद् व्रतं मम॥”',
  },
]

export default function ValuesPage() {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const [activeTab, setActiveTab] = useState<'virtues' | 'equality' | 'reflection'>('virtues')
  const [selectedVirtue, setSelectedVirtue] = useState<VirtueData | null>(null)
  const [randomVirtueIdx, setRandomVirtueIdx] = useState(0)
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false)

  const getRandomVirtue = () => {
    let newIdx = Math.floor(Math.random() * VIRTUES.length)
    if (newIdx === randomVirtueIdx) {
      newIdx = (newIdx + 1) % VIRTUES.length
    }
    setRandomVirtueIdx(newIdx)
  }

  const currentReflectionVirtue = VIRTUES[randomVirtueIdx]

  return (
    <>
      <SiteNav />
      <main className="pt-20 bg-background text-foreground min-h-screen relative overflow-hidden">
        {/* Dynamic Background Particle Mesh */}
        <ForestParticles atmosphere="dawn" intensity={25} />

        {/* HERO BANNER SECTION */}
        <section className="relative overflow-hidden border-b border-border/40 py-14 sm:py-16 lg:py-20 text-center">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-xs text-primary backdrop-blur-md shadow-[0_0_20px_rgba(234,179,8,0.25)] mb-3 sm:mb-4">
                <Sparkles className="size-3.5 text-primary animate-pulse" />
                <span className={deva}>{t(ui.valuesPage.kicker)}</span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="w-full flex justify-center text-center">
              <h1 className={`mx-auto max-w-4xl text-center text-3xl sm:text-5xl lg:text-6xl font-black ${lang === 'en' ? 'tracking-tight' : 'tracking-normal'} text-foreground ${titleFont} pt-2 pb-2 leading-[1.2] sm:leading-[1.25]`}>
                <span className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 filter drop-shadow-[0_4px_20px_rgba(234,179,8,0.35)]">
                  {t(ui.valuesPage.heading)}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2} className="w-full flex justify-center text-center">
              <p className={`mx-auto mt-3 sm:mt-4 max-w-3xl px-2 text-center text-sm sm:text-base md:text-lg font-medium text-foreground/85 leading-relaxed ${deva}`}>
                {t(ui.valuesPage.subtitle)}
              </p>
            </Reveal>

            {/* Sacred Shloka Banner with Wallpaper Studio Button */}
            <Reveal delay={0.3}>
              <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-primary/40 bg-card/75 p-5 backdrop-blur-xl shadow-xl relative group">
                <p className="font-deva text-base sm:text-lg font-bold text-primary leading-relaxed">
                  “धृतिः क्षमा दमोऽस्तेयं शौचमिन्द्रियनिग्रहः। धीर्विद्या सत्यमक्रोधो दशकं धर्मलक्षणम्॥”
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border/40">
                  <p className={`text-xs text-muted-foreground ${deva}`}>
                    — मनुस्मृति / वाल्मीकि रामायण आलोक (परिचय ग्रन्थ)
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsGeneratorOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground shadow-sm"
                  >
                    <ImageIcon className="size-3.5" />
                    <span>{lang === 'en' ? 'Create Shloka Wallpaper' : 'श्लोक वॉलपेपर बनाएं'}</span>
                  </button>
                </div>
              </div>
            </Reveal>

            {/* INTERACTIVE NAVIGATION TABS */}
            <Reveal delay={0.4}>
              <div className="mt-10 inline-flex items-center rounded-full border border-border/80 bg-card/70 p-1.5 backdrop-blur-md shadow-lg">
                {[
                  { key: 'virtues', label: T('१० धर्म-लक्षण', '10 Dharmic Virtues', 'दशधर्मलक्षणानि'), icon: Shield },
                  { key: 'equality', label: T('सामाजिक समरसता', 'Social Harmony', 'सामाजिकसमरसता'), icon: Users },
                  { key: 'reflection', label: T('दैनिक धर्म विचार', 'Daily Reflection', 'दैनिकधर्मविचारः'), icon: Lightbulb },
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

        {/* TAB 1: 10 DHARMIC VIRTUES WITH IMAGE ANIMATIONS */}
        {activeTab === 'virtues' && (
          <section className="py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2" stagger={0.08}>
                {VIRTUES.map((virtue) => (
                  <StaggerItem key={virtue.num} className="h-full">
                    <div
                      onClick={() => setSelectedVirtue(virtue)}
                      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/50 bg-card/85 transition-all duration-500 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1 cursor-pointer backdrop-blur-md"
                    >
                      {/* Top Visual Image Header with Parallax Zoom */}
                      <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-black">
                        <Image
                          src={virtue.image}
                          alt={t(virtue.name)}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover object-center brightness-[0.6] transition-transform duration-[1.2s] ease-out group-hover:scale-110 group-hover:brightness-[0.8]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />

                        {/* Virtue Number Badge */}
                        <div className="absolute left-4 top-4 flex items-center gap-2">
                          <span className="flex size-9 items-center justify-center rounded-xl border border-primary/50 bg-background/85 font-mono text-sm font-bold text-primary shadow-md backdrop-blur">
                            {virtue.num}
                          </span>
                          <span className={`rounded-full border border-primary/40 bg-background/80 px-3 py-1 text-[11px] font-semibold text-primary backdrop-blur ${deva}`}>
                            {t(virtue.tag)}
                          </span>
                        </div>

                        {/* Sanskrit Shloka Chip in Image */}
                        <div className="absolute bottom-3 left-4 right-4">
                          <p className="font-deva text-xs sm:text-sm font-semibold text-amber-200 drop-shadow-md">
                            {virtue.shloka}
                          </p>
                        </div>
                      </div>

                      {/* Content Card Body */}
                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className={`text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                            {t(virtue.name)}
                          </h3>
                          <span className="font-deva text-lg font-bold text-primary/80">
                            {virtue.sanskritTerm}
                          </span>
                        </div>

                        <p className={`mt-2 text-sm font-semibold text-primary/95 leading-relaxed ${deva}`}>
                          ✦ {t(virtue.meaning)}
                        </p>

                        <p className={`mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground flex-1 ${deva}`}>
                          {t(virtue.explanation)}
                        </p>

                        {/* Interactive Click Prompt Footer */}
                        <div className="mt-6 pt-4 border-t border-border/40 flex items-center justify-between">
                          <span className={`text-xs font-semibold text-primary group-hover:underline inline-flex items-center gap-1.5 ${deva}`}>
                            <span>{lang === 'en' ? 'Explore Episode & Lesson' : 'प्रसंग एवं जीवन-शिक्षा देखें'}</span>
                            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                          <Sparkles className="size-4 text-primary/60 group-hover:text-primary group-hover:rotate-45 transition-all" />
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        )}

        {/* TAB 2: SOCIAL EQUALITY IN RAMAYANA */}
        {activeTab === 'equality' && (
          <section className="py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <Reveal>
                <div className="text-center max-w-3xl mx-auto mb-14">
                  <span className="text-xs uppercase tracking-brand text-primary font-deva font-bold">
                    सामाजिक समरसता का दिव्य आदर्श
                  </span>
                  <h2 className={`mt-2 text-3xl sm:text-4xl font-bold text-foreground ${titleFont}`}>
                    {lang === 'en'
                      ? 'The Universal Brotherhood of Shri Ram'
                      : 'श्री राम का सर्वसमावेशी सामाजिक एकात्मता दर्शन'}
                  </h2>
                  <p className={`mt-3 text-sm sm:text-base text-muted-foreground ${deva}`}>
                    {t(ui.valuesPage.socialEqualityBody)}
                  </p>
                </div>
              </Reveal>

              <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
                {SOCIAL_BONDS.map((bond) => (
                  <StaggerItem key={bond.id} className="h-full">
                    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/50 bg-card p-6 shadow-lg transition-all hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
                      <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-black mb-5">
                        <Image
                          src={bond.image}
                          alt={t(bond.name)}
                          fill
                          className="object-cover transition-transform duration-[1.2s] group-hover:scale-105 brightness-75 group-hover:brightness-90"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                        <span className={`absolute bottom-3 left-3 rounded-full border border-primary/50 bg-background/80 px-2.5 py-0.5 text-[10px] font-semibold text-primary backdrop-blur ${deva}`}>
                          {t(bond.character)}
                        </span>
                      </div>

                      <h3 className={`text-xl font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                        {t(bond.name)}
                      </h3>

                      <p className={`mt-1 text-xs font-semibold text-primary ${deva}`}>
                        ✦ {t(bond.title)}
                      </p>

                      <p className={`mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground flex-1 ${deva}`}>
                        {t(bond.lesson)}
                      </p>

                      <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-3">
                        <p className="font-deva text-xs font-semibold text-primary leading-relaxed">
                          {bond.quote}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        )}

        {/* TAB 3: DAILY DHARMIC REFLECTION GENERATOR */}
        {activeTab === 'reflection' && (
          <section className="py-16 lg:py-24">
            <div className="mx-auto max-w-4xl px-5 lg:px-8">
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl border border-primary/50 bg-card/90 p-8 sm:p-12 shadow-2xl backdrop-blur-xl text-center">
                  <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs text-primary mb-4">
                    <Lightbulb className="size-3.5" />
                    <span className={deva}>{lang === 'en' ? 'Daily Life Reflection' : 'आज का धर्म-सूत्र'}</span>
                  </div>

                  <h2 className={`text-3xl sm:text-4xl font-extrabold text-foreground ${titleFont}`}>
                    {t(currentReflectionVirtue.name)}
                  </h2>

                  <p className="font-deva text-lg sm:text-xl font-bold text-primary mt-3">
                    {currentReflectionVirtue.shloka}
                  </p>

                  <div className="mx-auto my-6 h-px w-24 bg-primary/40" />

                  <div className="relative mx-auto my-6 h-56 w-full max-w-md overflow-hidden rounded-2xl border border-primary/30 shadow-lg">
                    <Image
                      src={currentReflectionVirtue.image}
                      alt={t(currentReflectionVirtue.name)}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  </div>

                  <div className="space-y-4 text-left max-w-2xl mx-auto rounded-2xl border border-border/60 bg-background/60 p-6">
                    <div>
                      <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                        {lang === 'en' ? 'Core Meaning' : 'मूल अर्थ'}
                      </p>
                      <p className={`text-sm text-foreground/90 mt-1 ${deva}`}>
                        {t(currentReflectionVirtue.meaning)}
                      </p>
                    </div>

                    <div>
                      <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                        {lang === 'en' ? 'Ramayana Episode' : 'रामायण प्रसंग'}
                      </p>
                      <p className={`text-sm text-muted-foreground mt-1 ${deva}`}>
                        {t(currentReflectionVirtue.episode)}
                      </p>
                    </div>

                    <div>
                      <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                        {lang === 'en' ? 'Practical Daily Life Lesson' : 'दैनिक जीवन में अभ्यास'}
                      </p>
                      <p className={`text-sm text-foreground font-medium mt-1 ${deva}`}>
                        ✦ {t(currentReflectionVirtue.modernLesson)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={getRandomVirtue}
                    className={`mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-xs sm:text-sm font-bold text-primary-foreground shadow-[0_0_20px_rgba(234,179,8,0.4)] transition-transform hover:scale-105 ${deva}`}
                  >
                    <RefreshCw className="size-4 animate-spin [animation-duration:10s]" />
                    <span>{lang === 'en' ? 'Contemplate Another Virtue' : 'अन्य धर्म-लक्षण पर विचार करें'}</span>
                  </button>
                </div>
              </Reveal>
            </div>
          </section>
        )}

        {/* SPOTLIGHT MODAL POPUP FOR INDIVIDUAL VIRTUE */}
        <AnimatePresence>
          {selectedVirtue && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedVirtue(null)}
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
                  onClick={() => setSelectedVirtue(null)}
                  className="absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <X className="size-5" />
                </button>

                <div className="relative h-48 w-full overflow-hidden rounded-2xl mb-6">
                  <Image
                    src={selectedVirtue.image}
                    alt={t(selectedVirtue.name)}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="font-mono text-xs font-bold text-primary bg-background/80 px-2.5 py-1 rounded-md">
                      Virtue #{selectedVirtue.num}
                    </span>
                  </div>
                </div>

                <h3 className={`text-2xl sm:text-3xl font-bold text-foreground ${titleFont}`}>
                  {t(selectedVirtue.name)}
                </h3>

                <p className="font-deva text-base font-bold text-primary mt-2">
                  {selectedVirtue.shloka}
                </p>

                <div className="space-y-4 mt-6">
                  <div className="rounded-xl border border-border/60 bg-background/60 p-4">
                    <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                      {lang === 'en' ? 'Essence & Meaning' : 'मूल स्वरूप व अर्थ'}
                    </p>
                    <p className={`text-sm text-foreground/90 mt-1 ${deva}`}>
                      {t(selectedVirtue.meaning)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-border/60 bg-background/60 p-4">
                    <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                      {lang === 'en' ? 'Ramayana Historic Episode' : 'रामायण कालीन पावन प्रसंग'}
                    </p>
                    <p className={`text-sm text-muted-foreground mt-1 ${deva}`}>
                      {t(selectedVirtue.episode)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-primary/30 bg-primary/10 p-4">
                    <p className={`text-xs font-semibold uppercase tracking-wider text-primary ${deva}`}>
                      {lang === 'en' ? 'Application in Modern Life' : 'आधुनिक जीवन में सदुपयोग'}
                    </p>
                    <p className={`text-sm text-foreground font-medium mt-1 ${deva}`}>
                      ✦ {t(selectedVirtue.modernLesson)}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Shloka Generator Studio Modal */}
        <ShlokaGeneratorModal
          isOpen={isGeneratorOpen}
          onClose={() => setIsGeneratorOpen(false)}
          initialShloka={{
            shloka: 'धृतिः क्षमा दमोऽस्तेयं शौचमिन्द्रियनिग्रहः।\nधीर्विद्या सत्यमक्रोधो दशकं धर्मलक्षणम्॥',
            translation:
              'Fortitude, forgiveness, self-restraint, non-covetousness, purity, sense-control, discernment, wisdom, truth, and freedom from anger — these are the ten characteristics of Dharma.',
            source: 'मनुस्मृति / वाल्मीकि रामायण आलोक',
            tag: 'दशधर्मलक्षणानि',
          }}
        />
      </main>
      <SiteFooter />
    </>
  )
}
