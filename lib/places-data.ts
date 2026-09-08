import type { LangText } from '@/components/language-provider'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

export interface KeyShrine {
  name: LangText
  description: LangText
  timings?: string
}

export interface PlaceTravelInfo {
  nearestAirport: LangText
  nearestRailway: LangText
  byRoad: LangText
  bestTimeToVisit: LangText
}

export interface SacredPlaceDetail {
  id: string
  slug: string
  name: LangText
  epithet: LangText
  region: 'north' | 'south' | 'lanka'
  phaseSlug: 'northern' | 'southern' | 'lanka'
  phaseNumber: string
  image: string
  gallery: string[]
  coordinates: string
  sceneId?: string
  summary: LangText
  historyAndScriptures: LangText[]
  shloka: {
    text: LangText
    transliteration?: string
    translation: LangText
    source: LangText
  }
  keyShrines: KeyShrine[]
  ritualsAndPractices: LangText[]
  travelInfo: PlaceTravelInfo
  significance: LangText
  ramayanaEvent: LangText
}

export const SACRED_PLACES: SacredPlaceDetail[] = [
  {
    id: 'ayodhya',
    slug: 'ayodhya',
    name: T('अयोध्या धाम', 'Ayodhya Dham', 'अयोध्याधाम'),
    epithet: T('श्री राम की पावन जन्मभूमि', 'The Sacred Birthplace of Shri Ram', 'श्रीरामस्य पावनजन्मभूमिः'),
    region: 'north',
    phaseSlug: 'northern',
    phaseNumber: '01',
    image: '/images/ayodhya.png',
    gallery: ['/images/ayodhya.png', '/images/story/ayodhya-palace.jpg', '/images/story-kewat.png'],
    coordinates: '26.7922° N, 82.1998° E',
    sceneId: 'scene-01',
    summary: T(
      'सरयू नदी के पावन तट पर स्थित इक्ष्वाकु वंश की प्राचीन राजधानी, जहाँ श्री राम का प्राकट्य, बाल्यकाल, कनक भवन में निवास और 14-वर्षीय वनवास का आरम्भ हुआ।',
      'The timeless capital of the Solar Ikshvaku Dynasty along the holy Sarayu river, where Shri Ram was born, spent his childhood, and from where his 14-year forest odyssey commenced.',
      'सरयूतटे इक्ष्वाकुवंशस्य राजधानी, यत्र श्रीरामस्य जन्म, बाल्यलीला, कनकभवनिवासः तथा च वनवासप्रारम्भः अभवत्।',
    ),
    historyAndScriptures: [
      T(
        'अयोध्या (अर्थात् जिसे युद्ध द्वारा जीता न जा सके) प्राचीन कोसल देश की राजधानी रही है। वाल्मीकि रामायण के बालकाण्ड में महर्षि वाल्मीकि ने इसे मनु द्वारा निर्मित, बारह योजन लम्बी और तीन योजन चौड़ी वैभवशाली नगरी बताया है।',
        'Ayodhya (literally "that which cannot be conquered in war") was the majestic capital of Kosala kingdom. In Valmiki Ramayana, Balakanda, it is described as founded by Manu, twelve yojanas long and three yojanas wide, resplendent with palatial mansions and gardens.',
        'अयोध्या मनुना निर्मिता द्वादशयोजनायामा त्रियोजनविस्तीर्णा च राजधानी आसीत्।',
      ),
      T(
        'महाराज दशरथ के सत्य-वचन की रक्षा हेतु श्री राम ने माता सीता और लक्ष्मण के साथ राजसी वस्त्र त्यागकर वल्कल वस्त्र धारण किए और तमसा व सरयू के तट से वन-पथ की ओर प्रस्थान किया।',
        'To uphold the sacred truth of King Dasharath, Shri Ram discarded royal garments for hermit bark robes, stepping into fourteen years of wilderness beside Mata Sita and Lakshman.',
        'पितुः सत्यपालनार्थं श्रीरामः वल्कलवस्त्रं धृत्वा सीतया लक्ष्मणेन च सह वनगमनं कृतवान्।',
      ),
    ],
    shloka: {
      text: T(
        '“अयोध्या नाम नगरी तत्रासील्लोकविश्रुता। मनुना मानवेन्द्रेण या पुरी निर्मिता स्वयम्॥”',
        '“Ayodhya nama nagari tatrasillokavishruta | Manuna manavendreana ya puri nirmita svayam ||”',
        '“अयोध्या नाम नगरी तत्रासील्लोकविश्रुता। मनुना मानवेन्द्रेण या पुरी निर्मिता स्वयम्॥”',
      ),
      translation: T(
        'वहाँ संसार-प्रसिद्ध अयोध्या नाम की एक महान नगरी थी, जिसका निर्माण मानवों के आदि-सम्राट स्वायम्भुव मनु ने स्वयं किया था।',
        'There existed the world-renowned city called Ayodhya, built by Manu, the foremost ruler among mortals.',
        'तत्र लोकेषु विश्रुता अयोध्या नाम नगरी आसीत् या मनुना स्वयमेव निर्मिता।',
      ),
      source: T('वाल्मीकि रामायण, बालकाण्ड ५.६', 'Valmiki Ramayana, Balakanda 5.6', 'वाल्मीकिरामायणम्, बालकाण्डम्'),
    },
    keyShrines: [
      {
        name: T('श्री राम जन्मभूमि मन्दिर', 'Shri Ram Janmabhoomi Temple', 'श्रीरामजन्मभूमौ मन्दिरम्'),
        description: T('भगवान् श्री राम का दिव्य नवनिर्मित भव्य मन्दिर जहाँ रामलला विराजमान हैं।', 'The grand sanctum dedicated to the birthplace of Bhagwan Shri Ram.', 'रामललाविराजितं भव्यमन्दिरम्।'),
        timings: '6:30 AM – 9:30 PM',
      },
      {
        name: T('हनुमान गढ़ी', 'Hanuman Garhi', 'हनुमद्गढ़ी'),
        description: T('नगर के संरक्षक के रूप में प्रतिष्ठित पवनपुत्र हनुमान जी का प्राचीन टीला दुर्ग मन्दिर।', 'The 10th-century fortress temple of Lord Hanuman who guards the realm of Ayodhya.', 'अयोध्‍यायाः संरक्षकः हनुमान्।'),
        timings: '5:00 AM – 10:00 PM',
      },
      {
        name: T('कनक भवन', 'Kanak Bhavan (Sone Ka Mandir)', 'कनकभवनम्'),
        description: T('माता कैकेयी द्वारा सीता जी को मुँह-दिखाई में उपहार स्वरूप दिया गया स्वर्ण प्रासाद।', 'The gilded palace gifted by Queen Kaikeyi to Mata Sita upon her arrival in Ayodhya.', 'सीतायै प्रदत्तं कनकप्रासादम्।'),
        timings: '8:00 AM – 11:30 AM, 4:30 PM – 9:00 PM',
      },
      {
        name: T('सरयू घाट एवं राम की पैड़ी', 'Sarayu Ghats & Ram Ki Paidi', 'सरयूतीर्थं रामकीपैड़ी च'),
        description: T('पवित्र सरयू नदी की संध्या महा-आरती एवं पावन स्नान के प्रमुख तट।', 'The sacred riverfront for the evening Sarayu Maha Aarti and spiritual dip.', 'सरयूमहाआरतीस्थानम्।'),
      },
    ],
    ritualsAndPractices: [
      T('सरयू संध्या महा-आरती एवं दीप-दान', 'Sarayu Evening Maha Aarti & Floating Diyas', 'सरयूमहाआरती'),
      T('हनुमान गढ़ी दर्शन उपरांत राम जन्मभूमि पूजन', 'Seeking blessings at Hanuman Garhi before Janmabhoomi Darshan', 'हनुमद्दर्शनम्'),
      T('चौदह कोसी एवं पंचकोसी परिक्रमा', 'The 14-Kosi & Panchkosi Sacred Circumambulation', 'अयोध्यापरिक्रमा'),
    ],
    travelInfo: {
      nearestAirport: T('महर्षि वाल्मीकि अन्तर्राष्ट्रीय हवाई अड्डा, अयोध्या (AYJ)', 'Maharishi Valmiki International Airport, Ayodhya (AYJ)', 'अयोध्याविमानपत्तने'),
      nearestRailway: T('अयोध्या धाम जंक्शन (AY) एवं अयोध्या कैंट (AYC)', 'Ayodhya Dham Junction (AY) & Ayodhya Cantt (AYC)', 'अयोध्यास्थानकम्'),
      byRoad: T('लखनऊ से 135 किमी, गोरखपुर से 140 किमी, प्रयागराज से 165 किमी (NH 27/330)', '135 km from Lucknow, 140 km from Gorakhpur, 165 km from Prayagraj via NH 27', 'राजमार्गमार्गेण'),
      bestTimeToVisit: T('अक्टूबर से मार्च (दीपोत्सव, राम नवमी एवं शीत ऋतु)', 'October to March (Deepotsav, Ram Navami, Winter)', 'शीतऋतौ'),
    },
    significance: T('सरयू आरती, कनक भवन, हनुमान गढ़ी, राम जन्मभूमि', 'Sarayu Ghats, Kanak Bhavan, Hanuman Garhi, Ram Janmabhoomi', 'सरयूतटः, कनकभवनम्, हनुमद्गढ़ी'),
    ramayanaEvent: T('श्री राम का प्राकट्य, बाल्यलीला एवं 14-वर्षीय वनवास प्रस्थान।', 'Appearance of Lord Ram and departure for the 14-year forest exile.', 'श्रीरामस्य जन्म वनवासप्रस्थानं च।'),
  },
  {
    id: 'shringverpur',
    slug: 'shringverpur',
    name: T('शृंगवेरपुर (रामचौरा)', 'Shringverpur (Ramchaura)', 'शृङ्गवेरपुरम्'),
    epithet: T('निषादराज गुह व केवट की अनन्य भक्ति भूमि', 'Land of Nishadraj Guha & Kewat Devotion', 'निषादराजस्य केवटस्य च भूमिः'),
    region: 'north',
    phaseSlug: 'northern',
    phaseNumber: '01',
    image: '/images/boat-river.png',
    gallery: ['/images/boat-river.png', '/images/story-kewat.png', '/images/ayodhya.png'],
    coordinates: '25.5861° N, 81.6425° E',
    sceneId: 'scene-02',
    summary: T(
      'पवित्र गंगा का वह पावन तट जहाँ श्री राम ने भीलराज निषादराज गुह को भ्रातावत गले लगाया और केवट ने प्रभु के चरण धोकर भवसागर तारने वाले को गंगा पार कराया।',
      'The holy Ganga banks where Shri Ram embraced tribal chieftain Nishadraj Guha as a brother and the humble boatman Kewat washed the Lord’s feet to ferry him across.',
      'यत्र श्रीरामेण निषादराजः आलिङ्गितः केवटेन च पादौ प्रक्षाल्य गङ्गा पारं नीता।',
    ),
    historyAndScriptures: [
      T(
        'शृंगवेरपुर प्राचीन काल में निषादराज गुह की राजधानी थी। यहाँ श्री राम, माता सीता और लक्ष्मण ने प्रथम बार वनवास की रात्रि में एक विशाल वटवृक्ष के नीचे विश्राम किया था।',
        'Shringverpur was the ancient sovereign seat of Nishadraj Guha. Here, under a sprawling banyan tree on the northern bank of Ganga, the royal exiles spent their second night of exile.',
        'शृङ्गवेरपुरे वटवृक्षतले श्रीरामेण प्रथमा रात्रिः यापिता।',
      ),
      T(
        'यहीं पर श्री राम ने सुमन्त्र को रथ सहित अयोध्या लौटाया और वट-क्षीर (बरगद के दूध) से अपनी तथा लक्ष्मण की जटाएं बनाकर पूर्ण संन्यासी-तपस्वी रूप धारण किया।',
        'Here Shri Ram bade farewell to Sumantra, sending the chariot back to Ayodhya, and bound his locks with banyan milk to assume the ascetic tapsavi guise.',
        'वटक्षीरेण जटाबन्धनं कृत्वा मुनिवेषं पूर्णतया धृतवान्।',
      ),
    ],
    shloka: {
      text: T(
        '“मांगि नाव न केवटु आना। कहइ तुम्हार मरमु मैं जाना॥\nचरन कमल रज कहुं सबु कहई। मानुषी करनी मूरि कछु अहई॥”',
        '“Mangi naava na kewatu aana | Kahai tumhaar marmu main jaana ||”',
        '“माङ्गि नाव न केवटु आना। कहइ तुम्हार मरमु मैं जाना॥”',
      ),
      translation: T(
        'जब श्री राम ने नाव मांगी तो केवट ने कहा— हे नाथ! मैं आपका मर्म जानता हूँ। आपके चरण-कमलों की रज में वह चमत्कार है जिसने पाषाण बनी अहिल्या को स्त्री बना दिया!',
        'When Shri Ram called for a ferry, Kewat said: "O Lord, I know your mystic power. The dust of your lotus feet turned stone into Ahilya; let me wash your feet first!"',
        'केवटेन श्रीरामस्य पादप्रक्षालनं कृत्वा गङ्गापारं नीतम्।',
      ),
      source: T('रामचरितमानस, अयोध्याकाण्ड १००', 'Ramcharitmanas, Ayodhya Kanda 100', 'रामचरितमानस'),
    },
    keyShrines: [
      {
        name: T('रामचौरा घाट', 'Ramchaura Ghat', 'रामचौराघटः'),
        description: T('वह पावन प्रस्तर घाट जहाँ श्री राम के चरण पखारे गए थे और जहाँ उनके चरण-चिह्न आज भी पूज्य हैं।', 'The stone platform where Shri Ram rested and where Kewat washed his feet.', 'पादप्रक्षालनस्थानम्।'),
      },
      {
        name: T('निषादराज गुह दुर्ग एवं मन्दिर', 'Nishadraj Guha Fort & Temple', 'निषादराजदुर्गम्'),
        description: T('निषादराज गुह का प्राचीन पुरातात्विक टीला एवं स्मारक मन्दिर।', 'Archaeological site and memorial shrine honoring the bond of brotherhood between Ram and Guha.', 'निषादराजस्मारकम्।'),
      },
      {
        name: T('ऋषि शृंगी आश्रम', 'Sage Shringi Hermitage', 'शृङ्ग्याश्रमः'),
        description: T('महर्षि शृंगी का आश्रम जिन्होंने महाराज दशरथ का पुत्रकामेष्टि यज्ञ सम्पन्न कराया था।', 'Hermitage of Sage Shringi who conducted the Putrakameshti Yajna for Dasharath.', 'शृङ्गिमुनेः आश्रमः।'),
      },
    ],
    ritualsAndPractices: [
      T('रामचौरा घाट पर चरणामृत व गंगा-पूजन', 'Holy Ganga dip and offering Arghya at Ramchaura Ghat', 'गङ्गापूजनम्'),
      T('निषादराज समरसता दर्शन', 'Veneration of social harmony and fraternity', 'समरसतादर्शनम्'),
    ],
    travelInfo: {
      nearestAirport: T('प्रयागराज हवाई अड्डा (IXD) — 38 किमी', 'Prayagraj Airport (IXD) — 38 km', 'प्रयागराजविमानपत्तने'),
      nearestRailway: T('फाफामऊ जंक्शन (28 किमी) / प्रयागराज जंक्शन (45 किमी)', 'Phaphamau Junction (28 km) / Prayagraj Junction (45 km)', 'प्रयागराजस्थानकम्'),
      byRoad: T('प्रयागराज-लखनऊ राजमार्ग (NH 30) पर प्रयागराज से 45 किमी उत्तर-पश्चिम', '45 km north-west of Prayagraj on the Prayagraj-Lucknow Highway (NH 30)', 'राजमार्गमार्गेण'),
      bestTimeToVisit: T('अक्टूबर से मार्च', 'October to March', 'शीतऋतौ'),
    },
    significance: T('रामचौरा घाट, गंगा तट, निषादराज दुर्ग', 'Ramchaura Ghat, Ganga Banks, Nishadraj Fort', 'रामचौराघटः, गङ्गातटः'),
    ramayanaEvent: T('केवट संवाद, चरणामृत पान एवं वट-क्षीर से जटा-बंधन।', 'Kewat washing feet and assuming the ascetic Jata locks with banyan milk.', 'केवटभक्तिः जटाबन्धनं च।'),
  },
  {
    id: 'prayagraj',
    slug: 'prayagraj',
    name: T('प्रयागराज (त्रिवेणी संगम)', 'Prayagraj (Triveni Sangam)', 'प्रयागराजः (त्रिवेणीसङ्गमः)'),
    epithet: T('तीर्थराज संगम एवं भारद्वाज गुरुकुल', 'King of Pilgrimages & Sage Bharadwaj Hermitage', 'तीर्थराजः भारद्वाजाश्रमः च'),
    region: 'north',
    phaseSlug: 'northern',
    phaseNumber: '01',
    image: '/images/chitrakoot.png',
    gallery: ['/images/chitrakoot.png', '/images/boat-river.png', '/images/ayodhya.png'],
    coordinates: '25.4358° N, 81.8463° E',
    sceneId: 'scene-03',
    summary: T(
      'गंगा, यमुना और अदृश्य सरस्वती का पावन संगम जहाँ महर्षि भारद्वाज के विशाल आश्रम में श्री राम को चित्रकूट में पर्णकुटी बनाकर निवास करने का मार्गदर्शन प्राप्त हुआ।',
      'The sacred confluence of Ganga, Yamuna, and Saraswati where Sage Bharadwaj welcomed the exiles and guided them toward Chitrakoot.',
      'गंगा-यमुना-सरस्वतीनां सङ्गमः यत्र भारद्वाजमुनिः श्रीरामं चित्रकूटमार्गम् उपदिष्टवान्।',
    ),
    historyAndScriptures: [
      T(
        'प्रयागराज को समस्त तीर्थों का अधिपति ‘तीर्थराज’ कहा जाता है। गंगा पार कर जब श्री राम, सीता और लक्ष्मण त्रिवेणी पहुंचे, तो उन्होंने महर्षि भारद्वाज के आश्रम में जाकर मुनिवर के चरणों में प्रणाम किया।',
        'Prayagraj is venerated in Puranas as "Tirtharaj" (King of Tirthas). Upon crossing the Ganga, the exiles visited the vast university hermitage of Sage Bharadwaj.',
        'प्रयागराजे त्रिवेणीसङ्गमे स्नात्वा भारद्वाजमुनेः सान्निध्यं प्राप्तवन्तः।',
      ),
      T(
        'भारद्वाज जी के शिष्यों ने यमुना पार करने के लिए काष्ठ का बेड़ा बनाया। यमुना के दक्षिणी तट पर माता सीता ने अमर वटवृक्ष (अक्षयवट) की परिक्रमा की।',
        'Bharadwaj’s disciples helped Lakshman fashion a sturdy raft to cross the azure Yamuna. On the southern bank, Mata Sita circumambulated the immortal Akshayavat tree.',
        'यमुनोत्तरे अक्षयवटस्य प्रदक्षिणां कृत्वा सीता सर्वकल्याणं प्रार्थितवती।',
      ),
    ],
    shloka: {
      text: T(
        '“प्रयागं सर्वतीर्थानां राजा चेति निगद्यते। यत्र गङ्गा च यमुना तत्र सन्निहिता सदा॥”',
        '“Prayagam sarvatirthanam raja cheti nigadyate | Yatra Ganga cha Yamuna tatra sannihita sada ||”',
        '“प्रयागं सर्वतीर्थानां राजा चेति निगद्यते।”',
      ),
      translation: T(
        'प्रयागराज को समस्त तीर्थों का राजा कहा जाता है, जहाँ पतित-पावनि गंगा और सूर्य-पुत्री यमुना का नित्य वास है।',
        'Prayagraj is declared the King of all holy places, where the holy Ganga and Yamuna merge in eternal embrace.',
        'प्रयागराजः सर्वतीर्थानां राजा अस्ति।',
      ),
      source: T('पद्म पुराण / वाल्मीकि रामायण', 'Padma Purana / Valmiki Ramayana', 'पद्मपुराणम्'),
    },
    keyShrines: [
      {
        name: T('त्रिवेणी संगम', 'Triveni Sangam', 'त्रिवेणीसङ्गमः'),
        description: T('गंगा, यमुना और सरस्वती के मिलन का परम पावन स्नान घाट।', 'The world-famous confluence where pilgrims take the sacred purifying dip.', 'पावनसङ्गमस्नानम्।'),
      },
      {
        name: T('महर्षि भारद्वाज आश्रम', 'Maharshi Bharadwaj Ashram', 'भारद्वाजाश्रमः'),
        description: T('आनंद भवन के निकट स्थित वह प्राचीन स्थल जहाँ 10,000 शिष्यों का गुरुकुल था।', 'Ancient university ashram where Shri Ram received guidance for his Vanvas.', 'भारद्वाजमुनेः आश्रमः।'),
      },
      {
        name: T('अक्षयवट एवं पातालपुरी मन्दिर', 'Akshayavat & Patalpuri Temple', 'अक्षयवटः पातालपुरी च'),
        description: T('प्रयागराज किले के भीतर स्थित अमर वटवृक्ष जिसकी सीता जी ने पूजा की थी।', 'The immortal indestructible banyan tree revered since Vedic times.', 'अमरवटवृक्षः।'),
      },
      {
        name: T('बड़े हनुमान जी (लेटे हुए हनुमान मन्दिर)', 'Shri Bade Hanuman Ji (Reclining Hanuman)', 'लेटे हुए हनुमान मन्दिर'),
        description: T('संगम तट पर स्थित भगवान् हनुमान जी की अद्वितीय लेटी हुई विग्रह प्रतिमा।', 'Unique reclining idol of Lord Hanuman on the banks of Sangam.', 'हनुमन्मन्दिरम्।'),
      },
    ],
    ritualsAndPractices: [
      T('त्रिवेणी संगम पर पवित्र स्नान एवं संकल्प', 'Holy Confluence Snan and Sankalpa', 'सङ्गमस्नानम्'),
      T('अक्षयवट पूजन एवं परिक्रमा', 'Akshayavat Veneration & Circumambulation', 'अक्षयवटपूजनम्'),
    ],
    travelInfo: {
      nearestAirport: T('प्रयागराज हवाई अड्डा (IXD) — 15 किमी', 'Prayagraj Airport (IXD) — 15 km', 'प्रयागराजविमानपत्तने'),
      nearestRailway: T('प्रयागराज जंक्शन (PRYJ) / प्रयाग जंक्शन (PRG)', 'Prayagraj Junction (PRYJ) / Prayag Junction (PRG)', 'प्रयागराजस्थानकम्'),
      byRoad: T('वाराणसी से 120 किमी, लखनऊ से 200 किमी, कानपुर से 200 किमी (NH 19)', '120 km from Varanasi, 200 km from Lucknow via NH 19', 'राजमार्गमार्गेण'),
      bestTimeToVisit: T('नवंबर से मार्च (माघ मेला एवं कुम्भ पर्व)', 'November to March (Magh Mela & Kumbh)', 'शीतऋतौ'),
    },
    significance: T('त्रिवेणी संगम, भारद्वाज आश्रम, अक्षयवट', 'Triveni Sangam, Bharadwaj Ashram, Akshayavat', 'त्रिवेणीसङ्गमः, अक्षयवटः'),
    ramayanaEvent: T('महर्षि भारद्वाज सान्निध्य, यमुना पार बेड़ा निर्माण एवं अक्षयवट पूजन।', 'Sage Bharadwaj counsel and crossing the Yamuna on a timber raft.', 'भारद्वाजाश्रमः अक्षयवटदर्शनं च।'),
  },
  {
    id: 'chitrakoot',
    slug: 'chitrakoot',
    name: T('चित्रकूट धाम', 'Chitrakoot Dham', 'चित्रकूटधाम'),
    epithet: T('मंदाकिनी तट, पर्णकुटी एवं भरत-मिलाप की तपोभूमि', 'Kamadgiri, Mandakini & The Bharat Reunion', 'मन्दाकिनीतटः पर्णकुटी भरतमिलापः च'),
    region: 'north',
    phaseSlug: 'northern',
    phaseNumber: '01',
    image: '/images/chitrakoot.png',
    gallery: ['/images/chitrakoot.png', '/images/misty-forest.png', '/images/boat-river.png'],
    coordinates: '25.1777° N, 80.8653° E',
    sceneId: 'scene-04',
    summary: T(
      'मंदाकिनी नदी और कामदगिरि पर्वत की गोद में स्थित वह दिव्य तपोभूमि जहाँ लक्ष्मण जी ने पर्णकुटी बनाई, श्री राम ने साढ़े ग्यारह वर्ष बिताए और भरत जी को अपनी चरण-पादुकाएं सौंपीं।',
      'The sacred forest retreat where Lakshman built the thatched leaf cottage, the holy couple spent 11.5 years, and Bharat received Ram’s sacred wooden sandals.',
      'मन्दाकिनीतटे लक्ष्मणेन निर्मिता पर्णकुटी, भरतमिलापः पादुकासमर्पणं च यत्र अभवत्।',
    ),
    historyAndScriptures: [
      T(
        'चित्रकूट (अर्थात् नाना रंगों वाला सुरम्य पर्वत) उत्तर प्रदेश और मध्य प्रदेश की सीमा पर स्थित है। महर्षि वाल्मीकि ने श्री राम को बताया था कि यह पर्वत तपस्वियों का निवास है जहाँ मन को असीम शान्ति मिलती है।',
        'Chitrakoot straddles the Vindhya ranges. Valmiki advised Ram to reside here due to its pristine orchards, gentle streams, and holy hermitages.',
        'चित्रकूटपर्वते मुनिभिः सह श्रीरामः शान्त्या न्यवसत्।',
      ),
      T(
        'यहाँ भरत जी अयोध्या की सेना और प्रजा सहित पहुंचे। भावविभोर मिलन के उपरांत श्री राम ने भरत को अपनी चरण-पादुकाएं दीं, जिन्हें नंदीग्राम के सिंहासन पर रखकर भरत ने 14 वर्ष राज्य चलाया।',
        'Here the emotional Bharat-Milap occurred. Shri Ram bestowed his holy wooden sandals upon Bharat, who ruled the kingdom as an ascetic trustee from Nandigram.',
        'भरताय पादुके समर्प्य श्रीरामः धर्मपालनं दृढीकृतवान्।',
      ),
    ],
    shloka: {
      text: T(
        '“चित्रकूट के घाट पर, भई संतन की भीर।\nतुलसीदास चंदन घिसें, तिलक देत रघुबीर॥”',
        '“Chitrakoot ke ghat par, bhai santan ki bheer | Tulsidas chandan ghisey, tilak det Raghubeer ||”',
        '“कामदगिरि सम तीर्थ न आना। जहां राम सीता सुखु माना॥”',
      ),
      translation: T(
        'चित्रकूट के रामघाट पर संतों की भीड़ में संत तुलसीदास चंदन घिसते हैं और स्वयं भगवान् श्री राम तिलक लगवाते हैं।',
        'On the sacred Ramghat of Chitrakoot, saints gather in bliss as Sant Tulsidas prepares sandalwood paste and Shri Ram blesses his brow.',
        'चित्रकूटे श्रीरामस्य साक्षाद्दर्शनम् अभवत्।',
      ),
      source: T('संत तुलसीदास / रामचरितमानस', 'Sant Tulsidas / Ramcharitmanas', 'सन्ततुलसीदासः'),
    },
    keyShrines: [
      {
        name: T('कामदगिरि पर्वत परिक्रमा', 'Kamadgiri Parikrama', 'कामदगिरिपरिक्रमा'),
        description: T('५ किलोमीटर की पावन परिक्रमा जो समस्त मनोकामनाओं को पूर्ण करने वाली मानी जाती है।', 'The 5-km sacred circumambulation of the wish-fulfilling Kamadgiri hill.', 'कामदगिरिप्रदक्षिणा।'),
      },
      {
        name: T('रामघाट (मंदाकिनी तट)', 'Ramghat on Mandakini', 'रामघाटः'),
        description: T('जहाँ श्री राम, सीता और लक्ष्मण स्नान करते थे और तुलसीदास जी को प्रभु के दर्शन हुए।', 'The central ghat along Mandakini river where evening aarti is celebrated.', 'मन्दाकिनीरामघाटः।'),
      },
      {
        name: T('जानकी कुण्ड एवं स्फटिक शिला', 'Janaki Kund & Sphatik Shila', 'जानकीकुण्डम् स्फटिकशिला च'),
        description: T('माता सीता का स्नान कुण्ड एवं वह शिला जहाँ जयंत (इन्द्र-पुत्र) ने कौवे का रूप धरकर चोंच मारी थी।', 'The crystal stone showing footprints of Ram and Sita, and the sacred pool.', 'चरणचिह्नशिला।'),
      },
      {
        name: T('सती अनसूया एवं अत्रि आश्रम', 'Sati Anasuya & Atri Hermitage', 'अनसूयाश्रमः'),
        description: T('घने वन में स्थित आश्रम जहाँ माता अनसूया ने सीता जी को दिव्य वस्त्र व पातिव्रत्य धर्म का उपदेश दिया।', 'Hermitage in dense woods where Mata Anasuya gifted unfading celestial garments to Sita.', 'अत्र्याश्रमः।'),
      },
      {
        name: T('गुप्त गोदावरी', 'Gupt Godavari Caves', 'गुप्तगोदावरी'),
        description: T('पहाड़ के भीतर दो प्राकृतिक गुफाएं जहाँ पावन जलधारा निरंतर प्रवाहित होती है।', 'Two mystical limestone caverns with a perennial holy stream flowing through.', 'प्राकृतिकगुहातीर्थम्।'),
      },
    ],
    ritualsAndPractices: [
      T('कामदगिरि की नंगे पैर ५ किमी परिक्रमा', 'Barefoot 5-km Parikrama of Kamadgiri', 'कामदगिरिपरिक्रमा'),
      T('रामघाट पर मंदाकिनी दीप-दान व आरती', 'Evening Mandakini Deep Daan and Aarti at Ramghat', 'मन्दाकिनीआरती'),
      T('स्फटिक शिला पर चरण-वंदन', 'Veneration of holy footprints at Sphatik Shila', 'चरणवन्दनम्'),
    ],
    travelInfo: {
      nearestAirport: T('खजुराहो हवाई अड्डा (HJR) — 175 किमी / प्रयागराज (130 किमी)', 'Khajuraho (HJR) — 175 km / Prayagraj (130 km)', 'प्रयागराजविमानपत्तने'),
      nearestRailway: T('चित्रकूटधाम कर्वी रेलवे स्टेशन (CKTD) — 10 किमी', 'Chitrakootdham Karwi (CKTD) — 10 km', 'चित्रकूटस्थानकम्'),
      byRoad: T('प्रयागराज से 130 किमी, बांदा से 70 किमी, सतना से 75 किमी (NH 35)', '130 km from Prayagraj, 75 km from Satna via NH 35', 'राजमार्गमार्गेण'),
      bestTimeToVisit: T('जुलाई से मार्च (मानसून एवं शीत ऋतु में अत्यंत मनोरम)', 'July to March (Lush monsoon and pleasant winter)', 'वर्षर्तौ शीतऋतौ च'),
    },
    significance: T('रामघाट, कामदगिरि, जानकी कुण्ड, स्फटिक शिला, अनसूया आश्रम', 'Ramghat, Kamadgiri, Janaki Kund, Sphatik Shila, Anasuya Ashram', 'रामघाटः, कामदगिरिः, जानकीकुण्डम्'),
    ramayanaEvent: T('लक्ष्मण द्वारा पर्णकुटी निर्माण, भरत-मिलाप एवं पादुका समर्पण।', 'Parnakuti construction, Bharat reunion, and sacred Paduka handover.', 'पर्णकुटीनिर्माणं भरताय पादुकासमर्पणं च।'),
  },
  {
    id: 'kishkindha',
    slug: 'kishkindha',
    name: T('किष्किन्धा (हम्पी)', 'Kishkindha (Hampi)', 'किष्किन्धा (हम्पी)'),
    epithet: T('वानर साम्राज्य, पंपा सरोवर व हनुमान जी की जन्मस्थली', 'The Vanara Empire, Pampa Lake & Birthplace of Hanuman', 'वानरसाम्राज्यं हनुमन्जन्मभूमिः च'),
    region: 'north',
    phaseSlug: 'northern',
    phaseNumber: '01',
    image: '/images/kishkindha.png',
    gallery: ['/images/kishkindha.png', '/images/misty-forest.png', '/images/stone-carving.png'],
    coordinates: '15.3350° N, 76.4600° E',
    sceneId: 'scene-07',
    summary: T(
      'तुंगभद्रा नदी के तट पर स्थित शिलाखंडों का साम्राज्य जहाँ मतंग आश्रम में शबरी ने प्रभु को मीठे बेर खिलाए, हनुमान जी से प्रथम भेंट हुई और सुग्रीव से अग्नि-साक्षी मैत्री स्थापित हुई।',
      'The boulder-strewn kingdom along Tungabhadra where Shabari offered berries, Lord Hanuman met Shri Ram disguised as a Brahmin, and the sacred Sugriva alliance was forged.',
      'ऋष्यमूकपर्वते यत्र श्रीरामेण सह हनुमान् सुग्रीवः च मिलितवन्तौ।',
    ),
    historyAndScriptures: [
      T(
        'किष्किन्धा आज कर्नाटक के हम्पी (विजयनगर) के रूप में यूनेस्को विश्व धरोहर स्थल है। यहाँ तुंगभद्रा नदी (रामायण कालीन पंपा) के किनारे ऋष्यमूक, मातंग और अंजनाद्रि पर्वत विद्यमान हैं।',
        'Kishkindha corresponds to modern Hampi in Karnataka. The landscape is dotted with ancient hills described in the Kishkindha Kanda: Rishyamukha, Matanga, and Anjanadri.',
        'पम्पातीरे किष्किन्धायां सुग्रीवस्य राज्यम् आसीत्।',
      ),
      T(
        'शबरी के आश्रम में प्रभु ने जाति-पांति से परे शुद्ध प्रेम को सर्वोपरि बताया। ऋष्यमूक पर्वत पर हनुमान जी ने विप्र वेष त्यागकर प्रभु के चरणों में शीश नवाया और वानर सेना सीता-अन्वेषण में जुटी।',
        'At Shabari’s ashram, Shri Ram proclaimed the supremacy of unblemished Bhakti above all caste and lineage. Hanuman united Ram with Sugriva to organize the search for Sita.',
        'शबरीभक्तिः हनुमन्मैत्री च अत्र अभवताम्।',
      ),
    ],
    shloka: {
      text: T(
        '“कह रघुपति सुनु भामिनि बाता। मानउँ एक भगति कर नाता॥\nजाति पांति कुल धर्म बड़ाई। धन बल परिजन गुन चतुराई॥\nभगति हीन नर सोहइ कैसा। बिनु जल बारिद देखिअ जैसा॥”',
        '“Kah Raghupati sunu bhamini baata | Manau ek bhagati kar naata ||”',
        '“मानउँ एक भगति कर नाता।”',
      ),
      translation: T(
        'श्री राम ने शबरी से कहा— हे भामिनी! मैं केवल एक भक्ति का ही संबंध मानता हूँ। बिना भक्ति के कुल, धन और चतुराई सब जलहीन बादल के समान व्यर्थ हैं।',
        'Shri Ram said: "Listen, noble Shabari! I recognize only one relationship—that of pure devotion. Without devotion, lineage and wealth are like empty, rainless clouds."',
        'भक्तिरेव परमा गतिः।',
      ),
      source: T('रामचरितमानस, अरण्यकाण्ड ३५', 'Ramcharitmanas, Aranya Kanda 35', 'रामचरितमानस'),
    },
    keyShrines: [
      {
        name: T('अंजनाद्रि पर्वत (हनुमान जन्मभूमि)', 'Anjanadri Hill (Hanuman Birthplace)', 'अञ्जनाद्रिपर्वतः'),
        description: T('५७५ सीढ़ियाँ चढ़कर पर्वत शिखर पर स्थित मन्दिर जहाँ माता अंजना ने हनुमान जी को जन्म दिया।', 'Summit shrine atop 575 stone steps marking the birthplace of Lord Hanuman.', 'हनुमज्जन्मभूमिः।'),
      },
      {
        name: T('पंपा सरोवर', 'Pampa Sarovar', 'पम्पासरोवरम्'),
        description: T('कमल के फूलों से आच्छादित वह पावन सरोवर जहाँ माता शबरी का आश्रम और मतंग गुफा स्थित है।', 'One of the five sacred Sarovars in Hinduism, home to Shabari’s cottage.', 'शबर्याश्रमसरोवरम्।'),
      },
      {
        name: T('ऋष्यमूक पर्वत एवं सुग्रीव गुफा', 'Rishyamukha Hill & Sugriva Cave', 'ऋष्यमूकपर्वतः'),
        description: T('जहाँ सुग्रीव बालि के भय से छिपकर रहते थे और जहाँ सीता जी के आभूषण गिराए गए थे।', 'Where Sugriva hid from Vali and where Sita dropped her bundle of jewels.', 'सुग्रीवनिवासगुहा।'),
      },
      {
        name: T('कोदण्ड रामस्वामी मन्दिर', 'Kodandarama Temple', 'कोदण्डराममन्दिरम्'),
        description: T('तुंगभद्रा के चक्रतीर्थ घाट पर स्थित मन्दिर जहाँ सुग्रीव का राज्याभिषेक सम्पन्न हुआ था।', 'Riverside temple commemorating the coronation of King Sugriva.', 'सुग्रीवराज्याभिषेकस्थानम्।'),
      },
    ],
    ritualsAndPractices: [
      T('अंजनाद्रि पर्वत सूर्योदय दर्शन एवं हनुमान चालीसा पाठ', 'Sunrise climb of Anjanadri & Hanuman Chalisa chanting', 'हनुमद्दर्शनम्'),
      T('पंपा सरोवर में पवित्र आचमन व शबरी वंदना', 'Holy bath at Pampa Sarovar & Shabari worship', 'पम्पास्नानम्'),
    ],
    travelInfo: {
      nearestAirport: T('जिंदल विजयनगर हवाई अड्डा (VDY) — 40 किमी / हुबली (HBX) — 140 किमी', 'Jindal Vidyanagar (VDY) — 40 km / Hubballi (HBX) — 140 km', 'हुब्बलीविमानपत्तने'),
      nearestRailway: T('होसपेट जंक्शन (HPT) — 13 किमी', 'Hosapete Junction (HPT) — 13 km', 'होसपेटस्थानकम्'),
      byRoad: T('बेंगलुरु से 350 किमी, गोवा से 300 किमी, हैदराबाद से 380 किमी (NH 67)', '350 km from Bengaluru, 300 km from Goa via NH 67', 'राजमार्गमार्गेण'),
      bestTimeToVisit: T('अक्टूबर से फरवरी (शीत ऋतु में हम्पी का मौसम अत्यंत सुहावना)', 'October to February (Pleasant winter climate)', 'शीतऋतौ'),
    },
    significance: T('अंजनाद्रि पर्वत, पंपा सरोवर, ऋष्यमूक, मातंग पर्वत', 'Anjanadri Hill, Pampa Sarovar, Rishyamukha, Matanga Hill', 'अञ्जनाद्रिपर्वतः, पम्पासरोवरम्'),
    ramayanaEvent: T('शबरी के बेर, हनुमान जी से प्रथम मिलन एवं सुग्रीव से अग्नि-साक्षी मित्रता।', 'Tasting Shabari’s berries and forging the sacred fire alliance with Sugriva.', 'शबरीभक्तिः हनुमन्मिलनं वानरमैत्री च।'),
  },
  {
    id: 'rameshwaram',
    slug: 'rameshwaram',
    name: T('रामेश्वरम एवं धनुषकोटि', 'Rameshwaram & Dhanushkodi', 'रामेश्वरम् सेतुबन्धः च'),
    epithet: T('द्वादश ज्योतिर्लिंग, अग्नि तीर्थम एवं रामसेतु', 'Sacred Jyotirlinga, Agni Theertham & Ram Setu', 'पवित्रज्योतिर्लिङ्गं रामसेतुः च'),
    region: 'south',
    phaseSlug: 'southern',
    phaseNumber: '02',
    image: '/images/rameshwaram.png',
    gallery: ['/images/rameshwaram.png', '/images/phase2-south.png', '/images/mahabalipuram.png'],
    coordinates: '9.2876° N, 79.3129° E',
    sceneId: 'scene-08',
    summary: T(
      'दक्षिणी महासागर के तट पर स्थित वह पावन महातीर्थ जहाँ श्री राम ने पार्थिव शिव-ज्योतिर्लिंग की प्रतिष्ठा की और नल-नील के नेतृत्व में वानर सेना ने लंका तक 100 योजन रामसेतु का निर्माण किया।',
      'The sacred ocean sanctuary where Shri Ram consecrated the Shiva Jyotirlinga and the Vanara army built the 100-yojana floating bridge across the ocean to Lanka.',
      'यत्र श्रीरामेण शिवलिङ्गं प्रतिष्ठापितं वानरसेनया च सेतुः निर्मितः।',
    ),
    historyAndScriptures: [
      T(
        'रामेश्वरम भारत के चार धामों और द्वादश ज्योतिर्लिंगों में से एक है। युद्ध से पूर्व विजय की कामना और रावण के वधोपरांत ब्रह्महत्या दोष निवारण हेतु श्री राम ने यहाँ भगवान् शिव की आराधना की।',
        'Rameshwaram is one of the four Char Dhams and twelve Jyotirlingas. Here Mata Sita sculpted a sand Lingam (Ramalingam) while Hanuman brought the Vishwalingam from Kailash.',
        'सीतया बालुकामयं लिङ्गं रचितं यस्य पूजा श्रीरामेण कृता।',
      ),
      T(
        'धनुषकोटि (भारत का अन्तिम छोर) से नल और नील ने तैरने वाले प्रस्तरों पर "श्री राम" अंकित कर समुद्र पर सेतु बांधा। नासा के उपग्रह चित्रों में आज भी यह चूना पत्थर श्रृंखला स्पष्ट दिखाई देती है।',
        'At Dhanushkodi, Nal and Neel engineered the floating bridge inscribed with "Shri Ram". Modern satellite and bathymetric surveys corroborate this 48-km underwater limestone formation.',
        'समुद्रे पाषाणैः सेतुबन्धः रचितः।',
      ),
    ],
    shloka: {
      text: T(
        '“सेतुबन्धं समुद्वीक्ष्य दृष्ट्वा च परमेश्वरम्। ब्रह्महत्यादिपापेभ्यो मुच्यते नात्र संशयः॥”',
        '“Setubandham samudveekshya drishtva cha Parameshwaram | Brahmahatyadipapebhyo muchyate naatra samshayah ||”',
        '“सेतुबन्धं समुद्वीक्ष्य दृष्ट्वा च परमेश्वरम्।”',
      ),
      translation: T(
        'जो मनुष्य रामसेतु का दर्शन करता है और रामेश्वरम् में परमेश्वर शिव की पूजा करता है, वह समस्त पापों से मुक्त हो जाता है।',
        'Whoever beholds the sacred Ram Setu and worships Lord Ramanathaswamy is instantly liberated from all mortal sins.',
        'रामेश्वरदर्शनेन सेतुदर्शनेन च सर्वपापमुक्तिः भवति।',
      ),
      source: T('स्कन्द पुराण, सेतु महात्म्य', 'Skanda Purana, Setu Mahatmya', 'स्कन्दपुराणम्'),
    },
    keyShrines: [
      {
        name: T('श्री रामनाथस्वामी मन्दिर', 'Ramanathaswamy Temple', 'रामनाथमन्दिरम्'),
        description: T('विश्वप्रसिद्ध १,२१२ विशाल नक्काशीदार खंभों वाला कॉरिडोर एवं २२ पवित्र कुण्ड (तीर्थम)।', 'Famous for its magnificent 1,212-pillar third corridor and 22 sacred bathing wells.', 'द्वादशज्योतिर्लिङ्गमन्दिरम्।'),
      },
      {
        name: T('धनुषकोटि एवं अरिचल मुनाई', 'Dhanushkodi & Arichal Munai', 'धनुष्कोटितीर्थम्'),
        description: T('हिन्द महासागर और बंगाल की खाड़ी का संगम स्थल जहाँ से रामसेतु का आरम्भ होता है।', 'The easternmost tip of Pamban Island where the floating bridge begins toward Lanka.', 'रामसेतुप्रारम्भस्थानम्।'),
      },
      {
        name: T('अग्नि तीर्थम', 'Agni Theertham', 'अग्नितीर्थम्'),
        description: T('मन्दिर के ठीक सम्मुख समुद्र तट जहाँ भक्तजन पवित्र स्नान करते हैं।', 'The sea shore right in front of the eastern gopuram for pre-worship purification.', 'समुद्रस्नानतीर्थम्।'),
      },
      {
        name: T('गन्धमादन पर्वत (राम पादम)', 'Gandhamadana Parvatham (Ram Padam)', 'गन्धमादनपर्वतः'),
        description: T('द्वीप का सर्वोच्च टीला जहाँ श्री राम के चरण-चिह्न चक्र पर अंकित हैं।', 'Highest elevation on the island enshrining Shri Ram’s footprints on a chakra.', 'रामपादचिह्नम्।'),
      },
    ],
    ritualsAndPractices: [
      T('अग्नि तीर्थम में समुद्र स्नान उपरांत मन्दिर के २२ कुण्डों का पवित्र जल-अभिषेक', 'Sea bath at Agni Theertham followed by 22 Well Theertham snanam', 'द्वाविंशतितीर्थस्नानम्'),
      T('प्रातः ५:०० बजे स्फटिक लिंग दर्शन', 'Early morning Spatika Lingam Darshan at 5:00 AM', 'स्फटिकलिङ्गदर्शनम्'),
      T('धनुषकोटि अरिचल मुनाई पर रामसेतु दर्शन', 'Viewing the submerged Ram Setu shoals at Arichal Munai', 'सेतुदर्शनम्'),
    ],
    travelInfo: {
      nearestAirport: T('मदुरै हवाई अड्डा (IXM) — 175 किमी', 'Madurai Airport (IXM) — 175 km', 'मदुरैविमानपत्तने'),
      nearestRailway: T('रामेश्वरम रेलवे स्टेशन (RMM) / मण्डपम (MMM)', 'Rameshwaram (RMM) / Mandapam (MMM)', 'रामेश्वरस्थानकम्'),
      byRoad: T('मदुरै से 175 किमी, कन्याकुमारी से 310 किमी, चेन्नई से 560 किमी (पम्बन ब्रिज NH 87)', '175 km from Madurai via historic Pamban Sea Bridge (NH 87)', 'पम्बनमार्गेण'),
      bestTimeToVisit: T('अक्टूबर से अप्रैल (शीत ऋतु में समुद्र शांत रहता है)', 'October to April (Pleasant coastal breezes)', 'शीतऋतौ'),
    },
    significance: T('रामनाथस्वामी मंदिर, धनुषकोटि, रामसेतु, अग्नि तीर्थम', 'Ramanathaswamy Temple, Dhanushkodi, Ram Setu, Agni Theertham', 'रामनाथमन्दिरम्, धनुष्कोटिः'),
    ramayanaEvent: T('पार्थिव शिव ज्योतिर्लिंग प्रतिष्ठा, समुद्र याचना एवं 100 योजन रामसेतु निर्माण।', 'Consecrating the Jyotirlinga and constructing the 100-yojana floating stone bridge.', 'शिवलिङ्गप्रतिष्ठा सेतुबन्धनं च।'),
  },
  {
    id: 'mahabalipuram',
    slug: 'mahabalipuram',
    name: T('महाबलिपुरम एवं कांचीपुरम', 'Mahabalipuram & Kanchipuram', 'महाबलिपुरं काञ्चीपुरं च'),
    epithet: T('प्राचीन पल्लव प्रस्तर शिल्प व मोक्षपुरी कांची', 'Ancient Stone Carvings & Mokshapuri Kanchi', 'शिल्पकला मन्दिरवैभवं च'),
    region: 'south',
    phaseSlug: 'southern',
    phaseNumber: '02',
    image: '/images/mahabalipuram.png',
    gallery: ['/images/mahabalipuram.png', '/images/stone-carving.png', '/images/rameshwaram.png'],
    coordinates: '12.6269° N, 80.1927° E',
    summary: T(
      'बंगाल की खाड़ी के तट पर स्थित पल्लव कालीन अद्वितीय तट मन्दिर और सप्त मोक्षपुरियों में अग्रणी कांचीपुरम जहाँ रामायण कालीन प्रसंगों की अद्वितीय प्रस्तर मूर्तियाँ विद्यमान हैं।',
      'The UNESCO Shore Temples of Mahabalipuram and the sacred temple town of Kanchipuram celebrating the epic in enduring granite sculptures.',
      'दक्षिणभारतस्य प्राचीनशिल्पकला मन्दिराणि च।',
    ),
    historyAndScriptures: [
      T(
        'महाबलिपुरम का तट मन्दिर ७वीं-८वीं शताब्दी की पल्लव स्थापत्य कला का शिखर है। यहाँ चट्टानों को तराशकर बनाए गए रथ और महिषासुरमर्दिनी मण्डप में सनातन धर्म की अमर कथाएं अंकित हैं।',
        'Mahabalipuram represents the golden age of Pallava monolithic architecture, carving living granite boulders into Pancha Rathas and coastal shrines.',
        'पल्लवकालीनप्रस्तरशिल्पकला अत्र विराजते।',
      ),
      T(
        'कांचीपुरम को सप्त मोक्षपुरियों (अयोध्या, मथुरा, माया, काशी, कांची, अवन्तिका, पुरी) में गिना जाता है जहाँ एकाम्रेश्वर, वरदराज पेरुमल और कामाक्षी अम्मन के दिव्य मन्दिर हैं।',
        'Kanchipuram is among the seven sacred Mokshapuris where Varadharaja Perumal and Ekambareswarar temples preserve ancient Ramayana traditions.',
        'काञ्चीपुरं मोक्षपुरी अस्ति।',
      ),
    ],
    shloka: {
      text: T(
        '“अयोध्या मथुरा माया काशी काञ्ची ह्यवन्तिका। पुरी द्वारावती चैव सप्तैता मोक्षदायिकाः॥”',
        '“Ayodhya Mathura Maya Kashi Kanchi hy Avantika | Puri Dvaravati chaiva saptaita mokshadayikah ||”',
        '“सप्तैता मोक्षदायिकाः।”',
      ),
      translation: T(
        'अयोध्या, मथुरा, माया (हरिद्वार), काशी, कांची, अवन्तिका (उज्जैन) और द्वारिका — ये सात नगरियाँ मोक्ष प्रदान करने वाली हैं।',
        'Ayodhya, Mathura, Haridwar, Kashi, Kanchi, Ujjain, and Dwarka—these seven cities are the givers of ultimate liberation (Moksha).',
        'सप्तमोक्षपुरीषु काञ्चीपुरम् अन्यतमम्।',
      ),
      source: T('गरुड़ पुराण, प्रेतकल्प', 'Garuda Purana', 'गरुडपुराणम्'),
    },
    keyShrines: [
      {
        name: T('तट मन्दिर (शोर टेम्पल)', 'Shore Temple', 'तटमन्दिरम्'),
        description: T('समुद्र की लहरों के किनारे ग्रेनाइट पाषाण से निर्मित ८वीं सदी का पल्लव मन्दिर।', '8th-century structural temple overlooking the Bay of Bengal.', 'समुद्रतटमन्दिरम्।'),
      },
      {
        name: T('पञ्च पाण्डव रथ', 'Pancha Rathas', 'पञ्चरथाः'),
        description: T('एक ही विशाल चट्टान को तराशकर बनाए गए ५ एकाश्म मन्दिर।', 'Five monolithic chariot shrines carved from single granite boulders.', 'एकाश्मरथाः।'),
      },
      {
        name: T('वरदराज पेरुमल मन्दिर (कांचीपुरम)', 'Varadharaja Perumal Temple (Kanchipuram)', 'वरदराजपेरुमलमन्दिरम्'),
        description: T('१०८ दिव्य देशों में अग्रणी भगवान् विष्णु का विशाल गोपुरम मन्दिर।', 'Massive Divya Desam temple dedicated to Lord Vishnu.', 'विष्णुमन्दिरम्।'),
      },
    ],
    ritualsAndPractices: [
      T('महाबलिपुरम तट मन्दिर पर सूर्योदय दर्शन', 'Sunrise walk along the Shore Temple complex', 'सूर्योदयदर्शनम्'),
      T('कांचीपुरम में कामाक्षी अम्मन एवं वरदराज पेरुमल दर्शन', 'Kamakshi Amman & Varadharaja Perumal Darshan in Kanchipuram', 'काञ्चीदर्शनम्'),
    ],
    travelInfo: {
      nearestAirport: T('चेन्नई अन्तर्राष्ट्रीय हवाई अड्डा (MAA) — 55 किमी', 'Chennai International Airport (MAA) — 55 km', 'चेन्नईविमानपत्तने'),
      nearestRailway: T('चेंगलपट्टू जंक्शन (29 किमी) / चेन्नई सेंट्रल (60 किमी)', 'Chengalpattu (29 km) / Chennai Central (60 km)', 'चेन्नईस्थानकम्'),
      byRoad: T('चेन्नई से ईस्ट कोस्ट रोड (ECR) द्वारा 55 किमी', '55 km from Chennai along the scenic East Coast Road (ECR)', 'राजमार्गमार्गेण'),
      bestTimeToVisit: T('नवंबर से फरवरी', 'November to February', 'शीतऋतौ'),
    },
    significance: T('तट मंदिर, पञ्च रथ, एकाम्रेश्वर मंदिर, वरदराज पेरुमल', 'Shore Temple, Pancha Rathas, Ekambareswarar, Varadharaja Perumal', 'तटमन्दिरम्, पञ्चरथाः'),
    ramayanaEvent: T('प्राचीन पल्लव प्रस्तर मूर्तियों में रामायण दृश्यों का अंकन।', 'Classical stone sculptural records of the epic preserved across centuries.', 'शिलासु रामायणदृश्योत्कीर्णनम्।'),
  },
  {
    id: 'thanjavur',
    slug: 'thanjavur',
    name: T('तंजावुर एवं चिदंबरम', 'Thanjavur & Chidambaram', 'तञ्जावुरं चिदम्बरं च'),
    epithet: T('चोल कालीन स्थापत्य, कावेरी बेसिन व नटराज स्वरूप', 'Chola Architectural Marvels & Cosmic Dance', 'चोलपरम्परा मन्दिरसंस्कृतिः च'),
    region: 'south',
    phaseSlug: 'southern',
    phaseNumber: '02',
    image: '/images/phase2-south.png',
    gallery: ['/images/phase2-south.png', '/images/stone-carving.png', '/images/mahabalipuram.png'],
    coordinates: '10.7870° N, 79.1378° E',
    summary: T(
      'कावेरी डेल्टा का सांस्कृतिक हृदय जहाँ १००० वर्ष प्राचीन बृहदीश्वर मन्दिर का २१६ फीट ऊँचा विमान और चिदंबरम में भगवान् नटराज का ब्रह्मांडीय स्वरूप विराजमान है।',
      'The cultural heart of the Kaveri delta, renowned for Raja Raja Chola’s 1,000-year-old Brihadisvara Temple and Chidambaram Nataraja shrine.',
      'कावेरीतटे बृहदीश्वरमन्दिरं चिदम्बरं च।',
    ),
    historyAndScriptures: [
      T(
        'तंजावुर का बृहदीश्वर (पेरुवुदैयार कोविल) मन्दिर वर्ष १०१० ईस्वी में राजा राज चोल प्रथम द्वारा निर्मित कराया गया था। इसका ८० टन का अखंड ग्रेनाइट कलश विश्व का आश्चर्य है।',
        'The Brihadisvara Temple was consecrated in 1010 CE by Raja Raja Chola I. Its 80-tonne monolithic granite cupola stands as an engineering marvel.',
        'चोलनरेशेन निर्मितं बृहदीश्वरमन्दिरम्।',
      ),
      T(
        'चिदंबरम में भगवान् शिव के आकाश तत्व (चिदंबर रहस्यम्) और आनन्द ताण्डव स्वरूप की पूजा होती है, जिसे रामायण कालीन ऋषि पतंजलि ने भी नमन किया था।',
        'Chidambaram represents the Akasha (Space) element among Pancha Bhoota Sthalams, where Nataraja performs the cosmic Ananda Tandava.',
        'चिदम्बरं पञ्चभूतस्थलेषु आकाशतत्त्वम् अस्ति।',
      ),
    ],
    shloka: {
      text: T(
        '“नटराजं नमस्कृत्य जगदानन्दकारणम्। नमामि शम्भुं सर्वेशं चिदम्बरविलासिने॥”',
        '“Natarajam namaskritya jagadanandakaranam | Namami Shambhum sarvesham Chidambaravilasine ||”',
        '“नमामि शम्भुं चिदम्बरविलासिने।”',
      ),
      translation: T(
        'जगत के आनन्द के कारण भगवान् नटराज और चिदंबरम में विलास करने वाले देवाधिदेव शम्भु को मैं बारम्बार प्रणाम करता हूँ।',
        'I bow unto Lord Nataraja, the source of universal cosmic bliss, who resides in the hall of consciousness at Chidambaram.',
        'चिदम्बरनाथं नटराजं प्रणमामि।',
      ),
      source: T('चिदंबर महात्म्य / शैव आगम', 'Chidambara Mahatmya', 'शैवागमः'),
    },
    keyShrines: [
      {
        name: T('बृहदीश्वर मन्दिर (तंजावुर)', 'Brihadisvara Temple (Thanjavur)', 'बृहदीश्वरमन्दिरम्'),
        description: T('यूनेस्को विश्व धरोहर, २१६ फीट ऊँचा शिखर और अखंड नंदी विग्रह।', 'UNESCO World Heritage Great Living Chola Temple.', 'बृहदीश्वरमहामन्दिरम्।'),
      },
      {
        name: T('चिदंबरम नटराज मन्दिर', 'Thillai Nataraja Temple (Chidambaram)', 'नटराजमन्दिरम्'),
        description: T('स्वर्ण छत वाला वह मन्दिर जहाँ नटराज के रूप में भगवान् शिव की पूजा होती है।', 'Golden-roofed temple dedicated to the cosmic dance form of Shiva.', 'स्वर्णसभामन्दिरम्।'),
      },
    ],
    ritualsAndPractices: [
      T('बृहदीश्वर मन्दिर में सांध्य प्रकाश दर्शन', 'Evening illuminated darshan of Brihadisvara vimana', 'सांध्यदर्शनम्'),
      T('चिदंबरम में चिदंबर रहस्यम् एवं नटराज आरती', 'Chidambara Rahasyam viewing during evening puja', 'नटराजआरती'),
    ],
    travelInfo: {
      nearestAirport: T('तिरुचिरापल्ली अन्तर्राष्ट्रीय हवाई अड्डा (TRZ) — 55 किमी', 'Tiruchirappalli International Airport (TRZ) — 55 km', 'तिरुचिरापल्लीविमानपत्तने'),
      nearestRailway: T('तंजावुर जंक्शन (TJ)', 'Thanjavur Junction (TJ)', 'तञ्जावुरस्थानकम्'),
      byRoad: T('त्रिची से 55 किमी, मदुरै से 190 किमी, चेन्नई से 340 किमी', '55 km from Trichy, 190 km from Madurai via NH 83', 'राजमार्गमार्गेण'),
      bestTimeToVisit: T('अक्टूबर से मार्च', 'October to March', 'शीतऋतौ'),
    },
    significance: T('बृहदीश्वर मंदिर, नटराज मंदिर, कावेरी तट', 'Brihadisvara Temple, Nataraja Temple, Kaveri Delta', 'बृहदीश्वरमन्दिरम्'),
    ramayanaEvent: T('कावेरी बेसिन के प्राचीन रामायण मन्दिर एवं चोल अभिलेख।', 'Ancient temple inscriptions celebrating Shri Ram in the Kaveri basin.', 'कावेरीतटमन्दिराणि।'),
  },
  {
    id: 'anuradhapura',
    slug: 'anuradhapura',
    name: T('अनुराधापुरा (श्रीलंका)', 'Anuradhapura (Sri Lanka)', 'अनुराधापुरम् (श्रीलङ्का)'),
    epithet: T('प्राचीन लंका साम्राज्य एवं पुरातात्विक साक्ष्य', 'Ancient Royal Capital & Archaeological Corroboration', 'प्राचीनराजधानी रामायणसाक्ष्याणि च'),
    region: 'lanka',
    phaseSlug: 'lanka',
    phaseNumber: '03',
    image: '/images/anuradhapura.png',
    gallery: ['/images/anuradhapura.png', '/images/kandy.png', '/images/ella.png'],
    coordinates: '8.3114° N, 80.4037° E',
    summary: T(
      'श्रीलंका की प्राचीनतम राजधानी जहाँ रामायण कालीन राजा रावण के साम्राज्य, प्राचीन बावड़ियों और विशाल स्थापत्य के साक्ष्य विद्यमान हैं।',
      'Sri Lanka’s UNESCO-listed ancient capital, housing profound archaeological and geological traces of the Ramayana era.',
      'श्रीलङ्कायाः प्राचीना राजधानी पुरातात्विकसाक्ष्याणि च।',
    ),
    historyAndScriptures: [
      T(
        'अनुराधापुरा सदियों तक लंका द्वीप की राजनीतिक और आध्यात्मिक राजधानी रही। यहाँ के विशाल स्तूप, प्राचीन जल-संरक्षण प्रणालियाँ और प्रस्तर अवशेष रामायण में वर्णित वैभवशाली लंका का स्मरण कराते हैं।',
        'Anuradhapura flourished for over a millennium. Its colossal stupas and subterranean reservoir networks echo the descriptions of the engineered architecture of Lanka.',
        'प्राचीनावशेषाः अत्र दृश्यन्ते।',
      ),
      T(
        'यहाँ स्थित जय श्री महाबोधि वृक्ष विश्व का सबसे प्राचीन ऐतिहासिक रोपित वृक्ष है, जिसे सम्राट अशोक की पुत्री संघमित्रा २३०० वर्ष पूर्व भारत के बोधगया से लाई थीं।',
        'The sacred Jaya Sri Maha Bodhi is the oldest historically authenticated planted tree in the world, brought from Bodh Gaya by Sanghamitta.',
        'महाबोधिवृक्षः अत्र विराजते।',
      ),
    ],
    shloka: {
      text: T(
        '“त्रिकूटशिखरे लङ्का पुरी राक्षसपालिता। प्राकारैः स्वर्णवर्णैश्च गोपुरैश्च विराजिता॥”',
        '“Trikutashikhare Lanka puri rakshaspalita | Prakaraih svarnavarnaishcha gopuraishcha virajita ||”',
        '“त्रिकूटशिखरे लङ्का पुरी।”',
      ),
      translation: T(
        'त्रिकूट पर्वत के शिखर पर स्वर्णमयी लंका नगरी स्थित थी, जो विशाल परकोटों और भव्य द्वारों से सुशोभित थी।',
        'Perched atop Mount Trikuta stood the golden city of Lanka, guarded by golden ramparts and majestic gopuram gates.',
        'त्रिकूटपर्वते लङ्का नगरी आसीत्।',
      ),
      source: T('वाल्मीकि रामायण, सुन्दरकाण्ड', 'Valmiki Ramayana, Sundara Kanda', 'वाल्मीकिरामायणम्'),
    },
    keyShrines: [
      {
        name: T('जय श्री महाबोधि', 'Jaya Sri Maha Bodhi', 'जयश्रीमहाबोधिः'),
        description: T('२,३०० वर्ष प्राचीन पावन बोधिवृक्ष जो भारत-श्रीलंका के आध्यात्मिक सेतु का प्रतीक है।', 'The sacred Bodhi tree grown from a sapling brought from Bodh Gaya.', 'महाबोधिवृक्षः।'),
      },
      {
        name: T('रुवनवेलीसाया स्तूप', 'Ruwanwelisaya Stupa', 'रुवनवेलीसाया'),
        description: T('प्राचीन विश्व के सबसे ऊँचे स्मारकों में से एक ३३८ फीट ऊँचा श्वेत स्तूप।', 'One of the world’s tallest ancient monuments at 338 ft.', 'श्वेतस्तूपः।'),
      },
    ],
    ritualsAndPractices: [
      T('महाबोधि वृक्ष पर श्वेत वस्त्र एवं जल-अर्पण', 'Offering white lotus flowers and water to the Maha Bodhi', 'महाबोधिपूजा'),
      T('प्राचीन स्तूपों की शांत प्रदक्षिणा', 'Meditative circumambulation around Ruwanwelisaya', 'स्तूपप्रदक्षिणा'),
    ],
    travelInfo: {
      nearestAirport: T('बण्डारनायके अन्तर्राष्ट्रीय हवाई अड्डा, कोलंबो (CMB) — 170 किमी', 'Bandaranaike International Airport, Colombo (CMB) — 170 km', 'कोलम्बोविमानपत्तने'),
      nearestRailway: T('अनुराधापुरा रेलवे स्टेशन', 'Anuradhapura Railway Station', 'अनुराधापुरस्थानकम्'),
      byRoad: T('कोलंबो से 205 किमी, कैंडी से 138 किमी (A9 राजमार्ग)', '205 km north of Colombo via A9 Highway', 'राजमार्गमार्गेण'),
      bestTimeToVisit: T('दिसंबर से अप्रैल', 'December to April', 'शीतऋतौ'),
    },
    significance: T('श्री महाबोधि, रुवनवेलीसाया, प्राचीन अवशेष, इसुरुमुनिया', 'Sri Maha Bodhi, Ruwanwelisaya, Ancient Stupas, Isurumuniya', 'महाबोधिः, स्तूपखण्डाः'),
    ramayanaEvent: T('प्राचीन लंका कालीन पुरातात्विक अवशेष एवं स्थापत्य।', 'Ancient archaeological structures and traditions of Lanka.', 'प्राचीनावशेषाः।'),
  },
  {
    id: 'kandy-nuwara',
    slug: 'kandy-nuwara',
    name: T('अशोक वाटिका एवं सीता अम्मन मन्दिर (नुवारा एलिया)', 'Ashoka Vatika & Seetha Amman (Nuwara Eliya)', 'अशोकवाटिका सीतामन्दिरं च'),
    epithet: T('माता सीता की तपोभूमि एवं हनुमान जी के पदचिह्न', 'The Sanctum of Sita’s Devotion & Hanuman’s Footprints', 'सीतातपोभूमिः हनुमत्पदचिह्नं च'),
    region: 'lanka',
    phaseSlug: 'lanka',
    phaseNumber: '03',
    image: '/images/kandy.png',
    gallery: ['/images/kandy.png', '/images/ella.png', '/images/anuradhapura.png'],
    coordinates: '6.9497° N, 80.7891° E',
    summary: T(
      'मध्य श्रीलंका की सुरम्य पहाड़ियों में स्थित अशोक वाटिका (हकगाला) जहाँ माता सीता ने रावण के बंदीगृह में अगाध धैर्य का परिचय दिया और हनुमान जी ने प्रभु राम की मुद्रिका सौंपी।',
      'The lush highland forest of Hakgala where Mata Sita was held captive in the Ashoka Grove, persevering with divine patience until Hanuman delivered Ram’s signet ring.',
      'यत्र अशोकवाटिकायां सीता राक्षसगृहे धैर्यपूर्वकं न्यवसत्।',
    ),
    historyAndScriptures: [
      T(
        'अशोक वाटिका वर्तमान में नुवारा एलिया के हकगाला वनस्पति उद्यान के निकट स्थित है। यहाँ की मिट्टी आज भी जली हुई काली दिखाई देती है, जिसे हनुमान जी द्वारा लंका-दहन का प्रमाण माना जाता है।',
        'Ashoka Vatika corresponds to Hakgala Botanical Gardens near Nuwara Eliya. The distinct blackish soil in this area is revered as the mark of Hanuman setting Lanka ablaze.',
        'सीतामन्दिरतटे हनुमतः पदचिह्नानि सन्ति।',
      ),
      T(
        'सीता अम्मन मन्दिर की धारा के पत्थरों पर आज भी विशालकाय पदचिह्न देखे जा सकते हैं, जो हनुमान जी के कूदने के पदचिह्न माने जाते हैं।',
        'Beside the stream of Seetha Amman Temple, large footprints embedded into the granite bedrock are venerated as Lord Hanuman’s footprint impressions.',
        'हनुमान् सीतायै श्रीरामस्य मुद्रिकां समर्पितवान्।',
      ),
    ],
    shloka: {
      text: T(
        '“वानरोऽहं महाभागे दूतो रामस्य धीमतः। रामनामाङ्कितं चेदं पश्य देव्यङ्गुलीयकम्॥”',
        '“Vanaro ham mahabhage duto Ramasya dhimatah | Ramanamankitam chedam pashya devyanguliyakam ||”',
        '“दूतो रामस्य धीमतः।”',
      ),
      translation: T(
        'हनुमान जी ने कहा— हे महाभागे! मैं बुद्धिमान् श्री राम का दूत वानर हूँ। हे देवि! श्री राम के नाम से अंकित यह मुद्रिका देखिए!',
        'Hanuman said: "O Divine Mother! I am a humble vanara messenger of the noble Shri Ram. Behold this signet ring inscribed with the sacred name of Ram!"',
        'हनूमता श्रीरामस्य मुद्रिका सीतायै दत्ता।',
      ),
      source: T('वाल्मीकि रामायण, सुन्दरकाण्ड ३६.२', 'Valmiki Ramayana, Sundara Kanda 36.2', 'वाल्मीकिरामायणम्'),
    },
    keyShrines: [
      {
        name: T('सीता अम्मन मन्दिर', 'Seetha Amman Temple', 'सीतामन्दिरम्'),
        description: T('विश्व का एकमात्र मन्दिर जो विशेष रूप से अशोक वाटिका में माता सीता के धैर्य को समर्पित है।', 'The world’s only temple dedicated solely to Mata Sita’s ascetic trial in Ashoka Vatika.', 'सीतामन्दिरम्।'),
      },
      {
        name: T('अशोक वाटिका (हकगाला बोटेनिकल गार्डन)', 'Ashoka Vatika (Hakgala Gardens)', 'अशोकवाटिका'),
        description: T('देवदार और अशोक वृक्षों से आच्छादित वह पर्वत घाटी जहाँ सीता जी निवास करती थीं।', 'The highland pine and ashoka floral valley where Sita was sheltered.', 'अशोकवृक्षवनम्।'),
      },
      {
        name: T('रावण जलप्रपात एवं रावण गुफा (एल्ला)', 'Ravana Falls & Ravana Cave (Ella)', 'रावणगुहा'),
        description: T('पहाड़ में स्थित गुफा जहाँ रावण ने माता सीता को भूमिगत सुरक्षित रखा था।', 'Underground tunnel and cave system associated with King Ravana.', 'रावणगुहातीर्थम्।'),
      },
      {
        name: T('गायत्री पीठम (नुवारा एलिया)', 'Gayathri Peedam', 'गायत्रीपीठम्'),
        description: T('वह पावन स्थल जहाँ रावण के पुत्र मेघनाद (इन्द्रजीत) ने निकुम्भिला यज्ञ किया था।', 'Historic site where Meghnad performed the Nikumbhila Yajna.', 'गायत्रीपीठम्।'),
      },
    ],
    ritualsAndPractices: [
      T('सीता अम्मन मन्दिर में लाल चुनरी व पुष्प अर्पण', 'Offering red chunari and flowers to Mata Sita', 'सीतापूजा'),
      T('हनुमान जी के पदचिह्न पर सिन्दूर अर्पण', 'Offering vermilion to the sacred footprints of Hanuman', 'हनुमत्पादपूजनम्'),
    ],
    travelInfo: {
      nearestAirport: T('कोलंबो (CMB) — 160 किमी / मट्टाला (HRI) — 145 किमी', 'Colombo (CMB) — 160 km / Mattala (HRI) — 145 km', 'कोलम्बोविमानपत्तने'),
      nearestRailway: T('नानु ओया रेलवे स्टेशन (Nanu Oya) — 8 किमी (कैंडी से सुरम्य ट्रेन मार्ग)', 'Nanu Oya Station (8 km) — World-famous scenic hill railway from Kandy', 'नानुओयास्थानकम्'),
      byRoad: T('कैंडी से 80 किमी, कोलंबो से 170 किमी (पहाड़ी घुमावदार मार्ग A5)', '80 km from Kandy via scenic mountain highway A5', 'पर्वतमार्गेण'),
      bestTimeToVisit: T('साल भर सुहावना (अप्रैल से सितंबर सर्वोत्तम)', 'Year-round pleasant hill station (April to September best)', 'सर्वर्तुषु'),
    },
    significance: T('सीता अम्मन मंदिर, अशोक वाटिका (हकगाला), रावण जलप्रपात, रावण गुफा', 'Seetha Amman Temple, Ashoka Vatika (Hakgala), Ravana Falls, Ravana Cave', 'सीतामन्दिरम्, अशोकवाटिका'),
    ramayanaEvent: T('हनुमान जी द्वारा सीता दर्शन, मुद्रिका समर्पण एवं अशोक वाटिका विध्वंस।', 'Hanuman discovering Mata Sita, delivering Ram’s signet ring, and the burning of Lanka.', 'हनुमद्दर्शनं मुद्रिकासमर्पणं च।'),
  },
  {
    id: 'galle',
    slug: 'galle',
    name: T('गॉल एवं रुमासला पर्वत', 'Galle & Rumassala Hill (Sanjeevani)', 'गॉल रुमासलापर्वतः च'),
    epithet: T('संजीवनी बूटी का पावन स्थल एवं औषधीय वन', 'The Fallen Himalayan Sanjeevani Hillock', 'सञ्जीवनीपर्वतखण्डः'),
    region: 'lanka',
    phaseSlug: 'lanka',
    phaseNumber: '03',
    image: '/images/ella.png',
    gallery: ['/images/ella.png', '/images/anuradhapura.png', '/images/kandy.png'],
    coordinates: '6.0234° N, 80.2458° E',
    summary: T(
      'श्रीलंका के दक्षिणी तट पर स्थित रुमासला पर्वत, जिसके विषय में मान्यता है कि यह लक्ष्मण जी के प्राण-रक्षण हेतु हनुमान जी द्वारा लाए गए द्रोणागिरि का अंश है।',
      'The coastal cliff believed to be a fallen piece of the Himalayan Mount Dronagiri brought by Lord Hanuman carrying life-saving Sanjeevani herbs to revive Lakshman.',
      'हनूमता आनीतः सञ्जीवनीपर्वतभागः यत्र पतितः।',
    ),
    historyAndScriptures: [
      T(
        'युद्ध में मेघनाद की शक्ति से जब लक्ष्मण मूर्छित हुए तो सुषेण वैद्य के परामर्श पर हनुमान जी द्रोणागिरि पर्वत उखाड़ लाए। मान्यता है कि लौटते समय उसका एक भाग यहाँ गिरा, जिसे रुमासला कहा गया।',
        'When Lakshman was struck by Meghnad’s divine lance, Hanuman brought the Dronagiri mountain. A piece dropped on the southern shore, known today as Rumassala.',
        'लक्ष्मणप्राणरक्षणार्थं सञ्जीवनीपर्वतः आनीतः।',
      ),
      T(
        'वैज्ञानिक रूप से भी रुमासला पर दुर्लभ हिमालयी औषधीय वनस्पतियाँ पाई जाती हैं जो आसपास के श्रीलंका के तटीय क्षेत्रों में कहीं और नहीं मिलतीं।',
        'Geobotanical surveys reveal unique microclimates and rare medicinal herbs on Rumassala that are native to the Himalayas and not found elsewhere in Sri Lanka.',
        'अत्र हिमालयौषधयः प्राप्यन्ते।',
      ),
    ],
    shloka: {
      text: T(
        '“विशल्यां करणीं चैव सवर्णकरणीं तथा। सञ्जीवनीं च तरसा गृहीत्वा पुनरागमत्॥”',
        '“Vishalyam karanim chaiva savarnakaranim tatha | Sanjeevanim cha tarasa grihitva punaragamat ||”',
        '“सञ्जीवनीं च तरसा गृहीत्वा।”',
      ),
      translation: T(
        'हनुमान जी विशल्यकरणी, सुवर्णकरणी और मृतसञ्जीवनी औषधियों से युक्त सम्पूर्ण पर्वत को लेकर वायु-वेग से पुनः लौट आए।',
        'With the speed of wind, Hanuman returned carrying the divine Sanjeevani herbs to restore life to Lakshman and the fallen warriors.',
        'हनूमान् सञ्जीवनीम् आनयत्।',
      ),
      source: T('वाल्मीकि रामायण, युद्धकाण्ड ७४', 'Valmiki Ramayana, Yuddha Kanda 74', 'वाल्मीकिरामायणम्'),
    },
    keyShrines: [
      {
        name: T('रुमासला अभयारण्य एवं हनुमान मन्दिर', 'Rumassala Sanctuary & Hanuman Shrine', 'रुमासलापर्वतः'),
        description: T('समुद्र तट पर स्थित वह औषधीय पर्वत जहाँ हनुमान जी की विशाल प्रतिमा स्थापित है।', 'Promontory with rare herbs and a statue of Lord Hanuman carrying the mountain.', 'हनुमद्प्रतिमा।'),
      },
      {
        name: T('जापानी पीस पगोडा (शांति स्तूप)', 'Japanese Peace Pagoda', 'शान्तिस्तूपः'),
        description: T('रुमासला पहाड़ी की चोटी पर स्थित प्रशांत महासागरीय दृश्यों वाला बौद्ध स्तूप।', 'Serene white pagoda overlooking the azure Indian Ocean.', 'शान्तिपगोडा।'),
      },
      {
        name: T('गॉल फोर्ट (डच दुर्ग)', 'Galle Fort Heritage', 'गॉलदुर्गम्'),
        description: T('यूनेस्को विश्व धरोहर समुद्री किला।', 'Historic ocean fortress along the southern coast.', 'समुद्रदुर्गम्।'),
      },
    ],
    ritualsAndPractices: [
      T('रुमासला पर्वत पर हनुमान वंदना एवं औषधीय वन परिक्रमा', 'Prayers at the Hanuman shrine and nature walk', 'हनुमत्प्रार्थना'),
      T('शांति स्तूप पर सूर्यास्त ध्यान', 'Sunset meditation at the Japanese Peace Pagoda', 'शान्तिध्यानम्'),
    ],
    travelInfo: {
      nearestAirport: T('कोलंबो (CMB) — 150 किमी / मट्टाला (HRI) — 120 किमी', 'Colombo (CMB) — 150 km / Mattala (HRI) — 120 km', 'कोलम्बोविमानपत्तने'),
      nearestRailway: T('गॉल रेलवे स्टेशन — 5 किमी', 'Galle Railway Station — 5 km', 'गॉलस्थानकम्'),
      byRoad: T('कोलंबो से सदर्न एक्सप्रेसवे (E01) द्वारा मात्र २ घंटे (125 किमी)', '125 km from Colombo via the Southern Expressway (E01) — 2 hours', 'द्रुतमार्गेण'),
      bestTimeToVisit: T('नवंबर से अप्रैल', 'November to April', 'शीतऋतौ'),
    },
    significance: T('रुमासला अभयारण्य, शांति शिवालय, दक्षिण तट, संजीवनी औषधियाँ', 'Rumassala Sanctuary, Japanese Peace Pagoda, South Coast, Rare Himalayan Flora', 'रुमासलापर्वतः'),
    ramayanaEvent: T('हनुमान जी द्वारा द्रोणागिरि पर्वत लाना एवं लक्ष्मण का प्राण-रक्षण।', 'Hanuman lifting Mount Dronagiri to revive Lakshman with Sanjeevani herbs.', 'सञ्जीवनीपर्वतानयनं लक्ष्मणप्राणरक्षणं च।'),
  },
]

export function getAllPlaces(): SacredPlaceDetail[] {
  return SACRED_PLACES
}

export function getPlaceBySlug(slug: string): SacredPlaceDetail | undefined {
  return SACRED_PLACES.find((p) => p.slug === slug || p.id === slug)
}

export function getAdjacentPlaces(slug: string): {
  prev?: SacredPlaceDetail
  next?: SacredPlaceDetail
} {
  const index = SACRED_PLACES.findIndex((p) => p.slug === slug || p.id === slug)
  if (index === -1) return {}
  return {
    prev: index > 0 ? SACRED_PLACES[index - 1] : undefined,
    next: index < SACRED_PLACES.length - 1 ? SACRED_PLACES[index + 1] : undefined,
  }
}
