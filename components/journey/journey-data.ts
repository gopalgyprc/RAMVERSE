import type { LangText } from '@/components/language-provider'
import type { JourneySceneData } from './journey-scene'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

export const JOURNEY_SCENES: JourneySceneData[] = [
  {
    id: 'scene-01',
    num: '01',
    sanskritHeader: T('अयोध्या धाम • महाप्रस्थानम्', 'Ayodhya Dham • The Departure', 'अयोध्याधाम • महाप्रस्थानम्'),
    title: T(
      'अयोध्या से महाप्रस्थान — धर्म हेतु राजसुख त्याग',
      'The Great Departure from Ayodhya — Renouncing Empire for Dharma',
      'अयोध्यायाः महाप्रस्थानम् — धर्मार्थं राजसुखत्यागः',
    ),
    subtitle: T(
      'पिता के सत्य की रक्षा हेतु वल्कल वस्त्र धारण कर सरयू और तमसा के तट पर प्रथम रात्रि विश्राम',
      'Donning tree-bark robes to uphold a father’s sacred truth and spending the first night along Tamasa',
      'पितुः सत्यरक्षणाय वल्कलवस्त्रं धृत्वा तमसातटे प्रथमरात्रिनिवासः',
    ),
    location: T('अयोध्या धाम, सरयू एवं तमसा नदी', 'Ayodhya Dham, Sarayu & Tamasa Banks', 'अयोध्याधाम, सरयू-तमसातटः'),
    atmosphere: 'dawn',
    image: '/images/journey/scene-01-ayodhya.jpg',
    shloka: {
      text: T(
        '“अञ्जलिं कुर्मि कैकेयि ! पादौ चापि स्पृशामि ते। रामस्य न गमो भूयाद् वनं पापविमोचनम्॥”',
        '“I fold my hands before you, Kaikeyi! Let not my virtuous Ram be cast away into the harsh forests!”',
        '“अञ्जलिं कुर्मि कैकेयि पादौ चापि स्पृशामि ते। रामस्य न गमो भूयाद् वनं पापविमोचनम्॥”',
      ),
      source: T('वाल्मीकि रामायण, अयोध्याकाण्ड १२.२८', 'Valmiki Ramayana, Ayodhya Kanda 12.28', 'वाल्मीकिरामायणम्'),
    },
    characters: [
      {
        name: T('श्री राम', 'Shri Ram', 'श्रीरामः'),
        epithet: T('मर्यादा पुरुषोत्तम', 'Embodiment of Righteousness', 'मर्यादापुरुषोत्तमः'),
        description: T('हर्ष-शोक से परे, शांत चित्त से वन गमन करने वाले भगवान्।', 'Calm and equanimous, willingly embracing exile.', 'सत्यप्रतिज्ञः श्रीरामः।'),
      },
      {
        name: T('माता सीता', 'Mata Sita', 'माता सीता'),
        epithet: T('जनकनन्दिनी', 'Daughter of Janaka', 'जनकनन्दिनी'),
        description: T('राजवैभव त्यागकर पति के साथ वन पथ पर चलने वाली देवी।', 'Choosing thorns beside her Lord over palaces.', 'पातिव्रत्यपरायणा सीता।'),
      },
      {
        name: T('लक्ष्मण', 'Lakshman', 'लक्ष्मणः'),
        epithet: T('सुमित्रानंदन', 'Devoted Brother', 'सुमित्रानन्दनः'),
        description: T('समस्त सुख त्यागकर भ्रातृ-सेवा का संकल्प लेने वाले।', 'Renouncing all comforts for relentless service.', 'भ्रातृसेवातत्परः लक्ष्मणः।'),
      },
      {
        name: T('सुमन्त्र', 'Sumantra', 'सुमन्त्रः'),
        epithet: T('सारथि एवं महामात्य', 'Royal Charioteer & Minister', 'सारथिः'),
        description: T('अश्रुपूर्ण नेत्रों से रथ चलाकर तमसा तट तक पहुँचाने वाले।', 'Drove the royal chariot with an aching heart.', 'दशरथस्य महामात्यः।'),
      },
    ],
    summary: T(
      'महाराज दशरथ के दिए दो वचनों की लाज रखने हेतु श्री राम ने बिना किसी क्षोभ के 14 वर्ष के वनवास को स्वीकार किया। माता सीता और भ्राता लक्ष्मण के साथ उन्होंने राजसी वस्त्र त्यागकर मुनियों के वेश में अयोध्या से प्रस्थान किया। रोती-बिलखती अयोध्या की प्रजा तमसा नदी के तट तक पीछे चली आई।',
      'To honor the sacred pledges made by King Dasharath, Shri Ram accepted fourteen years of forest exile with serene grace. Clad in ascetic bark garments alongside Mata Sita and Lakshman, he departed Ayodhya as grieving subjects followed him to the banks of the Tamasa river.',
      'महाराजदशरथस्य सत्यपालनार्थं श्रीरामः चतुर्दशवर्षाणां वनवासं स्वीकृतवान्। सीतया लक्ष्मणेन च सह वल्कलवस्त्रं धृत्वा तमसातटं प्रति अगमत्।',
    ),
    details: [
      T(
        'प्रजा को निद्रा में छोड़कर रात्रि के अंधकार में श्री राम ने सुमन्त्र को रथ आगे बढ़ाने का आदेश दिया ताकि अयोध्यावासी कष्ट न पाएं।',
        'In the quiet of the night while the weary citizens slept, Shri Ram quietly commanded Sumantra to move ahead to spare the people further grief.',
        'अयोध्यावासिषु सुप्तेषु सत्सु श्रीरामः सुमन्त्रम् अग्रे रथं चालयितुम् आज्ञापितवान्।',
      ),
      T(
        'तमसा, वेदश्रुति, गोमती और स्यन्दिका नदियों को पार करते हुए यह यात्रा कोसल राज्य की सीमा से बाहर निकली।',
        'Crossing the sacred streams of Tamasa, Vedashruti, Gomati, and Syandika, the exiles crossed the outer frontier of the Kosala kingdom.',
        'नदीः उत्तीर्य श्रीरामः कोसलदेशस्य सीमां पारं कृतवान्।',
      ),
    ],
    highlights: [
      T('वल्कल वस्त्र धारण', 'Ascetic Bark Garments', 'वल्कलवस्त्रधारणम्'),
      T('तमसा नदी तट', 'Tamasa River Banks', 'तमसातटः'),
      T('पितृ-वचन पालन', 'Honoring Father’s Word', 'पितृसत्यपालनम्'),
    ],
  },
  {
    id: 'scene-02',
    num: '02',
    sanskritHeader: T('शृंगवेरपुरम् • केवटमिलनम्', 'Shringverpur • The Kewat Crossing', 'शृङ्गवेरपुरम् • केवटमिलनम्'),
    title: T(
      'शृंगवेरपुर एवं पावन गंगा तट — निषादराज व केवट का अनन्य प्रेम',
      'Shringverpur & Holy Ganga — The Unconditional Love of Guha & Kewat',
      'शृङ्गवेरपुरे गङ्गातटः — निषादराजस्य केवटस्य च परमभक्तिः',
    ),
    subtitle: T(
      'निषादराज गुह का आलिंगन, केवट द्वारा चरण पखारना और गंगा पार का दिव्य प्रसंग',
      'The fraternal embrace of tribal king Nishadraj and Kewat washing Ram’s lotus feet',
      'निषादराजेन सह आलिङ्गनं केवटेन च पादप्रक्षालनम्',
    ),
    location: T('शृंगवेरपुर, गंगा तट (रामचौरा घाट)', 'Shringverpur, Ganga Banks (Ramchaura Ghat)', 'शृङ्गवेरपुरम्, गङ्गातटः'),
    atmosphere: 'morning',
    image: '/images/journey/scene-02-shringverpur.jpg',
    shloka: {
      text: T(
        '“मांगि नाव न केवटु आना। कहइ तुम्हार मरमु मैं जाना॥\nचरन कमल रज कहुं सबु कहई। मानुषी करनी मूरि कछु अहई॥”',
        '“When Ram asked for a boat, Kewat refused until he could wash those sacred feet whose dust turned stone into Ahilya!”',
        '“माङ्गि नाव न केवटु आना। कहइ तुम्हार मरमु मैं जाना॥”',
      ),
      source: T('रामचरितमानस, अयोध्याकाण्ड १००', 'Ramcharitmanas, Ayodhya Kanda 100', 'रामचरितमानस'),
    },
    characters: [
      {
        name: T('निषादराज गुह', 'Nishadraj Guha', 'निषादराजगुहः'),
        epithet: T('श्री राम के प्रिय सखा', 'Beloved Tribal King & Brother', 'श्रीरामस्य सखा'),
        description: T('श्री राम को अपने राज्य का सर्वस्व अर्पित करने वाले भीलराज।', 'Welcomed Shri Ram with unconditional love and kingdom.', 'भक्तिमान् निषादराजः।'),
      },
      {
        name: T('केवट', 'Kewat', 'केवटः'),
        epithet: T('परम भक्त नाविक', 'Devoted Boatman', 'भक्तनाविकः'),
        description: T('चरणामृत का पान कर अपने कुल का उद्धार करने वाले निष्कपट भक्त।', 'Ferryman who sought salvation by washing Ram’s feet.', 'चरणामृतपानकर्ता केवटः।'),
      },
    ],
    summary: T(
      'शृंगवेरपुर में श्री राम का आगमन होते ही निषादराज गुह दौड़कर आए और प्रभु को गले से लगा लिया। श्री राम ने उन्हें सहोदर भ्राता के समान सम्मान दिया। इसके उपरांत पावन गंगा पार करने हेतु केवट ने प्रभु के चरण धोकर चरणामृत लिया और भवसागर तारने वाले प्रभु को गंगा पार कराया।',
      'Upon reaching Shringverpur, tribal chieftain Nishadraj Guha rushed to greet Shri Ram and was embraced as an equal brother. To cross the Holy Ganga, the humble boatman Kewat washed the lotus feet of the Lord to redeem his ancestors before ferrying them across.',
      'शृङ्गवेरपुरे निषादराजः गुहः श्रीरामं सहोदरवत् आलिङ्गितवान्। केवटेन च श्रीरामस्य पादौ प्रक्षाल्य गङ्गापारं नीतम्।',
    ),
    details: [
      T(
        'श्री राम ने माता सीता की मणि-मुद्रिका केवट को उतराई में देनी चाही, किन्तु केवट ने हाथ जोड़कर कहा— “हे नाथ! आज मैंने आपको गंगा पार कराया है, जब मेरा अंत समय आए तो मुझे भवसागर पार करा देना।”',
        'When Shri Ram offered Sita’s jeweled ring as fare, Kewat folded his hands: “O Lord, today I ferried you across the Ganga; when my time comes, ferry me across the ocean of worldly existence.”',
        'केवटः उतराईरूपेण मुद्रिकां न स्वीकृत्य भवसागरतारणं प्रार्थितवान्।',
      ),
      T(
        'श्री राम ने सुमन्त्र को रथ सहित विदा कर अयोध्या भेजा और वट-क्षीर से अपनी जटाएं बनाकर पूर्ण संन्यासी वेष धारण किया।',
        'Here Shri Ram applied banyan milk to his locks, assuming the ascetic Jata-crown, and sent Sumantra back to Ayodhya.',
        'वटक्षीरेण जटाबन्धनं कृत्वा श्रीरामः मुनिवेषं पूर्णतया धृतवान्।',
      ),
    ],
    highlights: [
      T('सामाजिक समरसता का आदर्श', 'Social Equality & Fraternity', 'सामाजिकसमरसता'),
      T('केवट की निष्कपट भक्ति', 'Kewat’s Innocent Devotion', 'केवटभक्तिः'),
      T('वट-क्षीर जटा बंधन', 'Banyan Ascetic Locks', 'जटाबन्धनम्'),
    ],
  },
  {
    id: 'scene-03',
    num: '03',
    sanskritHeader: T('प्रयागराजः • भारद्वाजाश्रमः', 'Prayagraj • Bharadwaj Hermitage', 'प्रयागराजः • भारद्वाजाश्रमः'),
    title: T(
      'प्रयागराज एवं त्रिवेणी संगम — महर्षि भारद्वाज का सान्निध्य',
      'Prayagraj & Triveni Sangam — The Confluence of Sages and Rivers',
      'प्रयागराजः त्रिवेणीसङ्गमः — भारद्वाजाश्रमस्य सान्निध्यम्',
    ),
    subtitle: T(
      'गंगा, यमुना और सरस्वती के पावन संगम पर महर्षि भारद्वाज द्वारा चित्रकूट निवास का मार्ग दर्शन',
      'Meeting Sage Bharadwaj at the sacred Triveni and receiving the path to Chitrakoot',
      'त्रिवेणीसङ्गमे भारद्वाजमुनिना चित्रकूटमार्गदर्शनम्',
    ),
    location: T('प्रयागराज, त्रिवेणी संगम, भारद्वाज आश्रम', 'Prayagraj, Triveni Sangam, Bharadwaj Ashram', 'प्रयागराजः, भारद्वाजाश्रमः'),
    atmosphere: 'morning',
    image: '/images/journey/scene-03-prayagraj.jpg',
    shloka: {
      text: T(
        '“प्रयागं सर्वतीर्थानां राजा चेति निगद्यते।\nयत्र गङ्गा च यमुना तत्र सन्निहिता सदा॥”',
        '“Prayagraj is celebrated as the King of all Pilgrimages, where the sacred Ganga and Yamuna merge in eternal communion.”',
        '“प्रयागं सर्वतीर्थानां राजा चेति निगद्यते।”',
      ),
      source: T('पद्म पुराण / वाल्मीकि रामायण', 'Padma Purana / Valmiki Ramayana', 'पद्मपुराणम्'),
    },
    characters: [
      {
        name: T('महर्षि भारद्वाज', 'Maharshi Bharadwaj', 'महर्षिभारद्वाजः'),
        epithet: T('वेदांत एवं आयुर्वेद मर्मज्ञ', 'Master of Vedic Sciences', 'महर्षिः'),
        description: T('प्रयाग में विशाल गुरुकुल के कुलपति, जिन्होंने श्री राम को चित्रकूट का मार्ग सुझाया।', 'Great master sage who guided Shri Ram to Chitrakoot.', 'प्रयागस्य कुलगुरुः।'),
      },
    ],
    summary: T(
      'गंगा पार कर श्री राम, सीता और लक्ष्मण तीर्थराज प्रयाग पहुंचे। त्रिवेणी संगम पर स्नान कर वे महर्षि भारद्वाज के विशाल आश्रम में गए। महर्षि ने श्री राम का दिव्य आतिथ्य सत्कार किया और उन्हें वनवास के शांत व फल-फूल से समृद्ध चित्रकूट पर्वत पर निवास करने का सुझाव दिया।',
      'Crossing the Ganga, the exiles reached Prayagraj, the King of Tirthas. After sanctifying themselves at the Triveni Sangam, they visited the hermitage of Sage Bharadwaj, who received them with supreme reverence and recommended the tranquil peaks of Chitrakoot for their exile.',
      'प्रयागराजे त्रिवेणीसङ्गमे स्नात्वा श्रीरामः भारद्वाजाश्रमं गतः, मुनिना च चित्रकूटनिवासः उपदिष्टः।',
    ),
    details: [
      T(
        'महर्षि भारद्वाज के शिष्यों की सहायता से यमुना नदी को पार करने के लिए सूखे काष्ठ और बाँस से एक सुंदर बेड़ा (प्लव) बनाया गया।',
        'With the guidance of Bharadwaj’s disciples, Lakshman constructed a sturdy raft of dry timber to safely ferry Sita across the azure waters of Yamuna.',
        'यमुनातरणाय लक्ष्मणेन काष्ठनिर्मितः प्लवः रचितः।',
      ),
      T(
        'यमुना के पार स्थित पवित्र अक्षयवट की माता सीता ने परिक्रमा कर समस्त अयोध्या के कल्याण की प्रार्थना की।',
        'On the southern bank, Mata Sita reverently circumambulated the immortal Akshayavat banyan tree, praying for the wellbeing of Kosala.',
        'अक्षयवटस्य प्रदक्षिणां कृत्वा सीता सर्वकल्याणं प्रार्थितवती।',
      ),
    ],
    highlights: [
      T('त्रिवेणी संगम स्नान', 'Triveni Confluence', 'त्रिवेणीसङ्गमः'),
      T('भारद्वाज आश्रम संवाद', 'Bharadwaj Ashram Counsel', 'भारद्वाजसंवादः'),
      T('अक्षयवट पूजन', 'Akshayavat Veneration', 'अक्षयवटपूजनम्'),
    ],
  },
  {
    id: 'scene-04',
    num: '04',
    sanskritHeader: T('चित्रकूटधाम • भरतमिलापः', 'Chitrakoot • The Parnakuti & Bharat Reunion', 'चित्रकूटधाम • भरतमिलापः'),
    title: T(
      'चित्रकूट धाम — पर्णकुटी निवास एवं भरत-मिलाप',
      'Chitrakoot Dham — The Hermitage of Solitude & The Bharat Reunion',
      'चित्रकूटधाम — पर्णकुटीनिवासः भरतमिलापः च',
    ),
    subtitle: T(
      'मंदाकिनी तट पर लक्ष्मण द्वारा पर्णकुटी निर्माण, वाल्मीकि संवाद एवं भरत को चरण पादुका अर्पण',
      'Living peacefully in the leaf cottage on Kamadgiri and gifting sacred wooden sandals to Bharat',
      'मन्दाकिनीतटे पर्णकुटीनिर्माणं भरताय पादुकासमर्पणं च',
    ),
    location: T('चित्रकूट, कामदगिरि, मंदाकिनी (रामघाट)', 'Chitrakoot, Kamadgiri, Mandakini (Ramghat)', 'चित्रकूटम्, मन्दाकिनी, कामदगिरिः'),
    atmosphere: 'deep-forest',
    image: '/images/journey/scene-04-chitrakoot.jpg',
    shloka: {
      text: T(
        '“चित्रकूट के घाट पर, भई संतन की भीर।\nतुलसीदास चंदन घिसें, तिलक देत रघुबीर॥”',
        '“On the sacred ghats of Chitrakoot, saints gathered in devotion, as Tulsidas rubbed sandalwood paste and Shri Ram adorned his brow.”',
        '“कामदगिरि सम तीर्थ न आना। जहां राम सीता सुखु माना॥”',
      ),
      source: T('संत तुलसीदास / रामचरितमानस', 'Sant Tulsidas / Ramcharitmanas', 'सन्ततुलसीदासः'),
    },
    characters: [
      {
        name: T('भरत', 'Bharat', 'भरतः'),
        epithet: T('त्याग व भ्रातृ-प्रेम का सर्वोच्च शिखर', 'Pinnacle of Fraternal Sacrifice', 'त्यागमूर्तिः भरतः'),
        description: T('अयोध्या का राज्य ठुकराकर राम की पादुकाओं को सिंहासन पर बैठाने वाले।', 'Refused the crown, placing Ram’s sandals on the throne.', 'पादुकापूजकः भरतः।'),
      },
      {
        name: T('महर्षि वाल्मीकि', 'Maharshi Valmiki', 'महर्षिवाल्मीकिः'),
        epithet: T('आदिकवि', 'The First Poet & Seer', 'आदिकविः'),
        description: T('जिन्होंने श्री राम को मानव हृदय के 14 पवित्र निवास स्थानों का मर्म बताया।', 'Revealed the fourteen holy abodes in human hearts.', 'रामायणरचयिता।'),
      },
    ],
    summary: T(
      'चित्रकूट के पावन कामदगिरि पर्वत और मंदाकिनी नदी के तट पर लक्ष्मण जी ने सुंदर पर्णकुटी बनाई। यहाँ श्री राम, सीता और लक्ष्मण ने मुनियों के संग आनंदपूर्वक समय बिताया। यहीं भरत जी अयोध्या की समस्त प्रजा और माताओं के साथ आए। अश्रुपूर्ण मिलन के उपरांत श्री राम ने अपनी चरण पादुकाएं भरत को सौंपी।',
      'On the holy slopes of Kamadgiri beside the Mandakini river, Lakshman built an exquisite thatched cottage. Here the exiles lived peacefully among ascetics. When Bharat arrived with the citizens to plead for Ram’s return, Ram bestowed his sacred wooden sandals (Padukas) for Bharat to rule in his name.',
      'चित्रकूटे मन्दाकिनीतटे लक्ष्मणेन पर्णकुटी निर्मिता। यत्र भरतः आगत्य श्रीरामस्य पादौ गृहीतवान्, श्रीरामेण च पादुके समर्पिते।',
    ),
    details: [
      T(
        'भरत जी ने नंदीग्राम में कुटी बनाकर चौदह वर्षों तक तपस्वी वेष में श्री राम की पादुकाओं को राजसिंहासन पर प्रतिष्ठित कर राज्य का संचालन किया।',
        'Bharat retreated to Nandigram, ruling the kingdom as a humble trustee of the holy Padukas while living as a tapasvi for 14 years.',
        'भरतः नन्दिग्रामे स्थित्वा श्रीरामस्य पादुके पूजयित्वा राज्यं पालितवान्।',
      ),
      T(
        'चित्रकूट में महर्षि अत्रि और माता अनसूया के दर्शन कर माता सीता ने पतिव्रत धर्म और दिव्य वस्त्र-आभूषण प्राप्त किए।',
        'Visiting Sage Atri and Mata Anasuya, Sita received divine celestial garments that would remain forever fragrant and unblemished.',
        'अनसूया सीतायै दिव्यवस्त्राणि भूषणानि च दत्तवती।',
      ),
    ],
    highlights: [
      T('पर्णकुटी निर्माण', 'Parnakuti Cottage', 'पर्णकुटीनिर्माणम्'),
      T('भावपूर्ण भरत-मिलाप', 'Tearful Bharat Reunion', 'भरतमिलापः'),
      T('चरण पादुका समर्पण', 'Sacred Paduka Handover', 'पादुकासमर्पणम्'),
    ],
  },
  {
    id: 'scene-05',
    num: '05',
    sanskritHeader: T('दण्डकारण्यम् • अगस्त्याश्रमः', 'Dandakaranya • Sages & Divine Weapons', 'दण्डकारण्यम् • अगस्त्याश्रमः'),
    title: T(
      'दण्डकारण्य — ऋषियों का अभयदान एवं महर्षि अगस्त्य',
      'Dandakaranya — Protecting the Sages & The Celestial Bow of Agastya',
      'दण्डकारण्यम् — ऋषीणाम् अभयदानम् अगस्त्यमुनेः सान्निध्यं च',
    ),
    subtitle: T(
      'दस वर्षों का सघन वन-भ्रमण, अस्थि-समूह देख आसुरी शक्तियों के विनाश की प्रतिज्ञा एवं दिव्य अस्त्र प्राप्ति',
      'Wandering the primeval jungle for 10 years, taking the vow to protect sages, and receiving the Vishnu bow',
      'दशवर्षाणि यावत् वने विचरणम् आसुरविनाशाय प्रतिज्ञा च',
    ),
    location: T('दण्डकारण्य, शरभंग, सुतीक्ष्ण एवं अगस्त्य आश्रम', 'Dandakaranya, Sarbhanga & Agastya Ashrams', 'दण्डकारण्यम्, अगस्त्याश्रमः'),
    atmosphere: 'deep-forest',
    image: '/images/journey/scene-05-dandakaranya.jpg',
    shloka: {
      text: T(
        '“निसिचर हीन करउँ महि, भुज उठाइ पन कीन्ह।\nसकल मुनिन्ह के आsrcन्हि, सुख दीन्ह॥”',
        '“Raising his mighty arm, Shri Ram pledged: I shall rid the earth of demonic oppressors and restore peace to the hermits!”',
        '“निसिचर हीन करउँ महि भुज उठाइ पन कीन्ह।”',
      ),
      source: T('रामचरितमानस, अरण्यकाण्ड ९', 'Ramcharitmanas, Aranya Kanda 9', 'रामचरितमानस'),
    },
    characters: [
      {
        name: T('महर्षि अगस्त्य', 'Maharshi Agastya', 'महर्षिअगस्त्यः'),
        epithet: T('विंध्य-विजेता एवं दिव्य दृष्टा', 'Venerable Seer of the South', 'अगस्त्यमुनिः'),
        description: T('जिन्होंने श्री राम को भगवान् विष्णु का दिव्य धनुष, ब्रह्मास्त्र और अक्षय तूणीर प्रदान किए।', 'Bestowed the Vishnu bow, golden arrows, and Brahma weapon.', 'दिव्यास्त्रप्रदाता मुनिः।'),
      },
      {
        name: T('ऋषि शरभंग व सुतीक्ष्ण', 'Sages Sarbhanga & Sutikshna', 'शरभङ्ग-सुतीक्ष्णऋषी'),
        epithet: T('तपस्वी मुनिवृन्द', 'Hermit Masters of Dandakaranya', 'तपोधनाः'),
        description: T('जिन्होंने श्री राम के दर्शन कर अपने नश्वर शरीरों का योग द्वारा विसर्जन किया।', 'Attained spiritual liberation upon seeing Shri Ram.', 'परमभक्ताः ऋषयः।'),
      },
    ],
    summary: T(
      'दण्डकारण्य के दुर्गम घने वनों में श्री राम ने लगभग दस वर्ष व्यतीत किए। जब उन्होंने ऋषियों के वध के बाद बची अस्थियों के ढेर देखे, तो भुजा उठाकर पृथ्वी को दानव-विहीन करने की पावन प्रतिज्ञा ली। महर्षि अगस्त्य ने प्रसन्न होकर श्री राम को विश्वकर्मा द्वारा निर्मित दिव्य वैष्णव धनुष और अक्षय तरकस भेंट किए।',
      'In the dense primeval expanse of Dandakaranya, Shri Ram spent ten years visiting hermitages. Witnessing the bones of slaughtered sages, he raised his arm in solemn vow to protect the innocent from demonic tyrants. Sage Agastya gifted him the divine bow of Vishnu, impenetrable armor, and inexhaustible quivers.',
      'दण्डकारण्ये दश वर्षाणि यावत् श्रीरामः न्यवसत्। ऋषीणाम् अस्थिसमूहं दृष्ट्वा राक्षसान् हन्तुं प्रतिज्ञां चकार। अगस्त्यमुनिः तस्मै वैष्णवधनुः अक्षयतूणीरौ च दत्तवान्।',
    ),
    details: [
      T(
        'महर्षि अगस्त्य ने ही श्री राम को दक्षिण में गोदावरी के तट पर पंचवटी में पर्णकुटी बनाकर रहने का निर्देश दिया।',
        'Sage Agastya guided Shri Ram to establish his subsequent forest base at Panchavati along the tranquil Godavari river.',
        'अगस्त्येन श्रीरामः पञ्चवट्यां गोदावरीतटे वासार्थम् आदिष्टः।',
      ),
    ],
    highlights: [
      T('पृथ्वी को दानव-मुक्त करने की प्रतिज्ञा', 'Vow to Protect the Sages', 'दानवमुक्तिप्रतिज्ञा'),
      T('दिव्य वैष्णव धनुष प्राप्ति', 'Receiving the Vishnu Bow', 'दिव्यधनुःप्राप्तिः'),
      T('पंचवटी प्रस्थान', 'Moving to Panchavati', 'पञ्चवटीप्रस्थानम्'),
    ],
  },
  {
    id: 'scene-06',
    num: '06',
    sanskritHeader: T('पञ्चवटी • जटायुबलिदानम्', 'Panchavati • The Turning of Destiny', 'पञ्चवटी • जटायुबलिदानम्'),
    title: T(
      'पंचवटी एवं गोदावरी — स्वर्णमृग, सीता हरण एवं जटायु का शौर्य',
      'Panchavati & Godavari — The Golden Deer, Abduction & Jatayu’s Sacrifice',
      'पञ्चवटी गोदावरी च — स्वर्णमृगः सीताहरणं जटायुबलिदानं च',
    ),
    subtitle: T(
      'नासिक में गोदावरी तट पर शूर्पणखा प्रसंग, खर-दूषण वध, मारीच का छल एवं जटायु का अमर आत्मोत्सर्ग',
      'The turning point of the epic: the deception of Maricha, Ravana’s abduction, and Jatayu’s heroic battle',
      'गोदावरीतटे स्वर्णमृगच्छलः सीताहरणं जटायोः मोक्षप्राप्तिः च',
    ),
    location: T('पंचवटी (नासिक), गोदावरी तट', 'Panchavati (Nasik), Godavari River', 'पञ्चवटी (नासिक), गोदावरीतटः'),
    atmosphere: 'sunset',
    image: '/images/journey/scene-06-panchavati.jpg',
    shloka: {
      text: T(
        '“गीधराजु निज परहित हेतु। तज्यो देह सुरपति सम केतु॥\nसोइ गति दई जो जाचत जोगा। जेहि न पावत मुनि अति रोगा॥”',
        '“For the sake of righteousness and another’s defense, the King of Vultures cast off his body, receiving the highest spiritual liberation from Ram’s own hands.”',
        '“गीधराजु निज परहित हेतु। तज्यो देह सुरपति सम केतु॥”',
      ),
      source: T('रामचरितमानस, अरण्यकाण्ड ३२', 'Ramcharitmanas, Aranya Kanda 32', 'रामचरितमानस'),
    },
    characters: [
      {
        name: T('जटायु', 'Jatayu', 'जटायुः'),
        epithet: T('शौर्य एवं धर्म-रक्षा के अमर प्रतीक', 'Heroic King of Birds', 'गृध्रराजः जटायुः'),
        description: T('सीता की रक्षा हेतु रावण से आकाश में युद्ध कर प्राणों की आहुति देने वाले।', 'Fought fearlessly in mid-air against Ravana to protect Sita.', 'धर्मरक्षकः जटायुः।'),
      },
      {
        name: T('मारीच (स्वर्णमृग)', 'Maricha', 'मारीचः'),
        epithet: T('मायावी दानव', 'Illusionist Demon', 'मायावी मारीचः'),
        description: T('कंचन मृग का रूप धरकर श्री राम को दूर ले जाने वाला छल-रूपी दानव।', 'Lured Ram away by taking the form of a golden deer.', 'स्वर्णमृगरूपधारी।'),
      },
    ],
    summary: T(
      'पंचवटी में शूर्पणखा के दुस्साहस और खर-दूषण के 14,000 राक्षसों के विनाश के बाद, रावण ने मारीच को स्वर्णमृग बनाकर भेजा। छलपूर्वक माता सीता का हरण करते समय वृद्ध पक्षीराज जटायु ने आकाश में रावण से भीषण संग्राम किया। श्री राम ने मरणासन्न जटायु को अपनी गोद में रखकर पिता के समान उनका अंतिम संस्कार किया और परम मोक्ष प्रदान किया।',
      'At Panchavati, after the defeat of Khara-Dushana’s armies, Ravana employed Maricha in the guise of a golden deer to lure Ram and Lakshman away. As Ravana abducted Mata Sita, the aging king of vultures, Jatayu, waged an epic mid-air battle. Shri Ram cradled the dying hero, performing his last rites as a son and granting him supreme Moksha.',
      'पञ्चवट्यां मारीचच्छलेन रावणः सीताम् अहन्। जटायुः आकाशे युद्धं कृत्वा प्राणान् अत्यजत्। श्रीरामेण तस्य पितृवत् अन्त्येष्टिक्रिया कृता मोक्षः च दत्तः।',
    ),
    details: [
      T(
        'जटायु ने ही अंतिम सांस लेते हुए श्री राम को बताया कि लंकापति रावण माता सीता को दक्षिण दिशा की ओर ले गया है।',
        'With his dying breath, Jatayu informed Shri Ram that Ravana, King of Lanka, had fled toward the southern horizon with Sita.',
        'जटायुः एव श्रीरामं रावणस्य दक्षिणदिशि गमनम् असूचयत्।',
      ),
    ],
    highlights: [
      T('स्वर्णमृग लीला', 'Golden Deer Episode', 'स्वर्णमृगलीला'),
      T('जटायु का अमर शौर्य', 'Jatayu’s Supreme Valor', 'जटायुशौर्यम्'),
      T('दक्षिण दिशा में खोज आरम्भ', 'Search Towards the South', 'दक्षिणदिशि अन्वेषणम्'),
    ],
  },
  {
    id: 'scene-07',
    num: '07',
    sanskritHeader: T('किष्किन्धा • शबरी-सुग्रीवमिलनम्', 'Kishkindha • Shabari & Hanuman Alliance', 'किष्किन्धा • शबरी-सुग्रीवमिलनम्'),
    title: T(
      'किष्किन्धा एवं पंपा सरोवर — शबरी के बेर व सुग्रीव-हनुमान मिलन',
      'Kishkindha & Pampa Lake — Shabari’s Devotion & The Hanuman Alliance',
      'किष्किन्धा पम्पासरोवरं च — शबरीभक्तिः हनुमन्मिलनं च',
    ),
    subtitle: T(
      'मतंग आश्रम में शबरी के जूठे बेर, ऋष्यमूक पर्वत पर विप्र वेष में हनुमान जी के दर्शन एवं सुग्रीव से अग्नि-साक्षी मित्रता',
      'Tasting Shabari’s berries, meeting Hanuman in disguise, and forging the sacred alliance with Sugriva',
      'शबर्याः फलानि भुक्त्वा ऋष्यमूकपर्वते हनुमता सुग्रीवेण च सह मैत्री',
    ),
    location: T('किष्किन्धा (हम्पी), पंपा सरोवर, ऋष्यमूक पर्वत', 'Kishkindha (Hampi), Pampa Lake, Rishyamukha', 'किष्किन्धा, पम्पासरोवरम्, ऋष्यमूकः'),
    atmosphere: 'sunset',
    image: '/images/journey/scene-07-kishkindha.jpg',
    shloka: {
      text: T(
        '“कह रघुपति सुनु भामिनि बाता। मानउँ एक भगति कर नाता॥\nजाति पांति कुल धर्म बड़ाई। धन बल परिजन गुन चतुराई॥\nभगति हीन नर सोहइ कैसा। बिनु जल बारिद देखिअ जैसा॥”',
        '“Shri Ram said: Listen O noble Shabari! I recognize only one relationship—that of pure devotion. Without devotion, all lineage and wealth are as empty as rainless clouds.”',
        '“मानउँ एक भगति कर नाता।”',
      ),
      source: T('रामचरितमानस, अरण्यकाण्ड ३५', 'Ramcharitmanas, Aranya Kanda 35', 'रामचरितमानस'),
    },
    characters: [
      {
        name: T('माता शबरी', 'Mata Shabari', 'माता शबरी'),
        epithet: T('अनन्य भक्ति की प्रतिमूर्ति', 'Icon of Unwavering Bhakti', 'अनन्यभक्ता शबरी'),
        description: T('वर्षों तक मतंग आश्रम में राह देखकर प्रभु को मीठे फल खिलाने वाली।', 'Waited decades to feed Shri Ram sweet tasted berries.', 'भक्तिमती तपस्विनी।'),
      },
      {
        name: T('हनुमान जी', 'Lord Hanuman', 'हनुमान्'),
        epithet: T('रुद्रावतार एवं परम सेवक', 'Embodiment of Devotion & Power', 'रामदूतः हनुमान्'),
        description: T('विप्र वेष में श्री राम के दर्शन कर सर्वस्व चरणों में समर्पित करने वाले।', 'Disguised as a Brahmin, recognized his eternal Lord.', 'महाबलवान् पवनपुत्रः।'),
      },
      {
        name: T('सुग्रीव', 'King Sugriva', 'सुग्रीवः'),
        epithet: T('वानरराज', 'King of the Vanaras', 'वानरराजः सुग्रीवः'),
        description: T('अग्नि के समक्ष श्री राम से मित्रता कर वानर सेना को सीता की खोज में लगाने वाले।', 'Formed a sacred pact before the holy fire.', 'मित्रधर्मपालकः।'),
      },
    ],
    summary: T(
      'माता सीता की खोज में भटकते हुए श्री राम मतंग आश्रम पहुंचे जहाँ वृद्ध तपस्विनी शबरी ने प्रेम से चख-चख कर मीठे बेर खिलाए। शबरी के निर्देश पर ऋष्यमूक पर्वत पहुंचने पर हनुमान जी ने विप्र वेष में श्री राम को पहचाना और अपने कंधों पर बैठाकर सुग्रीव से मिलाया। अग्नि को साक्षी मानकर राम और सुग्रीव के मध्य मित्रता हुई।',
      'Wandering in search of Sita, Shri Ram reached Pampa Lake where the aged ascetic Shabari served him sweet forest berries with boundless love. She directed him to Rishyamukha Hill, where Lord Hanuman met Ram disguised as a Brahmin. Recognizing his master, Hanuman united Ram with Sugriva before the sacred fire.',
      'पम्पासरोवरे शबर्याः भक्तानि फलानि भुक्त्वा श्रीरामः ऋष्यमूकं गतः। तत्र हनुमता सह मिलनं सुग्रीवेण सह च अग्निसाक्षिकमैत्री अभवत्।',
    ),
    details: [
      T(
        'सुग्रीव को न्याय दिलाकर किष्किन्धा का राजा बनाने के बाद, वानर वीरों को माता सीता की खोज में चारों दिशाओं में भेजा गया।',
        'After restoring the throne of Kishkindha to Sugriva, vast Vanara scout legions were dispatched in all four directions to find Mata Sita.',
        'सुग्रीवाय राज्यं दत्त्वा वानरसेना चतसृषु दिक्षु सीतान्वेषणाय प्रेषिता।',
      ),
    ],
    highlights: [
      T('शबरी की नवधा भक्ति', 'Shabari’s Devotion', 'शबरीभक्तिः'),
      T('हनुमान जी का प्रथम मिलन', 'First Meeting with Hanuman', 'हनुमद्दर्शनम्'),
      T('चारों दिशाओं में वानर खोज दल', 'Vanara Search Across 4 Directions', 'दिक्षु सीतान्वेषणम्'),
    ],
  },
  {
    id: 'scene-08',
    num: '08',
    sanskritHeader: T('रामेश्वरम् • सेतुबन्धनम्', 'Rameshwaram • The Ocean & Ram Setu', 'रामेश्वरम् • सेतुबन्धनम्'),
    title: T(
      'रामेश्वरम एवं रामसेतु — महासागर पर पावन सेतु निर्माण',
      'Rameshwaram & Ram Setu — The Floating Bridge of Faith Across the Ocean',
      'रामेश्वरम् रामसेतुः च — महासागरे दिव्यसेतुनिर्माणम्',
    ),
    subtitle: T(
      'शिव ज्योतिर्लिंग की प्रतिष्ठा, समुद्र देव की याचना एवं नल-नील द्वारा शिलाओं पर ‘राम’ नाम लिखकर सेतु निर्माण',
      'Consecrating the Shiva Jyotirlinga and constructing the 100-yojana floating stone bridge with the sacred name of RAM',
      'शिवलिङ्गप्रतिष्ठापनं नलनीलाभ्यां पाषाणैः रामसेतुनिर्माणं च',
    ),
    location: T('रामेश्वरम, धनुषकोटि, रामसेतु (मन्नार की खाड़ी)', 'Rameshwaram, Dhanushkodi, Ram Setu', 'रामेश्वरम्, धनुष्कोटिः, सेतुबन्धः'),
    atmosphere: 'night',
    image: '/images/journey/scene-08-rameshwaram.jpg',
    shloka: {
      text: T(
        '“करिहहिं जे सेतु बंधु तुम्हारा। तिन कहँ त्रिभुवन यश अपारा॥\nलिंग थापि विधिवत करि पूजा। शिव समान प्रिय मोहि न दूजा॥”',
        '“Those who revere the sacred bridge and the Jyotirlinga established here shall be blessed across the three worlds; none is dearer to me than Lord Shiva.”',
        '“शिव समान प्रिय मोहि न दूजा।”',
      ),
      source: T('रामचरितमानस, लंकाकाण्ड २', 'Ramcharitmanas, Lanka Kanda 2', 'रामचरितमानस'),
    },
    characters: [
      {
        name: T('नल एवं नील', 'Nala & Neela', 'नल-नीलौ'),
        epithet: T('विश्वकर्मा-पुत्र एवं दिव्य शिल्पी', 'Divine Architects & Engineers', 'दिव्यशिल्पिनौ'),
        description: T('जिनके स्पर्श से भारी पाषाण भी समुद्र के जल पर तैरने लगे।', 'Under whose blessed hands heavy rocks floated on water.', 'सेतुनिर्माणकर्तारौ।'),
      },
      {
        name: T('समुद्र देव', 'Samudra Deva', 'समुद्रदेवः'),
        epithet: T('वरुण / सागर अधिपति', 'Lord of the Oceans', 'सागराधिपतिः'),
        description: T('जिन्होंने प्रकट होकर नल-नील द्वारा सेतु निर्माण का मार्ग सुझाया।', 'Yielded before Ram’s divine arrow, offering passage.', 'शरणागतः समुद्रः।'),
      },
    ],
    summary: T(
      'दक्षिण के छोर पर पहुंचकर श्री राम ने बालू से पार्थिव शिव ज्योतिर्लिंग की स्थापना कर भगवान् शिव की पूजा की। इसके उपरांत जब समुद्र ने प्रार्थना के बाद मार्ग सुझाया, तो वानर शिल्पी नल और नील ने विशाल पर्वत शिलाओं पर ‘राम’ नाम लिखकर समुद्र में डाला। वे सभी शिलाएं जल पर तैरने लगीं और पांच दिनों में 100 योजन लंबा भव्य रामसेतु बनकर तैयार हो गया।',
      'Reaching the southern ocean shore, Shri Ram consecrated the Shiva Jyotirlinga with ocean sands. Guided by the ocean deity, divine architects Nala and Neela inscribed the holy name of RAM on massive boulders, causing them to float. In five miraculous days, a 100-yojana floating bridge bridged India to Lanka.',
      'दक्षिणसमुद्रतीरे श्रीरामेण शिवलिङ्गं प्रतिष्ठापितम्। नलनीलाभ्यां रामनामोल्लिखिताः पाषाणाः सागरे प्लविताः, पञ्चसु दिनेषु सेतुः निर्मितः।',
    ),
    details: [
      T(
        'विभीषण ने रावण का त्याग कर समुद्र तट पर श्री राम की शरण ली, जिन्हें प्रभु ने तुरंत लंका का भावी राजा घोषित कर अभयदान दिया।',
        'Vibhishana abandoned Ravana and surrendered at Ram’s feet, where he was immediately granted refuge and declared the future King of Lanka.',
        'विभीषणाय श्रीरामेण अभयदानं दत्तं लङ्काराज्यं च प्रतिज्ञातम्।',
      ),
    ],
    highlights: [
      T('रामेश्वरम ज्योतिर्लिंग प्रतिष्ठा', 'Shiva Jyotirlinga Consecration', 'शिवलिङ्गप्रतिष्ठा'),
      T('पाषाणों पर राम नाम', 'Floating Stones with RAM Name', 'रामनामपाषाणाः'),
      T('विभीषण शरणागति', 'Vibhishana’s Refuge', 'विभीषणशरणागतिः'),
    ],
  },
  {
    id: 'scene-09',
    num: '09',
    sanskritHeader: T('लङ्काविजयः • रामराज्यम्', 'Lanka Victory & Return to Ayodhya', 'लङ्काविजयः • रामराज्यम्'),
    title: T(
      'धर्म की विजय एवं अयोध्या प्रत्यावर्तन — राम राज्य की स्थापना',
      'The Triumph of Dharma & The Return — Dawn of Ram Rajya',
      'धर्मस्य विजयः अयोध्याप्रत्यावर्तनं च — रामराज्यस्य स्थापना',
    ),
    subtitle: T(
      'रावण का संहार, विभीषण का राज्याभिषेक, पुष्पक विमान से 14 वर्ष बाद अयोध्या वापसी एवं भव्य राज्याभिषेक',
      'The fall of Ravana, reunion with Sita, aerial return across the forest path on Pushpaka Vimana, and the golden coronation',
      'रावणवधः सीतोद्धारः पुष्पकविमानेन प्रत्यावर्तनं च',
    ),
    location: T('लङ्का, अशोक वाटिका एवं अयोध्या धाम', 'Lanka, Ashoka Vatika & Ayodhya Dham', 'लङ्का, अशोकवाटिका, अयोध्याधाम'),
    atmosphere: 'divine-dawn',
    image: '/images/journey/scene-09-ayodhya-return.jpg',
    shloka: {
      text: T(
        '“दैहिक दैविक भौतिक तापा। राम राज नहिं काहुहि ब्यापा॥\nसब नर करहिं परस्पर प्रीती। चलहिं स्वधर्म निरत श्रुति नीती॥”',
        '“In the reign of Ram, neither physical, spiritual, nor cosmic afflictions troubled any being; all lived in mutual harmony, righteousness, and eternal peace.”',
        '“राम राज नहिं काहुहि ब्यापा।”',
      ),
      source: T('रामचरितमानस, उत्तरकाण्ड २०', 'Ramcharitmanas, Uttara Kanda 20', 'रामचरितमानस'),
    },
    characters: [
      {
        name: T('विभीषण', 'Vibhishana', 'विभीषणः'),
        epithet: T('धर्मनिष्ठ लंकापति', 'Righteous King of Lanka', 'धर्मनिष्ठः विभीषणः'),
        description: T('जिन्हें श्री राम ने लंका का नया न्यायप्रिय शासक बनाया।', 'Crowned the noble and just ruler of Lanka.', 'लङ्काधिपतिः।'),
      },
      {
        name: T('गुरु वशिष्ठ', 'Guru Vashishta', 'गुरुवसिष्ठः'),
        epithet: T('कुलगुरु', 'Supreme Royal Preceptor', 'कुलगुरुः'),
        description: T('जिन्होंने अयोध्या में श्री राम और माता सीता का भव्य राज्याभिषेक किया।', 'Performed the divine coronation in Ayodhya.', 'राज्याभिषेककर्ता।'),
      },
    ],
    summary: T(
      'लंका के धर्म-युद्ध में श्री राम ने ब्रह्मास्त्र द्वारा रावण का वध कर धर्म की स्थापना की। विभीषण का राज्याभिषेक कर माता सीता को ससम्मान मुक्त कराया। चौदह वर्ष की अवधि पूर्ण होते ही श्री राम, सीता, लक्ष्मण, सुग्रीव और विभीषण सहित पुष्पक विमान पर सवार होकर उसी वनवास मार्ग से अयोध्या लौटे। अयोध्या में उनका भव्य स्वागत हुआ और राम राज्य का पावन युग आरम्भ हुआ।',
      'In the historic Dharma Yuddha, Shri Ram eliminated Ravana with the Brahmastra, restoring universal righteousness. Crowning Vibhishana as King, he reunited with Mata Sita. Boarding the celestial Pushpaka Vimana, they retraced the fourteen-year forest route back to Ayodhya, where a joyous nation celebrated the dawn of Ram Rajya.',
      'लङ्कायुद्धे रावणं हत्वा श्रीरामेण धर्मस्य प्रतिष्ठा कृता। पुष्पकविमानेन अयोध्यां प्रत्यागत्य भव्यराज्याभिषेकोऽभवत् रामराज्यं च प्रवृत्तम्।',
    ),
    details: [
      T(
        'पुष्पक विमान से लौटते हुए श्री राम ने आकाश से माता सीता को 14 वर्ष के वनवास के प्रत्येक पावन स्थल—सेतु, किष्किन्धा, पंचवटी, चित्रकूट, प्रयाग और शृंगवेरपुर के दर्शन कराए।',
        'Gliding aboard the Pushpaka Vimana, Shri Ram pointed out each sacred waypoint of their 14-year odyssey from the sky to Mata Sita.',
        'पुष्पकविमानात् श्रीरामेण सीतायै सर्वेषां वनवासस्थलानां दर्शनं कारितम्।',
      ),
      T(
        'दीपावली के पावन पर्व पर अयोध्या में असंख्य दीप प्रज्वलित किए गए और गुरु वशिष्ठ द्वारा श्री राम का राज्याभिषेक हुआ।',
        'On the festival of Deepavali, Ayodhya illuminated with millions of oil lamps as Guru Vashishta crowned Shri Ram the rightful King of Ayodhya.',
        'अयोध्यायां दीपोत्सवे गुरुवसिष्ठेन श्रीरामस्य राज्याभिषेकः कृतः।',
      ),
    ],
    highlights: [
      T('धर्म की अंतिम विजय', 'Victory of Righteousness', 'धर्मविजयः'),
      T('पुष्पक विमान से यात्रा', 'Pushpaka Vimana Journey', 'पुष्पकविमानप्रत्यावर्तनम्'),
      T('राम राज्य की स्थापना', 'Dawn of Ram Rajya', 'रामराज्यस्थापना'),
    ],
  },
]
