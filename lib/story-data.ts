import type { LangText } from '@/components/language-provider'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

export interface StoryCharacter {
  name: LangText
  role: LangText
}

export interface StoryQuote {
  text: LangText
  source: LangText
}

export interface StoryStep {
  id: number
  slug: string
  stepNumber: string
  kicker: LangText
  title: LangText
  subtitle: LangText
  location: LangText
  image: string
  quote?: StoryQuote
  characters: StoryCharacter[]
  paragraphs: LangText[]
  keyThemes: LangText[]
  isCinematicSpecial?: boolean
}

export const storySteps: StoryStep[] = [
  {
    id: 1,
    slug: 'ayodhya-splendor',
    stepNumber: '01',
    kicker: T('अध्याय 01 • प्रारम्भ', 'Chapter 01 • The Beginning', 'अध्यायः ०१ • आरम्भः'),
    title: T(
      'अयोध्या धाम एवं इक्ष्वाकु वंश का वैभव',
      'The Splendor of Ayodhya & The Ikshvaku Lineage',
      'अयोध्याधाम इक्ष्वाकुवंशस्य च वैभवम्',
    ),
    subtitle: T(
      'सरयू के पावन तट पर मर्यादा और धर्म की शाश्वत नगरी',
      'The eternal city of righteousness on the sacred banks of Sarayu',
      'सरय्वाः पावनतटे धर्मस्य मर्यादायाः च शाश्वतनगरी',
    ),
    location: T('अयोध्या धाम, सरयू तट, कनक भवन', 'Ayodhya Dham, Sarayu Banks, Kanak Bhavan', 'अयोध्याधाम, सरयूतटः, कनकभवनम्'),
    image: '/images/story/ayodhya-palace.jpg',
    quote: {
      text: T(
        '“अवधपुरी अति रुचिर बनाई। देवन्ह सुमन बृष्टि झरि लाई॥”',
        '“Ayodhya was adorned in divine splendor, as celestials showered fragrant blossoms from the heavens.”',
        '“अयोध्या नगरी रम्या सर्वकल्याणभूषिता। इक्ष्वाकुवंशतिलकैः पालिता धर्मतत्परैः॥”',
      ),
      source: T('रामचरितमानस / वाल्मीकि रामायण', 'Ramcharitmanas / Valmiki Ramayana', 'रामचरितमानस / वाल्मीकिरामायणम्'),
    },
    characters: [
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('मर्यादा पुरुषोत्तम', 'Embodiment of Dharma', 'मर्यादापुरुषोत्तमः') },
      { name: T('माता सीता', 'Mata Sita', 'माता सीता'), role: T('जनकनन्दिनी', 'Daughter of Janaka', 'जनकनन्दिनी') },
      { name: T('महाराज दशरथ', 'King Dasharath', 'महाराजदशरथः'), role: T('अयोध्याधिपति', 'Ruler of Ayodhya', 'अयोध्याधिपतिः') },
      { name: T('गुरु वशिष्ठ', 'Guru Vashishta', 'गुरुवसिष्ठः'), role: T('कुलगुरु', 'Royal Sage & Preceptor', 'कुलगुरुः') },
    ],
    paragraphs: [
      T(
        'पौराणिक एवं ऐतिहासिक विवरणों के अनुसार, महाप्रलय के उपरांत मनु ने सरयू नदी के पावन तट पर अयोध्या की स्थापना की और अपने ज्येष्ठ पुत्र इक्ष्वाकु को राज्य सौंपा। सूर्यवंश के प्रतापी राजाओं ने इस पावन नगरी को धर्म, न्याय और सत्य का केंद्र बनाया। महाराज दशरथ के शासनकाल में अयोध्या समृद्धि और अध्यात्म के सर्वोच्च शिखर पर थी।',
        'According to ancient historical and scriptural accounts, following the great deluge, Manu founded Ayodhya on the sacred banks of the Sarayu River and entrusted it to his eldest son, Ikshvaku. The illustrious kings of the Solar Dynasty made this holy city a lighthouse of truth, virtue, and righteous governance under King Dasharath.',
        'पौराणिकविवरणानुसारं महाप्रलयादनन्तरं मनुना सरयूतटे अयोध्यायाः स्थापना कृता, ज्येष्ठपुत्राय इक्ष्वाकवे च राज्यं समर्पितम्। इक्ष्वाकुवंशस्य धर्मनिष्ठैः राजभिः एषा पावननगरी सत्यस्य न्यायस्य च परमं केन्द्रं विहिता।',
      ),
      T(
        'चारों राजकुमारों के शुभ विवाह के उपरांत, माता कैकेयी द्वारा उपहार स्वरूप दिए गए कनक भवन में श्री राम और माता सीता ने बारह वर्षों तक परम सुख, शांति और मर्यादापूर्वक निवास किया। अयोध्या की प्रजा श्री राम के सदगुणों, शील और अगाध प्रेम के कारण उन्हें अपने प्राणों से भी अधिक प्रिय मानती थी।',
        'Following the divine marriage of the four princes, Shri Ram and Mata Sita resided in joyful grace at the Kanak Bhavan—gifted by Queen Kaikeyi—spending twelve harmonious years. The citizens of Ayodhya cherished Shri Ram more than their own lives for his boundless compassion, nobility, and wisdom.',
        'चतुर्णां राजकुमाराणां विवाहोपरान्तं माता कैकेयीदत्ते कनकभवने श्रीरामः सीता च द्वादश वर्षाणि यावत् धर्मपूर्वकं न्यवसताम्। अयोध्यावासिनः श्रीरामं सर्वगुणसम्पन्नं मत्वा आत्मवत् अस्नेहयन्।',
      ),
    ],
    keyThemes: [T('सूर्यवंश परम्परा', 'Solar Dynasty Legacy', 'सूर्यवंशपरम्परा'), T('प्रजा-प्रेम', 'King and Subjects', 'प्रजाप्रेम'), T('कनक भवन निवास', 'Kanak Bhavan Years', 'कनकभवनिवासः')],
  },
  {
    id: 2,
    slug: 'kaikeyi-boon',
    stepNumber: '02',
    kicker: T('अध्याय 02 • कुचक्र', 'Chapter 02 • The Turn of Fate', 'अध्यायः ०२ • दैवविधानम्'),
    title: T(
      'मन्थरा का कुचक्र एवं कैकेयी के दो वरदान',
      'Manthara’s Poison & The Two Unforgiving Boons',
      'मन्थरायाः कुमन्त्रणा कैकेय्याः वरद्वयं च',
    ),
    subtitle: T(
      'कोपभवन में काल का अंधकार और महाराज दशरथ का दारुण संताप',
      'The darkness of destiny in the chamber of sorrow and the agony of Dasharath',
      'कोपभवने दैवप्रकोपः दशरथस्य दारुणसन्तापः च',
    ),
    location: T('अयोध्या राजमहल, कोप भवन', 'Ayodhya Palace, Chamber of Sorrow', 'अयोध्यानृपप्रासादः, कोपभवनम्'),
    image: '/images/story/kaikeyi-boon.jpg',
    quote: {
      text: T(
        '“अञ्जलिं कुर्मि कैकेयि ! पादौ चापि स्पृशामि ते। रामस्य न गमो भूयाद् वनं पापविमोचनम्॥”',
        '“I fold my hands before you, Kaikeyi, and touch your feet! Let not my virtuous Ram be cast away into the harsh forests!”',
        '“अञ्जलिं कुर्मि कैकेयि पादौ चापि स्पृशामि ते। रामस्य न गमो भूयाद् वनं पापविमोचनम्॥”',
      ),
      source: T('वाल्मीकि रामायण, अयोध्याकाण्ड १२.२८', 'Valmiki Ramayana, Ayodhya Kanda 12.28', 'वाल्मीकिरामायणम्, अयोध्याकाण्डम् १२.२८'),
    },
    characters: [
      { name: T('रानी कैकेयी', 'Queen Kaikeyi', 'राज्ञी कैकेयी'), role: T('वरदान माँगने वाली', 'Demander of Boons', 'वरयाचिका') },
      { name: T('मन्थरा', 'Manthara', 'मन्थरा'), role: T('कुमति दासी', 'The Instigating Handmaid', 'कुमतिदासी') },
      { name: T('महाराज दशरथ', 'King Dasharath', 'महाराजदशरथः'), role: T('सत्यप्रतिज्ञ सम्राट', 'The Bound Emperor', 'सत्यप्रतिज्ञसम्राट्') },
    ],
    paragraphs: [
      T(
        'जब महाराज दशरथ ने श्री राम के युवराज्याभिषेक की घोषणा की, तो संपूर्ण अयोध्या में आनंदोत्सव छा गया। किंतु देवकार्य और काल की प्रेरणा से दासी मन्थरा ने रानी कैकेयी की बुद्धि को संकीर्ण स्वार्थ और भय से विषाक्त कर दिया। उसने कैकेयी को स्मरण कराया कि देवासुर संग्राम के समय महाराज ने उन्हें दो वरदान देने का वचन दिया था।',
        'When King Dasharath joyfully announced the royal coronation of Shri Ram, the entire city erupted in celebration. However, steered by the wheels of cosmic destiny, the hunchbacked maid Manthara poisoned Queen Kaikeyi’s mind with fear and envy, reminding her of the two unfulfilled boons promised by the King during the ancient celestial wars.',
        'यदा महाराजदशरथेन श्रीरामस्य राज्याभिषेकः उद्घोषितः, तदा सर्वत्र आनन्दोत्सवः प्रसृतः। किन्तु मन्थरया कैकेय्याः मतिः दूषिता। सा देवासुरसङ्ग्रामे राज्ञा दत्तान् द्वौ वरौ स्मारितवती।',
      ),
      T(
        'क्रोध और मोह के वशीभूत होकर कैकेयी कोपभवन में भूमि पर लेट गईं। जब महाराज दशरथ वहाँ पहुँचे, तो कैकेयी ने अपने दो कठोर वरदान माँगे: प्रथम वरदान से भरत का राज्याभिषेक और द्वितीय वरदान से श्री राम को चौदह वर्षों का दण्डकारण्य वनवास। यह सुनते ही सत्यनिष्ठ महाराज दशरथ वज्राहत होकर मूर्च्छित हो गए।',
        'Overcome by delusion, Kaikeyi withdrew to the chamber of sorrow. When King Dasharath arrived to comfort her, she relentlessly claimed her boons: the royal throne for Bharat, and fourteen years of harsh forest exile in Dandakaranya for Shri Ram. Bound by truth and sacred honor, the aged Emperor collapsed in profound grief.',
        'कैकेयी कोपभवनं गत्वा भूमौ अशेत। महाराजस्य आगमने सा द्वौ वरौ अयाचत—भरतस्य राज्याभिषेकः, श्रीरामस्य च चतुर्दश वर्षाणि दण्डकारण्यवनवासः। एतत् श्रुत्वा महाराजः मूर्च्छितः अभवत्।',
      ),
    ],
    keyThemes: [T('सत्य की प्रतिज्ञा', 'Vow of Truth', 'सत्यप्रतिज्ञा'), T('मन्थरा का षड्यंत्र', 'Manthara’s Scheme', 'मन्थराकुचक्रम्'), T('महाराज का शोक', 'Emperor’s Grief', 'सम्राजः शोकः')],
  },
  {
    id: 3,
    slug: 'ram-accepts-vanvas',
    stepNumber: '03',
    kicker: T('अध्याय 03 • मर्यादा', 'Chapter 03 • Supreme Duty', 'अध्यायः ०३ • धर्मनिष्ठा'),
    title: T(
      'श्रीराम द्वारा सहर्ष वनवास स्वीकार',
      'Shri Ram Accepts the Forest Exile with Equanimity',
      'श्रीरामेण सहर्षं वनवासस्वीकारः',
    ),
    subtitle: T(
      'पिता के सत्य की रक्षा हेतु राजपाट का क्षणार्ध में तृणवत त्याग',
      'Renouncing the grand kingdom in an instant to preserve a father’s truth',
      'पितुः सत्यरक्षार्थं राज्यस्य तृणवत् परित्यागः',
    ),
    location: T('महाराज दशरथ का कक्ष, अयोध्या', 'King Dasharath’s Chamber, Ayodhya', 'दशरथकक्षः, अयोध्या'),
    image: '/images/overview-ram.png',
    quote: {
      text: T(
        '“धर्मो हि परमो लोके धर्मे सत्यं प्रतिष्ठितम्। पितुर्वचनमव्यग्रं करिष्येऽहं न संशयः॥”',
        '“Dharma is supreme in this world, and in Dharma alone is truth established. Without hesitation, I shall fulfill my father’s sacred word.”',
        '“धर्मो हि परमो लोके धर्मे सत्यं प्रतिष्ठितम्। धर्मसंश्रितमेतच्च पितुर्वचनमुत्तमम्॥”',
      ),
      source: T('वाल्मीकि रामायण, अयोध्याकाण्ड २१.४१', 'Valmiki Ramayana, Ayodhya Kanda 21.41', 'वाल्मीकिरामायणम्, अयोध्याकाण्डम् २१.४१'),
    },
    characters: [
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('धर्म-मूर्ति', 'Embodiment of Righteousness', 'धर्ममूर्तिः') },
      { name: T('रानी कैकेयी', 'Queen Kaikeyi', 'राज्ञी कैकेयी'), role: T('आज्ञादात्री माता', 'Stepmother Delivering the Decree', 'आज्ञादात्री') },
      { name: T('महाराज दशरथ', 'King Dasharath', 'महाराजदशरथः'), role: T('मूक शोकाकुल पिता', 'The Silently Weeping Father', 'शोकाकुलपिता') },
    ],
    paragraphs: [
      T(
        'जब श्री राम प्रात:काल पिता के दर्शन हेतु पधारे, तो उन्होंने महाराज दशरथ को अश्रु बहाते और भूमि पर अचेत देखा। कैकेयी ने श्री राम को राजा के दिए वचनों और वनवास की आज्ञा के विषय में बताया। श्री राम के मुखमंडल पर किंचित् मात्र भी विषाद या क्षोभ नहीं था; उल्टे उनके मुख पर अलौकिक तेज और सौम्य मुस्कान खिल उठी।',
        'When Shri Ram entered the chamber at dawn to pay homage to his father, he found the Emperor broken and weeping upon the floor. Queen Kaikeyi disclosed the King’s solemn promise and the decree of fourteen years exile. Not a single trace of sorrow or anger touched Shri Ram’s radiant countenance; instead, he smiled with transcendent peace.',
        'यदा श्रीरामः प्रभाते पितरं द्रष्टुम् आगतः, तदा स राजानं भूमौ विलपन्तम् अपश्यत्। कैकेयी तस्मै वनवासस्य आज्ञाम् अकथयत्। श्रीरामस्य मुखे न कोऽपि विषादः आसीत्, अपि तु शान्तं स्मितम् एव शोभते स्म।',
      ),
      T(
        'श्री राम ने हाथ जोड़कर कहा: “हे माते! भरत मेरा प्रिय अनुज है, यदि उसे राज्य मिलता है और पिताजी के सत्य की रक्षा होती है, तो इससे बढ़कर मेरा कोई अहोभाग्य नहीं। मैं आज ही जटा-चीर धारण कर दण्डकारण्य प्रस्थान करूँगा।” श्री राम के इस निःस्वार्थ त्याग ने सिद्ध कर दिया कि वे राज्य के नहीं, धर्म के सम्राट हैं।',
        'Folding his hands in reverence, Shri Ram stated: “O Mother! Bharat is my dearest brother. If the kingdom goes to him and my father’s sacred word is upheld, there is no greater blessing for me. I shall don hermit robes this very day and depart for Dandakaranya.” With this selfless grace, Ram proved that he was the emperor of righteousness.',
        'श्रीरामः सविनयं निवेदयामास: “मातः! भरतः मम प्रियः भ्राता। तस्मै राज्यं दीयताम्, पितुः च वचनं पाल्यताम्। अहम् अद्यैव दण्डकारण्यं गमिष्यामि।” अनेन त्यागेन श्रीरामः धर्मसम्राट् इति सिद्धम्।',
      ),
    ],
    keyThemes: [T('स्थितप्रज्ञता', 'Equanimity of Soul', 'स्थितप्रज्ञता'), T('पितृ-भक्ति', 'Devotion to Parents', 'पितृभक्तिः'), T('निःस्वार्थ त्याग', 'Selfless Renunciation', 'निःस्वार्थत्यागः')],
  },
  {
    id: 4,
    slug: 'kaushalya-farewell',
    stepNumber: '04',
    kicker: T('अध्याय 04 • मातृ-संवाद', 'Chapter 04 • Mother’s Blessing', 'अध्यायः ०४ • मातृसंवादः'),
    title: T(
      'माता कौशल्या से संवाद एवं मातृ-आशीर्वाद',
      'Dialogue with Mata Kaushalya & Her Eternal Blessing',
      'माता कौशल्यासंवादः मातृदीक्षा च',
    ),
    subtitle: T(
      'शोक के महासागर में धर्म के अटल स्तम्भ बन माता को ढाढ़स बंधाना',
      'Consoling an agonized mother with supreme spiritual wisdom and fortitude',
      'शोकार्तायाः मातुः सान्त्वनं धर्मोपदेशः च',
    ),
    location: T('कौशल्या भवन, अयोध्या', 'Kaushalya Bhavan, Ayodhya', 'कौशल्याभवनम्, अयोध्या'),
    image: '/images/hero-main.png',
    quote: {
      text: T(
        '“यं पालयसि धर्मं त्वं धृत्या च नियमेन च। स वै राघवशार्दूल धर्मस्त्वामभिरक्षतु॥”',
        '“The eternal Dharma which you protect with unwavering fortitude and discipline—that very Dharma shall protect you everywhere, O jewel of the Raghus!”',
        '“यं पालयसि धर्मं त्वं धृत्या च नियमेन च। स वै राघवशार्दूल धर्मस्त्वामभिरक्षतु॥”',
      ),
      source: T('वाल्मीकि रामायण, अयोध्याकाण्ड २५.३', 'Valmiki Ramayana, Ayodhya Kanda 25.3', 'वाल्मीकिरामायणम्, अयोध्याकाण्डम् २५.३'),
    },
    characters: [
      { name: T('माता कौशल्या', 'Mata Kaushalya', 'माता कौशल्या'), role: T('वात्सल्यमयी माता', 'The Grieving Queen Mother', 'वात्सल्यमयी माता') },
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('धर्मरक्षक पुत्र', 'The Dutiful Son', 'धर्मरक्षकपुत्रः') },
    ],
    paragraphs: [
      T(
        'कैकेयी के भवन से निकलकर श्री राम सीधे अपनी जन्मदात्री माता कौशल्या के भवन पहुँचे, जो अपने पुत्र के राज्याभिषेक की प्रसन्नता में देव-पूजन और दान-पुण्य में संलग्न थीं। जब श्री राम ने उन्हें चौदह वर्ष के वनवास का समाचार दिया, तो माता कौशल्या का हृदय विदीर्ण हो गया और वे मूर्च्छित होकर गिर पड़ीं।',
        'Leaving Kaikeyi’s palace, Shri Ram walked directly to his birth mother, Queen Kaushalya, who was joyously immersed in Vedic prayers and charity for her son’s coronation. When Ram gently broke the news of his fourteen-year exile, her motherly heart was shattered in unimaginable grief.',
        'श्रीरामः स्वमातुः कौशल्यायाः भवनं जगाम, या पुत्रस्य अभिषेकोत्सवाय देवपूजायां रता आसीत्। यदा रामः वनवासवार्ताम् अश्रावयत्, तदा कौशल्या हाहाकारं कुर्वती भूमौ न्यपतत्।',
      ),
      T(
        'श्री राम ने माता के चरण स्पर्श कर उन्हें सांत्वना दी: “माते! समय और दैव का विधान अटल है। पिताजी वृद्ध हैं और शोक में डूबे हैं, इस समय उन्हें आपके संबल की सर्वाधिक आवश्यकता है।” माता कौशल्या ने पुत्र के धर्म-दृढ़ निश्चय को देखकर अश्रुपूर्ण नेत्रों से आशीर्वाद दिया कि जिस धर्म का वे पालन कर रहे हैं, वही वन में उनकी रक्षा करेगा।',
        'Ram gently touched her feet and comforted her: “O Mother! The cosmic order of Dharma and time is immutable. Father is old and broken; he needs your care and strength now more than ever.” Realizing her son’s unyielding dedication to truth, Kaushalya blessed him, praying that the very Dharma he upholds will be his shield in the wilderness.',
        'श्रीरामः मातरं सान्त्वयन् उवाच: “मातः! पितुः सेवा एव अस्माकं परमः धर्मः।” कौशल्या पुत्रस्य धर्मनिष्ठां दृष्ट्वा अश्रुमुखेन मङ्गलाशीर्वादं प्रादात्।',
      ),
    ],
    keyThemes: [T('मातृ-वात्सल्य', 'Maternal Love', 'मातृवात्सल्यम्'), T('धर्म-रक्षा', 'Protection through Dharma', 'धर्मरक्षा'), T('कर्तव्य-बोध', 'Clarity of Purpose', 'कर्तव्यबोधः')],
  },
  {
    id: 5,
    slug: 'sita-resolve',
    stepNumber: '05',
    kicker: T('अध्याय 05 • सहधर्मिणी', 'Chapter 05 • The Sacred Companion', 'अध्यायः ०५ • सहधर्मिणी'),
    title: T(
      'माता सीता का अडिग संकल्प एवं वन-गमन हठ',
      'Mata Sita’s Unshakable Resolve to Follow Shri Ram',
      'माता सीतायाः दृढसङ्कल्पः वनगमनहठः च',
    ),
    subtitle: T(
      '“जहँ राम, तहँ अयोध्या” — राजसुख त्याग कर कंटकाकीर्ण पथ पर चलने का प्रण',
      '“Where Ram is, there lies Ayodhya” — Choosing thorns over palace gold',
      '“यत्र रामः तत्र अयोध्या” — राजप्रासादं त्यक्त्वा वने गमनसङ्कल्पः',
    ),
    location: T('कनक भवन, अयोध्या', 'Kanak Bhavan, Ayodhya', 'कनकभवनम्, अयोध्या'),
    image: '/images/ayodhya.png',
    quote: {
      text: T(
        '“छाया हि भानुमिव ते पदौ नित्यमनुव्रता। न विना त्वयि जीवेयं क्षणं वापि रघूत्तम॥”',
        '“As the shadow never parts from the sun, my soul shall forever follow your footsteps. Without you, I cannot survive even a breath, O best of Raghus!”',
        '“छाया हि भानुमिव ते पदौ नित्यमनुव्रता। दीना त्वामनुगच्छामि मा मां त्यागीः सुव्रत॥”',
      ),
      source: T('वाल्मीकि रामायण, अयोध्याकाण्ड २९.२१', 'Valmiki Ramayana, Ayodhya Kanda 29.21', 'वाल्मीकिरामायणम्, अयोध्याकाण्डम् २९.२१'),
    },
    characters: [
      { name: T('माता सीता', 'Mata Sita', 'माता सीता'), role: T('पतिव्रता सहधर्मिणी', 'The Devoted Consort', 'पतिव्रता सहधर्मिणी') },
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('रघुकुल तिलक', 'Protective Lord', 'रघुकुलतिलकः') },
    ],
    paragraphs: [
      T(
        'जब श्री राम ने माता सीता को वन की भयानकता, हिंसक पशुओं, कंटीले मार्गों और कठोर ऋतुओं का वर्णन करते हुए अयोध्या में ही रहने और सासु-ससुर की सेवा करने का परामर्श दिया, तो वैदेही सीता ने विनम्रता किंतु दृढ़ता से उसे अस्वीकार कर दिया। उन्होंने कहा कि पति के बिना स्वर्ग भी नरक के समान है और पति के साथ वन ही अयोध्या है।',
        'When Shri Ram described the grave perils of the forest—the wild beasts, thorns, scorching heat, and venomous serpents—urging Sita to stay comfortably in Ayodhya to attend to the elders, Janaki firmly rejected the idea. She declared that heaven without her beloved is infernal, whereas the darkest forest with Ram is paradise itself.',
        'श्रीरामः वनस्य कष्टानि वर्णयन् सीतां नगरे स्थातुम् अकथयत्। किन्तु सीता दृढतया अवदत्: “भवता विना स्वर्गोऽपि मया न रोचते, भवता सह वनमेव मम अयोध्या।”',
      ),
      T(
        'सीता जी ने भावपूर्ण तर्कों से स्पष्ट किया कि विवाह के समय उन्होंने अग्नि को साक्षी मानकर जीवन के प्रत्येक सुख-दुःख में अर्धांगिनी बनने की प्रतिज्ञा की थी। उनकी अनन्य निष्ठा और प्रेम को देखकर श्री राम ने उन्हें अपने साथ वन चलने की अनुमति प्रदान कर दी।',
        'Reminding Ram of the sacred wedding vows taken before the consecrated fire, Sita stated that an Ardhangini’s rightful place is beside her husband in trials as well as triumphs. Moved by her pure devotion, Shri Ram gladly granted her permission to accompany him.',
        'सीतायाः अनन्यभक्तिं पातिव्रत्यं च दृष्ट्वा श्रीरामः तां सह नेतुं स्वीकृतवान्।',
      ),
    ],
    keyThemes: [T('अखंड पतिव्रत', 'Eternal Devotion', 'पतिव्रतधर्मः'), T('सहधर्मिणी धर्म', 'True Companionship', 'सहधर्मिणी'), T('राजसुख का परित्याग', 'Renunciation of Luxury', 'सुखत्यागः')],
  },
  {
    id: 6,
    slug: 'lakshman-fury',
    stepNumber: '06',
    kicker: T('अध्याय 06 • भ्रातृ-प्रेम', 'Chapter 06 • Brotherly Devotion', 'अध्यायः ०६ • भ्रातृभक्तिः'),
    title: T(
      'लक्ष्मण का रोष एवं अनन्य भ्रातृ-समर्पण',
      'Lakshman’s Righteous Fury & Absolute Surrender to Ram',
      'लक्ष्मणस्य रोषः अनन्यभ्रातृभक्तिः च',
    ),
    subtitle: T(
      'अन्याय के विरुद्ध गांडीव उठाने की गर्जना और राम-सेवा का महाव्रत',
      'Taming fierce warrior rage into selfless, watchful servitude for fourteen years',
      'अन्यायविरुद्धं धनुर्धारणसङ्कल्पः रामसेवाव्रतं च',
    ),
    location: T('अयोध्या राजमहल', 'Ayodhya Palace', 'अयोध्यानृपप्रासादः'),
    image: '/images/quote-cliff.png',
    quote: {
      text: T(
        '“न देवेन विना यत्नः पुरुषार्थेन सिद्ध्यति। अहं ते पादपद्मानां परिचर्यां करोम्यहम्॥”',
        '“I recognize no destiny that harms my Lord! Day and night, bow in hand, I shall guard your sacred lotus feet across the deep forests!”',
        '“धनुषा साधिष्यामि तव राज्यमकण्टकम्। अहमेव गमिष्यामि पुरतो रघुनन्दन॥”',
      ),
      source: T('वाल्मीकि रामायण, अयोध्याकाण्ड २१.३-६', 'Valmiki Ramayana, Ayodhya Kanda 21.3-6', 'वाल्मीकिरामायणम्, अयोध्याकाण्डम् २१.३-६'),
    },
    characters: [
      { name: T('लक्ष्मण', 'Lakshman', 'लक्ष्मणः'), role: T('अनन्य सेवक भ्राता', 'The Eternal Guardian Brother', 'अनन्यभ्राता') },
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('धैर्य के सागर', 'The Ocean of Patience', 'धैर्यसागरः') },
    ],
    paragraphs: [
      T(
        'श्री राम के निष्कासन की सूचना पाकर सुमित्रानंदन लक्ष्मण का क्रोध दावानल की भांति भड़क उठा। उन्होंने इसे अन्याय, षड्यंत्र और धर्म के विरुद्ध अधर्म करार दिया। लक्ष्मण ने अपने बाणों से अयोध्या के राजसिंहासन को अपने अधिकार में लेने और विरोधियों को परास्त करने की गर्जना की।',
        'Upon hearing of Shri Ram’s unjust exile, Lakshman’s warrior spirit blazed like a forest fire. Declaring this decree an act of treacherous injustice, he drew his bow, ready to conquer the kingdom by force and crush any who dared stand against his righteous brother.',
        'श्रीरामस्य निष्कासनवार्तां श्रुत्वा लक्ष्मणः अतीव क्रुद्धः जातः। सः धनुरुद्यम्य अन्यायस्य प्रतीकारं कर्तुम् उद्यतः अभवत्।',
      ),
      T(
        'किंतु श्री राम ने लक्ष्मण को गले लगाकर शांत किया और समझाया कि सत्य, पिता की आज्ञा और दैव का विधान सर्वोपरि है। क्रोध से नहीं, मर्यादा और क्षमा से धर्म की रक्षा होती है। श्री राम के वचनों से शांत होकर लक्ष्मण ने प्रार्थना की कि वे वन में अग्रज की सेवा और रक्षा हेतु धनुर्धर बनकर साथ चलेंगे, जिसे श्री राम ने स्वीकार कर लिया।',
        'Shri Ram embraced his fiery brother, gently elucidating that true warrior valor lies in upholding truth, forgiveness, and moral discipline over raw wrath. Calmed by Ram’s tranquil wisdom, Lakshman pledged to walk ahead with bow and quiver, staying awake for fourteen years as their tireless guardian.',
        'श्रीरामः लक्ष्मणं सान्त्वयित्वा धैर्यस्य धर्मस्य च महत्त्वं बोधयामास। लक्ष्मणः शान्तो भूत्वा श्रीरामस्य रक्षणार्थं तेन सह वनं गन्तुम् आज्ञां ययाचे।',
      ),
    ],
    keyThemes: [T('भ्रातृ-निष्ठा', 'Unmatched Brotherly Bond', 'भ्रातृनिष्ठा'), T('क्रोध पर विवेक की विजय', 'Wisdom over Wrath', 'विवेकविजयः'), T('अहर्निश सेवाव्रत', 'Eternal Vigilance', 'सेवाव्रतम्')],
  },
  {
    id: 7,
    slug: 'ayodhya-departure',
    stepNumber: '07',
    kicker: T('अध्याय 07 • महाप्रस्थान', 'Chapter 07 • The Great Departure', 'अध्यायः ०७ • महाप्रस्थानम्'),
    title: T(
      'अयोध्या से महाप्रस्थान एवं प्रजा का हाहाकार',
      'Departure from Ayodhya & The Wailing Citizens',
      'अयोध्यायाः महाप्रस्थानं प्रजाक्रन्दनं च',
    ),
    subtitle: T(
      'राजसी वस्त्रों का त्याग, वल्कल धारण और तमसा तट की ओर रथ का गमन',
      'Shedding royal silks for tree bark robes as the weeping city chases the chariot',
      'चीरवस्त्रधारणं तमसातटं प्रति रथप्रयाणं च',
    ),
    location: T('अयोध्या नगर द्वार, तमसा नदी', 'Ayodhya City Gates, Tamasa River', 'अयोध्यानगरद्वारम्, तमसानदीतटः'),
    image: '/images/phase1-north.png',
    quote: {
      text: T(
        '“जहँ जहँ राम चरन धरि धावहिं। तहँ तहँ लोक बिलोकत भावहिं॥”',
        '“Wherever Shri Ram walked, the citizens followed weeping, unable to bear the separation from their beloved prince.”',
        '“हा राम हा सीते इति चक्रन्द सकलो जनः। रथेन सह धावन्ति नरा नार्यश्च विह्वलाः॥”',
      ),
      source: T('रामचरितमानस / वाल्मीकि रामायण', 'Ramcharitmanas / Valmiki Ramayana', 'रामचरितमानस / वाल्मीकिरामायणम्'),
    },
    characters: [
      { name: T('श्री राम, सीता, लक्ष्मण', 'Ram, Sita, Lakshman', 'रामः, सीता, लक्ष्मणः'), role: T('तापस वेषधारी', 'Hermits of Dharma', 'तापसवेषधारिणः') },
      { name: T('सुमन्त्र', 'Sumantra', 'सुमन्त्रः'), role: T('राज-सारथी', 'The Royal Charioteer', 'राजसारथिः') },
      { name: T('अयोध्यावासी', 'Citizens of Ayodhya', 'अयोध्यावासिनः'), role: T('शोकाकुल प्रजा', 'The Heartbroken Populace', 'शोकाकुला प्रजा') },
    ],
    paragraphs: [
      T(
        'प्रस्थान से पूर्व श्री राम, सीता और लक्ष्मण ने अपनी समस्त चल-अचल संपदा, आभूषण और वस्त्र निर्धनों, याचकों, संतों और आचार्यों में वितरित कर दिए। तीनों ने राजसी वैभव त्याग कर मुनियों की भांति वल्कल (पेड़ की छाल के वस्त्र) और मृगचर्म धारण किए। सुमन्त्र के रथ पर आरूढ़ होकर जब वे चले, तो पूरी अयोध्या उनके पीछे रोती हुई दौड़ पड़ी।',
        'Before departing, Shri Ram, Mata Sita, and Lakshman gave away all their wealth, gold, and possessions to the poor, ascetics, and learned scholars. Donning simple tree-bark robes, they boarded minister Sumantra’s chariot. As the wheels rolled forward, thousands of citizens poured onto the roads weeping uncontrollably.',
        'प्रस्थानात् पूर्वं रामेण सर्वं धनं ब्राह्मणेभ्यः दीनेभ्यश्च दत्तम्। ते वल्कलवस्त्राणि धृत्वा सुमन्त्रस्य रथेन प्रस्थिताः। सर्वे नगरवासिनः रुदन्तः रथम् अनुजग्मुः।',
      ),
      T(
        'रथ तमसा नदी के तट पर पहुँचा जहाँ रात्रि विश्राम हुआ। प्रजाजन रथ के चारों ओर सो गए कि वे राम को आगे नहीं जाने देंगे। प्रजा के इस अगाध कष्ट को देखकर श्री राम ने प्रात:काल उनके जागने से पूर्व ही सुमन्त्र को रथ आगे बढ़ाने का संकेत दिया ताकि प्रजाजन सकुशल अपने घरों को लौट सकें।',
        'The party halted at the banks of the Tamasa River for the first night. The exhausted citizens slept encircling the chariot, determined not to let Ram leave. To save the innocent subjects from the perils of the jungle, Shri Ram instructed Sumantra to steer the chariot across the waters quietly before dawn.',
        'तमसानदीतटे प्रथमा रात्रिः व्यतीता। प्रजाजनानां स्नेहातिरेकं दृष्ट्वा श्रीरामः प्रभातात् पूर्वमेव रथं चालयितुम् आज्ञापयत् येन प्रजाः गृहं प्रतिगच्छेयुः।',
      ),
    ],
    keyThemes: [T('सर्वस्व-दान', 'Universal Charity', 'सर्वस्वदानम्'), T('प्रजा-वात्सल्य', 'Love for Subjects', 'प्रजावात्सल्यम्'), T('तमसा तट रात्रि', 'Night at Tamasa', 'तमसातटविश्रामः')],
  },
  {
    id: 8,
    slug: 'dasharath-passing',
    stepNumber: '08',
    kicker: T('अध्याय 08 • पुत्र-शोक', 'Chapter 08 • The King’s Passing', 'अध्यायः ०८ • दशरथमरणम्'),
    title: T(
      'महाराज दशरथ का दारुण प्राण-त्याग',
      'The Heartrending Passing of King Dasharath',
      'महाराजदशरथस्य दारुणप्राणत्यागः',
    ),
    subtitle: T(
      'श्रवण कुमार के शाप का स्मरण और “हा राम!” पुकारते हुए मोक्ष गमन',
      'Remembering the ancient curse of Shravan Kumar’s parents as life departs',
      'श्रवणकुमारशापस्मरणं रामनाम्ना प्राणत्यागः च',
    ),
    location: T('अयोध्या राजप्रासाद', 'Ayodhya Palace', 'अयोध्यानृपप्रासादः'),
    image: '/images/stone-carving.png',
    quote: {
      text: T(
        '“हा राम! हा सीते! हा लक्ष्मण! इति विलपन् राजा दशरथः प्राणान् अत्यजत्।”',
        '“Crying out ‘O Ram! O Sita! O Lakshman!’, the grief-stricken Emperor breathed his last breath, departing for the celestial realm.”',
        '“हा रामेति च हा सीते हा लक्ष्मणेति विह्वलः। राजा दशरथो धीमान् जगाम त्रिदिवं प्रति॥”',
      ),
      source: T('वाल्मीकि रामायण, अयोध्याकाण्ड ६४.३८', 'Valmiki Ramayana, Ayodhya Kanda 64.38', 'वाल्मीकिरामायणम्, अयोध्याकाण्डम् ६४.३८'),
    },
    characters: [
      { name: T('महाराज दशरथ', 'King Dasharath', 'महाराजदशरथः'), role: T('पुत्र-वियोगी सम्राट', 'The Bereaved Emperor', 'पुत्रवियोगी सम्राट्') },
      { name: T('माता कौशल्या', 'Mata Kaushalya', 'माता कौशल्या'), role: T('शोकाकुला पटरानी', 'The Weeping Queen', 'शोकाकुला राज्ञी') },
      { name: T('सुमन्त्र', 'Sumantra', 'सुमन्त्रः'), role: T('खाली रथ लौटा सारथी', 'Charioteer Returning Empty-Handed', 'रिक्तसारथिः') },
    ],
    paragraphs: [
      T(
        'जब सारथी सुमन्त्र रिक्त रथ लेकर अयोध्या लौटे, तो महाराज दशरथ ने व्याकुल होकर पूछा: “सुमन्त्र! मेरे राम, मेरी सीता और लक्ष्मण कहाँ हैं? वे वन में कैसे रहेंगे?” जब सुमन्त्र ने बताया कि प्रभु गंगा पार कर घने वनों की ओर बढ़ गए हैं, तो महाराज दशरथ के जीवन की अंतिम आशा भी टूट गई।',
        'When minister Sumantra returned to Ayodhya with the empty chariot, King Dasharath wept desperately: “Sumantra! Where is my Ram? Where are Sita and Lakshman? How will they survive barefoot in the wilderness?” Learning that they had crossed the Ganga into the dense forests, the King’s final thread of hope snapped.',
        'यदा सुमन्त्रः रिक्तं रथं नीत्वा प्रत्यावृत्तः, तदा दशरथः विलापं कुर्वन् रामस्य कुशलम् अपृच्छत्। रामस्य वनप्रवेशवार्तां श्रुत्वा राजा अतीव व्यथितः जातः।',
      ),
      T(
        'उस दारुण घड़ी में महाराज को अपने युवाकाल में अनजाने में किए गए शब्दवेधी बाण द्वारा श्रवण कुमार के वध और उनके वृद्ध माता-पिता के शाप का स्मरण हुआ। आधी रात में “हा राम! हा सीते! हा लक्ष्मण!” का विलाप करते हुए चक्रवर्ती सम्राट दशरथ ने अपने नश्वर शरीर का त्याग कर दिया।',
        'In that tragic hour, the Emperor recalled the ancient curse uttered by the blind parents of Shravan Kumar, whom he had inadvertently struck with a sound-guided arrow in his youth. In the dark hours of midnight, whispering “Ha Ram! Ha Sita! Ha Lakshman!”, the noble Emperor left his mortal coil.',
        'तदा दशरथः पूर्वकृतं श्रवणकुमारवधं तत्पितृशापं च संस्मृत्य “हा राम!” इति उच्चारयन् प्राणान् तत्याज।',
      ),
    ],
    keyThemes: [T('कर्म-फल एवं शाप', 'Karma and Destiny', 'कर्मफलम्'), T('पुत्र-शोक', 'Unbearable Loss', 'पुत्रशोकः'), T('अयोध्या का अनाथ होना', 'Ayodhya Bereaved', 'अयोध्याशोकः')],
  },
  {
    id: 9,
    slug: 'nishadraj-guha',
    stepNumber: '09',
    kicker: T('अध्याय 09 • समरसता', 'Chapter 09 • Divine Equality', 'अध्यायः ०९ • सामाजिकसमरसता'),
    title: T(
      'निषादराज गुह का अगाध प्रेम एवं भ्रातृ-आलिंगन',
      'Nishadraj Guha’s Pure Devotion & The Embrace of Brotherhood',
      'निषादराजगुहस्य प्रेम भ्रातृभावेन आलिङ्गनं च',
    ),
    subtitle: T(
      'शृंगवेरपुर में सामाजिक भेदभाव का अंत और तृण-शय्या पर विश्राम',
      'Transcending all caste and social barriers at Shringverpur on the bed of grass',
      'शृङ्गवेरपुरे सामाजिकभेदानां विनाशः तृणशय्यायां विश्रामः च',
    ),
    location: T('शृंगवेरपुर धाम, गंगा तट', 'Shringverpur Dham, Banks of Ganga', 'शृङ्गवेरपुरम्, गङ्गातटः'),
    image: '/images/boat-river.png',
    quote: {
      text: T(
        '“सखा निषादराजोऽयं मम प्राणसमः सदा। जातौ न कश्चिद् भेदोऽस्ति प्रेम्णि धर्मे च सङ्गते॥”',
        '“Nishadraj is my dearest friend and brother, equal to my very life. In the realm of pure devotion and Dharma, no barrier of caste or status exists.”',
        '“गुहो नामाकुतोवीर्यो निषादाधिपतिः सखा। आत्मसमः प्रियश्चासीद् राघवस्य महात्मनः॥”',
      ),
      source: T('वाल्मीकि रामायण, अयोध्याकाण्ड ५०.३३', 'Valmiki Ramayana, Ayodhya Kanda 50.33', 'वाल्मीकिरामायणम्, अयोध्याकाण्डम् ५०.३३'),
    },
    characters: [
      { name: T('निषादराज गुह', 'Nishadraj Guha', 'निषादराजः गुहः'), role: T('वन-अधिपति अनन्य भक्त', 'The Chieftain Devotee', 'निषादाधिपतिः') },
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('समता-दाता प्रभु', 'Lord of Equal Compassion', 'समदर्शी प्रभुः') },
      { name: T('लक्ष्मण', 'Lakshman', 'लक्ष्मणः'), role: T('धनुर्धर रक्षक', 'Watchful Sentinel', 'धनुर्धरः') },
    ],
    paragraphs: [
      T(
        'शृंगवेरपुर पहुँचने पर निषादराज गुह ने जब अपने आराध्य श्री राम के आगमन का समाचार सुना, तो वे फल, पुष्प और उपहार लेकर दौड़ पड़े। उन्होंने संपूर्ण राज्य श्री राम के चरणों में समर्पित कर दिया। श्री राम ने उन्हें उठाकर बड़े प्रेम से हृदय से लगा लिया। यह आलिंगन भारतीय इतिहास में सामाजिक समरसता और बंधुत्व का अमर प्रतीक बन गया।',
        'Upon reaching Shringverpur, the tribal king Nishadraj Guha rushed with fresh fruits, honey, and flowers to greet Shri Ram. Offering his entire kingdom at Ram’s feet, Guha bowed low. Shri Ram lifted him up and embraced him warmly as an equal brother—a timeless testament to universal brotherhood without prejudice.',
        'शृङ्गवेरपुरे निषादाधिपतिः गुहः श्रीरामं दृष्ट्वा अतीव प्रमुदितः अभवत्। श्रीरामः तं स्नेहेन गाढम् आलिङ्गितवान्, यत् सामाजिकसमरसतायाः अनुपमम् उदाहरणम् अभवत्।',
      ),
      T(
        'श्री राम ने निषादराज द्वारा बिछाई गई कुश और पलाश के पत्तों की तृण-शय्या पर विश्राम किया। सारी रात लक्ष्मण और निषादराज धनुष-बाण लेकर पहरा देते रहे। प्रात:काल श्री राम ने सुमन्त्र को धन्यवाद देकर अयोध्या लौटने का आदेश दिया और वट वृक्ष के दूध से अपनी और लक्ष्मण की जटाएं बनाईं।',
        'Shri Ram spent the night resting humbly on a bed of dry grass and leaves prepared by Guha under a sprawling tree, while Lakshman and Nishadraj stood guard with bows. At sunrise, Ram bid an affectionate farewell to Sumantra and used banyan sap to bind his and Lakshman’s hair into hermit locks.',
        'श्रीरामः तृणशय्यायां शयितवान्। प्रभाते वटक्षीरेण जटाबन्धनं कृत्वा गङ्गापारगमनाय सन्नद्धः अभवत्।',
      ),
    ],
    keyThemes: [T('सामाजिक समरसता', 'Social Equality', 'सामाजिकसमरसता'), T('भ्रातृत्व-भाव', 'Universal Brotherhood', 'भ्रातृभावः'), T('तृण-शय्या', 'Grass Bed of Ascetics', 'तृणशय्या')],
  },
  {
    id: 10,
    slug: 'kewat-prashang',
    stepNumber: '10',
    kicker: T('अध्याय 10 • अनन्य भक्ति', 'Chapter 10 • Divine Ferryman', 'अध्यायः १० • केवटभक्तिः'),
    title: T(
      'केवट प्रसंग एवं पावन गंगा पार गमन',
      'Kewat’s Eternal Devotion & Crossing the Sacred Ganga',
      'केवटप्रसङ्गः पावनगङ्गोत्तारणं च',
    ),
    subtitle: T(
      'चरण पखारने का दिव्य हठ और भवसागर से पार उतारने की प्रार्थना',
      'Washing the dust of divine lotus feet before ferrying the Lord of the Universe',
      'चरणप्रक्षालनलीला भवसागरसन्तरणं च',
    ),
    location: T('शृंगवेरपुर घाट, पावन गंगा नदी', 'Shringverpur Ghat, Holy Ganga River', 'शृङ्गवेरपुरतटः, गङ्गानदी'),
    image: '/images/boat-river.png',
    quote: {
      text: T(
        '“पद पखारि जलपान करि, प्रभु चढ़ि नैया पार। नाहीं कछु उतराई लैहौं, पार उतारि भव पार॥”',
        '“Let me first wash your lotus feet and sip that nectar before you step onto my wooden boat. I ask for no fare today, my Lord—only that you ferry me across the ocean of samsara!”',
        '“पादौ प्रक्षाल्य ते देव नावमारोपयाम्यहम्। न मे शुल्केन कार्यमस्ति भवपाराय मां नय॥”',
      ),
      source: T('रामचरितमानस, अयोध्याकाण्ड / वाल्मीकि रामायण', 'Ramcharitmanas / Valmiki Ramayana', 'रामचरितमानस / वाल्मीकिरामायणम्'),
    },
    characters: [
      { name: T('केवट (नाविक)', 'Kewat (The Ferryman)', 'केवटः (नाविकः)'), role: T('अनन्य भक्त नाविक', 'The Pure-Hearted Ferryman', 'भक्तनाविकः') },
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('भवतारक प्रभु', 'The Redeemer of Souls', 'भवतारकः') },
      { name: T('माता सीता', 'Mata Sita', 'माता सीता'), role: T('मुद्रिका प्रदात्री', 'Giver of the Ring', 'मुद्रिकाप्रदात्री') },
    ],
    paragraphs: [
      T(
        'जब श्री राम ने गंगा पार जाने हेतु नाव माँगी, तो केवट ने एक अनूठी शर्त रख दी: “प्रभु! मैंने सुना है कि आपके चरण-कमल की रज में ऐसा चमत्कार है जिसने पत्थर की शिला को अहल्या बना दिया। मेरी नाव तो काठ की है, कहीं यह स्त्री न बन जाए और मेरी आजीविका छिन जाए! इसलिए जब तक मैं आपके चरण नहीं धो लूँगा, नाव पर नहीं चढ़ाऊँगा।”',
        'When Shri Ram requested a boat to cross the Ganga, Kewat put forth an innocent condition: “My Lord! I have heard that the dust of your feet turned a stone rock into maiden Ahalya. My wooden boat will turn into a woman and destroy my livelihood! I will only let you aboard once I thoroughly wash your lotus feet.”',
        'यदा श्रीरामः नावं ययाचे, तदा केवटः अवदत्: “भवतः पादरजसा शिला अहल्या अभवत्। मम नौका काष्ठमयी अस्ति, अतः पादप्रक्षालनात् परमेव नावमारोपयिष्यामि।”',
      ),
      T(
        'केवट ने बड़े आनंद से काठ के कठौते में जल लाकर श्री राम के चरण पखारे और उस चरणामृत का सपरिवार पान किया। गंगा पार करने पर जब माता सीता ने उतराई हेतु अपनी रत्नजड़ित मुद्रिका दी, तो केवट ने हाथ जोड़कर कहा: “प्रभु! हम दोनों एक ही जाति के हैं—मैं नदी पार कराता हूँ और आप भवसागर पार कराते हैं। आज मैंने आपको पार उतारा, जब मैं आऊँ तो आप मुझे भवसागर पार उतार दीजिएगा।”',
        'With tears of joy, Kewat washed Ram’s feet in a wooden bowl and drank the ambrosial water with his family. When Sita offered her jeweled ring as fare upon reaching the opposite bank, Kewat refused: “My Lord, we are both ferrymen—I cross souls across rivers, you cross them across existence. Today I ferried you; when my time comes, ferry me across the ocean of worldly birth!”',
        'केवटः भगवतः पादौ प्रक्षाल्य नौकया गङ्गाम् अतारयत्। सीतया दत्तां मुद्रिकां सः अस्वीकृत्य केवलं मोक्षमेव अयाचत।',
      ),
    ],
    keyThemes: [T('अनन्य शरणागति', 'Pure Devotion', 'शरणागतिः'), T('चरणामृत महिमा', 'Sacred Foot Washing', 'चरणामृतम्'), T('भवतारक लीला', 'Ferrying Across Existence', 'भवतारणम्')],
  },
  {
    id: 11,
    slug: 'prayag-sangam',
    stepNumber: '11',
    kicker: T('अध्याय 11 • तीर्थराज', 'Chapter 11 • Sacred Confluence', 'अध्यायः ११ • प्रयागराजः'),
    title: T(
      'प्रयागराज त्रिवेणी संगम एवं भारद्वाज आश्रम',
      'Prayagraj Triveni Sangam & Sage Bharadwaj’s Guidance',
      'प्रयागराजत्रिवेणीसङ्गमः भारद्वाजाश्रमः च',
    ),
    subtitle: T(
      'गंगा, यमुना और सरस्वती के संगम पर मुनि दर्शन एवं चित्रकूट का मार्ग',
      'Worshipping at the king of pilgrimage sites and seeking guidance for hermitage',
      'तीर्थराजप्रयागे स्नानं भारद्वाजमुनिदर्शनं च',
    ),
    location: T('प्रयागराज, त्रिवेणी संगम, भारद्वाज आश्रम', 'Prayagraj, Triveni Sangam, Bharadwaj Ashram', 'प्रयागराजः, त्रिवेणीसङ्गमः, भारद्वाजाश्रमः'),
    image: '/images/chitrakoot.png',
    quote: {
      text: T(
        '“गङ्गायमुनयोः सङ्गं प्राप्य तीर्थं महाफलम्। आश्रमं भरद्वाजस्य ददृशुः पावनं परम्॥”',
        '“Reaching the holiest confluence of Ganga and Yamuna, they beheld the serene, luminous hermitage of Sage Bharadwaj.”',
        '“प्रयागे संगमं दृष्ट्वा भरद्वाजमुनेस्तथा। आश्रमं प्रययुर्वीराः सीतया सह राघवाः॥”',
      ),
      source: T('वाल्मीकि रामायण, अयोध्याकाण्ड ५४.१-५', 'Valmiki Ramayana, Ayodhya Kanda 54.1-5', 'वाल्मीकिरामायणम्, अयोध्याकाण्डम् ५४.१-५'),
    },
    characters: [
      { name: T('महर्षि भारद्वाज', 'Sage Bharadwaj', 'महर्षिभारद्वाजः'), role: T('प्रयाग के ब्रह्मर्षि', 'The Luminous Master of Prayag', 'ब्रह्मर्षिः') },
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('तपोनिष्ठ राजकुमार', 'Hermit Prince', 'तपोनिष्ठः') },
      { name: T('माता सीता व लक्ष्मण', 'Sita & Lakshman', 'सीता लक्ष्मणः च'), role: T('सहयात्री', 'Sacred Companions', 'सहयात्रिणौ') },
    ],
    paragraphs: [
      T(
        'शृंगवेरपुर से आगे बढ़कर श्री राम, सीता और लक्ष्मण तीर्थराज प्रयाग पहुँचे, जहाँ गंगा और यमुना का भव्य संगम होता है। वहाँ महर्षि भारद्वाज के विशाल आश्रम में पहुँचे, जो ज्ञान, वेद-पाठ और तपस्या का विश्व-विख्यात केंद्र था। महर्षि भारद्वाज ने तीनों का हार्दिक स्वागत किया और उन्हें आश्रम में ही निवास करने का आग्रह किया।',
        'Traveling onward from Shringverpur, Shri Ram, Sita, and Lakshman arrived at Prayagraj, the King of Pilgrimages, where the sacred rivers Ganga and Yamuna merge. They visited the sprawling hermitage of Sage Bharadwaj, a renowned academy of Vedic wisdom and austerities. The great sage greeted them with reverence and invited them to stay.',
        'राघवौ सीतया सह तीर्थराजं प्रयागं प्राप्य महर्षेः भारद्वाजस्य आश्रमं गतवन्तौ। महर्षिः तेषां स्वागतं कृत्वा आश्रमे एव स्थातुम् न्यवेदयत्।',
      ),
      T(
        'किंतु श्री राम ने विनम्रतापूर्वक निवेदन किया कि प्रयाग अयोध्या के बहुत निकट है और नगरवासी यहाँ निरंतर आते रहेंगे। अतः महर्षि भारद्वाज ने उन्हें दस कोस दूर स्थित मंदाकिनी नदी के तट पर परम पवित्र ‘चित्रकूट’ पर्वत पर पर्णकुटी बनाकर रहने का श्रेष्ठ मार्ग सुझाया।',
        'However, Shri Ram politely explained that Prayag was too close to Ayodhya, and visitors would disturb their ascetic discipline. Sage Bharadwaj then guided them toward the serene, sacred mountain of Chitrakoot on the banks of the Mandakini River, describing it as the ideal abode for spiritual contemplation.',
        'किन्तु श्रीरामः प्रयागम् अयोध्यायाः समीपे मत्वा दूरस्थं पवित्रं चित्रकूटपर्वतं गन्तुम् ऐच्छत्। भरद्वाजमुनिः तान् चित्रकूटमार्गं न्यदर्शयत्।',
      ),
    ],
    keyThemes: [T('तीर्थराज प्रयाग', 'Triveni Confluence', 'तीर्थराजप्रयागः'), T('भारद्वाज आश्रम', 'Bharadwaj Ashram', 'भारद्वाजाश्रमः'), T('चित्रकूट की दिशा', 'Direction to Chitrakoot', 'चित्रकूटमार्गदर्शनम्')],
  },
  {
    id: 12,
    slug: 'chitrakoot-hermitage',
    stepNumber: '12',
    kicker: T('अध्याय 12 • पावन तपोभूमि', 'Chapter 12 • The Sacred Hermitage', 'अध्यायः १२ • चित्रकूटनिवासः'),
    title: T(
      'पावन चित्रकूट, पर्णकुटी निर्माण एवं वाल्मीकि संवाद',
      'Sacred Chitrakoot, The Leaf Cottage & Valmiki’s Counsel',
      'पावनचित्रकूटः पर्णकुटीनिर्माणं वाल्मीकिसंवादः च',
    ),
    subtitle: T(
      'मंदाकिनी तट पर रमणीक पर्णकुटी और महर्षि वाल्मीकि द्वारा हृदय-मंदिर का दर्शन',
      'Building the idyllic leaf cottage and discovering where God truly resides',
      'मन्दाकिनीतटे रम्या पर्णकुटी महर्षिवाल्मीकेः उपदेशः च',
    ),
    location: T('चित्रकूट पर्वत, मंदाकिनी नदी तट', 'Chitrakoot Mountain, Mandakini River', 'चित्रकूटपर्वतः, मन्दाकिनीतटः'),
    image: '/images/chitrakoot.png',
    quote: {
      text: T(
        '“चित्रकूट गिरि करहु निवासू। तहँ तुम्हार सब भाँति सुपासू॥”',
        '“Reside upon the tranquil hills of Chitrakoot, where nature flourishes in harmony and peace fills every grove.”',
        '“चित्रकूटगिरौ रम्ये विहरन्तो मुदान्विताः। नद्या मन्दाकिन्यास्तीरे चक्रुश्चायतनं शुभम्॥”',
      ),
      source: T('रामचरितमानस / वाल्मीकि रामायण', 'Ramcharitmanas / Valmiki Ramayana', 'रामचरितमानस / वाल्मीकिरामायणम्'),
    },
    characters: [
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('पर्णकुटी वासी', 'Hermit of Chitrakoot', 'पर्णकुटीवासी') },
      { name: T('महर्षि वाल्मीकि', 'Maharshi Valmiki', 'महर्षिवाल्मीकिः'), role: T('आदि कवि ऋषि', 'The Primal Poet-Sage', 'आदिकविः') },
      { name: T('लक्ष्मण', 'Lakshman', 'लक्ष्मणः'), role: T('कुटी-शिल्पी', 'Master Builder of the Cottage', 'कुटीशिल्पी') },
      { name: T('माता सीता', 'Mata Sita', 'माता सीता'), role: T('प्रकृति-प्रिया', 'Lover of Nature', 'प्रकृतिप्रिया') },
    ],
    paragraphs: [
      T(
        'यमुना पार कर श्री राम, सीता और लक्ष्मण चित्रकूट के अलौकिक वनों में पहुँचे। वहाँ वे महर्षि वाल्मीकि के आश्रम गए। जब श्री राम ने पूछा कि हम वन में कहाँ कुटिया बनाएं, तो महर्षि वाल्मीकि ने भावविभोर होकर कहा: “प्रभु! जो निष्कपट हैं, जो सत्य बोलते हैं, जो दूसरों के सुख में सुखी और दुःख में दुःखी होते हैं, उन भक्तों के हृदय में आप सदा निवास करें।”',
        'Crossing the azure Yamuna on a raft built by Lakshman, they arrived at the lush groves of Chitrakoot and visited the hermitage of Maharshi Valmiki. When Ram asked where they should construct their cottage, Valmiki smiled: “My Lord, you reside in the entire cosmos! Yet, make your dwelling in the pure hearts of those who speak truth, serve without ego, and love all beings.”',
        'चित्रकूटं प्राप्य ते वाल्मीकिमुनेः आश्रमं जग्मुः। श्रीरामस्य प्रश्ने वाल्मीकिः अवदत्: “हे राम! ये निष्कपटाः सत्यवादिनः च तेषां हृदयेषु त्वं सदानिकेतनं कुरु।”',
      ),
      T(
        'मंदाकिनी नदी के तट पर लक्ष्मण ने काष्ठ, बाँस और पत्तों से एक अत्यंत सुंदर ‘पर्णकुटी’ का निर्माण किया। चित्रकूट के सुरम्य वातावरण, पक्षियों के कलरव और ऋषि-मुनियों के सानिध्य में श्री राम, सीता और लक्ष्मण ने प्रकृति के साथ एकात्म होकर आनंदपूर्वक निवास आरम्भ किया।',
        'On the banks of the murmuring Mandakini River, Lakshman skillfully constructed an enchanting leaf hermitage (*Parnakuti*) using bamboo, timber, and leafy branches. In harmony with the deer, peacocks, flowing waterfalls, and enlightened sages, they began a serene chapter of ascetic life.',
        'मन्दाकिनीतटे लक्ष्मणेन काष्ठतृणनिर्मिता सुन्दरा पर्णकुटी रचिता, यत्र राम-सीता-लक्ष्मणाः प्रकृतेः सान्निध्ये आनन्देन न्यवसन्।',
      ),
    ],
    keyThemes: [T('पर्णकुटी निर्माण', 'Leaf Cottage Hermitage', 'पर्णकुटी'), T('वाल्मीकि संवाद', 'Valmiki’s Spiritual Teaching', 'वाल्मीकिउपदेशः'), T('मंदाकिनी तट', 'Mandakini Serenity', 'मन्दाकिनीतटः')],
  },
  {
    id: 13,
    slug: 'bharat-vairagya',
    stepNumber: '13',
    kicker: T('अध्याय 13 • भ्रातृ-वैराग्य', 'Chapter 13 • Supreme Renunciation', 'अध्यायः १३ • भरतवैराग्यम्'),
    title: T(
      'भरत का विलाप, वैराग्य एवं चित्रकूट गमन',
      'Bharat’s Agony, Renunciation & March to Chitrakoot',
      'भरतस्य विलापः राज्यत्यागः चित्रकूटगमनं च',
    ),
    subtitle: T(
      'अयोध्या के सिंहासन का तिरस्कार और भ्राता राम को लौटाने का महासंकल्प',
      'Rejecting the golden crown and leading all of Ayodhya to bring Ram back',
      'राज्याभिषेकं तिरस्कृत्य राममानयितुं महाप्रयाणम्',
    ),
    location: T('अयोध्या से चित्रकूट मार्ग', 'Ayodhya to Chitrakoot Highway', 'अयोध्या-चित्रकूटमार्गः'),
    image: '/images/phase1-north.png',
    quote: {
      text: T(
        '“मोहि समान को अधम सँसारू। जेहि लगि सीय राम बनबासू॥”',
        '“There is no sinner more wretched than me, for whose sake my divine brother Ram and Sita walk barefoot in the wilderness!”',
        '“न राज्यं कामये रामं विना भ्रातरमग्रजम्। पादौ प्रपद्ये तस्याहं वनमेव गमिष्ये॥”',
      ),
      source: T('रामचरितमानस / वाल्मीकि रामायण', 'Ramcharitmanas / Valmiki Ramayana', 'रामचरितमानस / वाल्मीकिरामायणम्'),
    },
    characters: [
      { name: T('भरत', 'Bharat', 'भरतः'), role: T('त्याग-मूर्ति अनुज', 'Embodiment of Selfless Love', 'त्यागमूर्तिः') },
      { name: T('शत्रुघ्न', 'Shatrughna', 'शत्रुघ्नः'), role: T('निष्ठवान भ्राता', 'Devoted Brother', 'निष्ठवान् भ्राता') },
      { name: T('गुरु वशिष्ठ', 'Guru Vashishta', 'गुरुवसिष्ठः'), role: T('मार्गदर्शक कुलगुरु', 'Royal Preceptor', 'कुलगुरुः') },
      { name: T('माता कौशल्या व कैकेयी', 'Queens Kaushalya & Kaikeyi', 'कौशल्या कैकेयी च'), role: T('राजमाताएं', 'Queen Mothers', 'राजमातरः') },
    ],
    paragraphs: [
      T(
        'ननिहाल से लौटने पर जब भरत को पिता के देहावसान और श्री राम के वनवास का सत्य ज्ञात हुआ, तो वे अपनी माता कैकेयी पर अत्यंत क्रुद्ध हुए। उन्होंने राज्य ग्रहण करने से साफ इनकार कर दिया और कहा: “ज्येष्ठ भ्राता ही सिंहासन के वास्तविक स्वामी हैं। मैं केवल उनका सेवक हूँ।”',
        'Returning from his maternal grandfather’s kingdom, when Bharat discovered his father’s demise and Shri Ram’s exile engineered by his mother Kaikeyi, he was shattered by righteous indignation. He completely renounced the throne, proclaiming: “The eldest son alone is the rightful king. I am merely his servant!”',
        'ननिहालात् प्रत्यागत्य भरतः यदा पितृमरणं रामवनवासं च अज्ञासीत्, तदा सः मातरं कैकेयीं भर्त्सयित्वा राज्यं निराकृतवान्।',
      ),
      T(
        'पिता का अंतिम संस्कार संपन्न कर भरत तीनों माताओं, गुरु वशिष्ठ, मंत्रियों और अयोध्या की प्रजा को साथ लेकर श्री राम को वापस अयोध्या लाने के लिए चित्रकूट की ओर पैदल प्रस्थान कर गए। मार्ग में निषादराज और महर्षि भारद्वाज ने भरत के निष्कलंक प्रेम और त्याग को देखकर नतमस्तक होकर उनका वंदन किया।',
        'Performing his father’s final rites, Bharat rallied the royal mothers, Guru Vashishta, ministers, and thousands of citizens, marching barefoot towards Chitrakoot to bring Ram back. Witnessing his pure, unblemished love, Nishadraj Guha and Sage Bharadwaj bowed before Bharat’s transcendent sacrifice.',
        'भरतः सर्वैः नगरवासिभिः मातृभिः गुरुणा च सह श्रीरामं प्रत्यावर्तयितुं चित्रकूटं प्रति प्रतस्थे। मार्गे भरतस्य भ्रातृप्रेम दृष्ट्वा सर्वे मुनयः विस्मिताः अभवन्।',
      ),
    ],
    keyThemes: [T('निःस्वार्थ भ्रातृ-प्रेम', 'Pure Brotherly Love', 'भ्रातृप्रेम'), T('सिंहासन का त्याग', 'Rejection of Power', 'राज्यत्यागः'), T('चित्रकूट महाप्रयाण', 'March of Ayodhya', 'चित्रकूटप्रयाणम्')],
  },
  {
    id: 14,
    slug: 'bharat-milap',
    stepNumber: '14',
    kicker: T('अध्याय 14 • महामिलन', 'Chapter 14 • The Sacred Reunion', 'अध्यायः १४ • भरतर्मिलापः'),
    title: T(
      'अलौकिक भरत मिलाप एवं चरण-पादुका राज्याभिषेक',
      'The Divine Reunion & Coronation of the Holy Padukas',
      'अलौकिकभरतमिलापः पादुकयोः राज्याभिषेकः च',
    ),
    subtitle: T(
      'चित्रकूट में चारों भाइयों का अश्रुपूर्ण मिलन और नन्दिग्राम में पादुका शासन',
      'The tearful embrace of four brothers and ruling as a regent to the sacred sandals',
      'चित्रकूटे भ्रातॄणां महामिलनं नन्दिग्रामे पादुकाशासनं च',
    ),
    location: T('चित्रकूट धाम / नन्दिग्राम', 'Chitrakoot Dham / Nandigram', 'चित्रकूटधाम, नन्दिग्रामः'),
    image: '/images/stone-carving.png',
    quote: {
      text: T(
        '“पादुके भरतस्यार्थे ददौ रामः सविस्मयम्। नन्दिग्रामे वसिष्यामि पादुकाभ्यां समर्पितः॥”',
        '“Shri Ram placed his sacred wooden sandals in Bharat’s hands. Placing them upon his head, Bharat vowed to rule only as an ascetic guardian from Nandigram.”',
        '“भरताय ददौ प्रीत्या पाटुके हेमभूषिते। तौ गृहीत्वा ययौ धीमान् नन्दिग्रामं समाहितः॥”',
      ),
      source: T('वाल्मीकि रामायण, अयोध्याकाण्ड ११२.२१', 'Valmiki Ramayana, Ayodhya Kanda 112.21', 'वाल्मीकिरामायणम्, अयोध्याकाण्डम् ११२.२१'),
    },
    characters: [
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('सत्य-प्रतिज्ञ प्रभु', 'Guardian of the Sacred Word', 'सत्यप्रतिज्ञः') },
      { name: T('भरत', 'Bharat', 'भरतः'), role: T('पादुका-सेवक', 'Servant of the Holy Sandals', 'पादुकासेवकः') },
      { name: T('लक्ष्मण व शत्रुघ्न', 'Lakshman & Shatrughna', 'लक्ष्मणः शत्रुघ्नः च'), role: T('अनुज भ्राता', 'Supporting Brothers', 'अनुजौ') },
      { name: T('माता कैकेयी', 'Queen Kaikeyi', 'राज्ञी कैकेयी'), role: T('पश्चाताप-दग्धा माता', 'The Repentant Mother', 'पश्चात्तापदग्धा') },
    ],
    paragraphs: [
      T(
        'चित्रकूट में जब भरत और श्री राम का मिलन हुआ, तो पर्वत की शिलाएं भी पिघल उठीं। चारों भाई एक-दूसरे के गले लगकर रो पड़े। भरत, गुरु वशिष्ठ और समस्त प्रजा ने श्री राम से अयोध्या लौटकर राज्य संभालने की करबद्ध प्रार्थना की। कैकेयी ने भी अपने कुकृत्य पर पश्चाताप करते हुए श्री राम से लौटने की याचना की।',
        'When Bharat and Shri Ram embraced in Chitrakoot, tradition says even the granite stones melted in sorrow. Falling at Ram’s feet, Bharat, Guru Vashishta, and the citizens pleaded with Ram to return and take the crown. Even Kaikeyi, weeping in bitter remorse, begged her son to return.',
        'चित्रकूटे भ्रातॄणां मिलनं दृष्ट्वा पाषाणाः अपि व्यद्रवन्। भरतः रामं पादयोः पतित्वा अयोध्यं प्रत्यागन्तुं न्यवेदयत्। कैकेयी अपि पश्चात्तापेन क्रन्दन्ती अभवत्।',
      ),
      T(
        'किंतु श्री राम ने पिता के दिए सत्य वचन को खंडित करने से स्पष्ट मना कर दिया। अंततः भरत ने श्री राम की चरण-पादुकाएं (काठ की खड़ाऊं) मांगीं। भरत ने उन पवित्र पादुकाओं को अपने मस्तक पर धारण किया और संकल्प लिया कि वे चौदह वर्ष तक नगर के बाहर नन्दिग्राम में तापस की भांति रहकर श्री राम की पादुकाओं की आज्ञा से ही राज्य का कार्यभार संभालेंगे।',
        'Yet Shri Ram remained unshakeable: a father’s word and cosmic Dharma could never be breached. Seeing Ram’s resolve, Bharat requested his sacred wooden sandals (*Charan Padukas*). Reverently placing them upon his head, Bharat vowed to live as a hermit in Nandigram outside the city, administering the realm strictly as a regent to Ram’s sandals.',
        'श्रीरामः पितृवचनरक्षार्थं प्रत्यागमनाय नेच्छत्। तदा भरतः श्रीरामस्य पादुके शिरसि धृत्वा नन्दिग्रामे तापसवत् स्थित्वा राज्यपालनस्य सङ्कल्पम् अकरोत्।',
      ),
    ],
    keyThemes: [T('भरत मिलाप', 'The Great Reunion', 'भरतमिलापः'), T('चरण पादुका राज्याभिषेक', 'Coronation of the Sandals', 'पादुकाराज्याभिषेकः'), T('नन्दिग्राम तपस्या', 'Nandigram Austerity', 'नन्दिग्रामतपः')],
  },
  {
    id: 15,
    slug: 'atri-anasuya',
    stepNumber: '15',
    kicker: T('अध्याय 15 • दिव्य आशीष', 'Chapter 15 • Divine Blessing', 'अध्यायः १५ • अनसूयाशीर्वादः'),
    title: T(
      'महर्षि अत्रि एवं सती अनुसूया का पावन आश्रम',
      'Sage Atri & Mata Anasuya’s Divine Hermitage',
      'महर्षिअत्रिः सतीअनसूयायाः पावनाश्रमः च',
    ),
    subtitle: T(
      'माता सीता को पातिव्रत्य का दिव्य उपदेश और अक्षय वस्त्र-आभूषण का उपहार',
      'Spiritual discourse on womanhood and the gift of imperishable celestial garments',
      'सीतायै पातिव्रत्योपदेशः दिव्याभरणदानं च',
    ),
    location: T('अत्रि आश्रम, चित्रकूट वन क्षेत्र', 'Atri Ashram, Chitrakoot Forest Region', 'अत्र्याश्रमः, चित्रकूटवनप्रदेशः'),
    image: '/images/misty-forest.png',
    quote: {
      text: T(
        '“अनुसूया ददौ प्रीत्या सीतायै दिव्यभूषणम्। वस्त्राणि चानवद्यानि दिव्यमालां तथैव च॥”',
        '“With boundless motherly love, Sati Anasuya gifted Janaki radiant celestial garments, divine ornaments, and an auspicious unguent that never fades.”',
        '“प्रीतास्मि तव शीलेन धर्मवृत्तेन मैथिलि। इदं दिव्यं वराभरणं गृह्यतां मङ्गलं शुभम्॥”',
      ),
      source: T('वाल्मीकि रामायण, अयोध्याकाण्ड ११८.१५-२०', 'Valmiki Ramayana, Ayodhya Kanda 118.15-20', 'वाल्मीकिरामायणम्, अयोध्याकाण्डम् ११८.१५-२०'),
    },
    characters: [
      { name: T('महर्षि अत्रि', 'Sage Atri', 'महर्षिअत्रिः'), role: T('सप्तर्षि ब्रह्मज्ञानी', 'The Primal Sage', 'सप्तर्षिः') },
      { name: T('माता अनुसूया', 'Mata Anasuya', 'माता अनसूया'), role: T('महातपस्विनी सती', 'Embodiment of Purity', 'महातपस्विनी') },
      { name: T('माता सीता', 'Mata Sita', 'माता सीता'), role: T('आशीर्वाद प्राप्ता जानकी', 'Blessed Janaki', 'आशीर्वादपात्रम्') },
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('ऋषि-वंदक प्रभु', 'Venerator of Sages', 'ऋषिवन्दकः') },
    ],
    paragraphs: [
      T(
        'अयोध्यावासियों के लौटने के उपरांत, चित्रकूट में निरंतर लोगों के आने की संभावना देख श्री राम ने और गहरे वनों में जाने का निर्णय लिया। वे महर्षि अत्रि के पावन आश्रम पहुँचे। वृद्ध महर्षि अत्रि और उनकी महातपस्वी पत्नी माता अनुसूया ने श्री राम, सीता और लक्ष्मण का माता-पिता की भांति आत्मीय स्वागत किया।',
        'After the citizens departed, realizing that Chitrakoot was now known to all, Shri Ram chose to venture deeper into the untouched southern forests. They arrived at the serene hermitage of Sage Atri and his revered, ascetic wife Mata Anasuya, who welcomed them with divine parental affection.',
        'चित्रकूटात् प्रस्थाय श्रीरामः महर्षेः अत्रेः पावनम् आश्रमं प्राप। महर्षिः अत्रिः भार्या अनुसूया च तेषां परमं सत्कारम् अकुरुताम्।',
      ),
      T(
        'सती अनुसूया ने माता सीता को पातिव्रत्य, त्याग, धैर्य और नारी-धर्म की दिव्य महिमा का उपदेश दिया। माता अनुसूया ने प्रसन्न होकर सीता जी को दिव्य वस्त्र, मालाएं, दिव्य अंगराग (चंदन) और आभूषण भेंट किए, जो कभी मलिन या नष्ट नहीं होते थे। यह दिव्य आशीर्वाद आगे चलकर सीता जी के लिए वरदान सिद्ध हुआ।',
        'Mata Anasuya imparted profound spiritual wisdom to Sita regarding the sacred power of devotion, resilience, and righteous womanhood. Delighted by Sita’s humble grace, Anasuya bestowed upon her imperishable silk garments, celestial ornaments, and fragrant unguents that would never fade or soil throughout the exile.',
        'अनसूया सीतायै पातिव्रत्यधर्मस्य उपदेशं दत्त्वा तस्यै दिव्यानि वस्त्राणि अनवद्यानि आभूषणानि च प्रादात्, यानि वनवासे कदापि मलिनानि न भवन्ति स्म।',
      ),
    ],
    keyThemes: [T('अत्रि आश्रम', 'Atri Hermitage', 'अत्र्याश्रमः'), T('पातिव्रत्य उपदेश', 'Wisdom on Devotion', 'पातिव्रत्यम्'), T('दिव्य वस्त्र उपहार', 'Gift of Imperishable Silks', 'दिव्याभरणम्')],
  },
  {
    id: 16,
    slug: 'dandakaranya-vow',
    stepNumber: '16',
    kicker: T('अध्याय 16 • महासंकल्प', 'Chapter 16 • The Great Vow', 'अध्यायः १६ • अभयसङ्कल्पः'),
    title: T(
      'दण्डकारण्य प्रवेश एवं अभय-रक्षा का महासंकल्प',
      'Entering Dandakaranya & The Divine Vow of Protection',
      'दण्डकारण्यप्रवेशः अभयप्रदानसङ्कल्पः च',
    ),
    subtitle: T(
      'असुरों द्वारा पीड़ित संतों की अस्थियों का ढेर देखकर श्री राम द्वारा बाहु उठाकर प्रतिज्ञा',
      'Beholding the mounds of slaughtered sages and raising the bow to eradicate evil',
      'ऋषीणाम् अस्थिसञ्चयं दृष्ट्वा भुजमुद्यम्य भूमेः राक्षसविनाशप्रतिज्ञा',
    ),
    location: T('दण्डकारण्य महावन, शरभंग व सुतीक्ष्ण आश्रम', 'Dandakaranya Wilderness, Sharabhanga & Sutikshna Ashrams', 'दण्डकारण्यमहावनम्, शरभङ्गाश्रमः'),
    image: '/images/misty-forest.png',
    quote: {
      text: T(
        '“निसिचर हीन करउँ महि, भुज उठाइ पन कीन्ह। सकल मुनिन्ह के आश्रमन्हि, जाइ जाइ सुख दीन्ह॥”',
        '“Raising his mighty arm, Shri Ram pledged to rid the earth of demonic cruelty, bringing peace and security to every hermitage in the forest.”',
        '“निसिचर हीन करउँ महि भुज उठाइ पन कीन्ह। सकल मुनिन्ह के आश्रमन्हि जाइ जाइ सुख दीन्ह॥”',
      ),
      source: T('रामचरितमानस, अरण्यकाण्ड ९.३ / वाल्मीकि रामायण', 'Ramcharitmanas, Aranya Kanda 9.3 / Valmiki Ramayana', 'रामचरितमानस / वाल्मीकिरामायणम्'),
    },
    characters: [
      { name: T('श्री राम', 'Shri Ram', 'श्रीरामः'), role: T('त्रिलोक रक्षक धनुर्धर', 'Protector of the Three Worlds', 'त्रिलोकरक्षकः') },
      { name: T('लक्ष्मण', 'Lakshman', 'लक्ष्मणः'), role: T('सशस्त्र प्रहरी', 'Armed Defender', 'सशस्त्रप्रहरी') },
      { name: T('महर्षि शरभंग व सुतीक्ष्ण', 'Sages Sharabhanga & Sutikshna', 'शरभङ्गसुतीक्ष्णमुनी'), role: T('तपस्वी मुनिगण', 'Hermits of the Forest', 'तपस्विनः') },
      { name: T('माता सीता', 'Mata Sita', 'माता सीता'), role: T('करुणामयी साक्षी', 'Compassionate Witness', 'करुणामयी') },
    ],
    paragraphs: [
      T(
        'दण्डकारण्य के घने, दुर्गम वनों में प्रवेश करते ही श्री राम का साक्षात्कार वनवासियों और तपस्वियों के दारुण कष्टों से हुआ। खर, दूषण और रावण के क्रूर राक्षस संतों के यज्ञों को विध्वंस करते थे और ऋषियों का वध कर देते थे। शरभंग और सुतीक्ष्ण आश्रम के निकट जब मुनियों ने राक्षसों द्वारा मारे गए संतों की अस्थियों के विशाल ढेर दिखाए, तो करुणा के सागर श्री राम का हृदय कांप उठा।',
        'As they ventured deeper into the wild expanse of Dandakaranya, Shri Ram witnessed the horrific suffering of sages and forest dwellers. The cannibalistic demons under Ravana, Khara, and Dushana terrorized the ascetics and desecrated sacred altars. When the sages led Ram to mounds of bleached bones of slaughtered hermits, the Lord was stirred to profound righteous sorrow.',
        'दण्डकारण्ये प्रविश्य श्रीरामः राक्षसोपद्रवेण त्रस्तानां मुनीनां दारुणदशां दृष्टवान्। मुनयः यदा हतानां तपस्विनाम् अस्थिराशिं न्यदर्शयन्, तदा श्रीरामस्य हृदयं करुणया आक्रान्तम् अभवत्।',
      ),
      T(
        'उसी क्षण मर्यादा पुरुषोत्तम श्री राम ने अपनी दाहिनी भुजा उठाकर तीनों लोकों के समक्ष महाप्रतिज्ञा ली: “मैं इस संपूर्ण पृथ्वी को राक्षसों और अधर्मियों से मुक्त करूँगा और सभी ऋषियों एवं निर्बलों को निर्भय करूँगा।” यह ऐतिहासिक प्रतिज्ञा ही आगे चलकर लंका विजय, धर्म की पुनर्स्थापना और मर्यादा के विजय-घोष का आधार बनी।',
        'At that very moment, raising his mighty arm and lifting the celestial Kodanda bow, Maryada Purushottam Shri Ram made the historic cosmic vow: “I shall rid this earth of demonic oppression and restore fearlessness to every seeker of truth!” This sacred pledge became the foundation for the ultimate destruction of adharma and the victory of light.',
        'तदैव श्रीरामः भुजम् उत्थाप्य प्रतिज्ञां कृतवान्: “अहं सकलां पृथिवीं राक्षसरहितां करिष्यामि।” एषा प्रतिज्ञा एव धर्मसंस्थापनस्य लङ्काविजयस्य च मूलम् अभवत्।',
      ),
    ],
    keyThemes: [T('अभय-दान प्रतिज्ञा', 'Vow of Universal Protection', 'अभयप्रदानम्'), T('दण्डकारण्य यात्रा', 'Dandakaranya Expedition', 'दण्डकारण्ययात्रा'), T('अधर्म का विनाश', 'Eradication of Evil', 'अधर्मविनाशः')],
  },
]

export function getStoryStep(slug: string): StoryStep | undefined {
  return storySteps.find((s) => s.slug === slug)
}

export function getStoryStepById(id: number): StoryStep | undefined {
  return storySteps.find((s) => s.id === id)
}
