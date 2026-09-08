import type { LangText } from '@/components/language-provider'

const T = (hi: string, en: string, sa: string): LangText => ({ hi, en, sa })

export interface DharmicLesson {
  title: LangText
  body: LangText
}

export const DHARMIC_LESSONS: Record<number, DharmicLesson> = {
  1: {
    title: T('मर्यादा और सुशासन', 'Righteous Leadership', 'मर्यादापालनम्'),
    body: T(
      'सच्चा नेतृत्व शक्ति या अधिकार से नहीं, अपितु करुणा, प्रजा-प्रेम और नैतिक संयम से स्थापित होता है। श्री राम ने सिद्ध किया कि प्रजा का हित ही शासक का सर्वोच्च कर्तव्य है।',
      'True leadership is founded not on raw authority, but on compassion, unconditional love for subjects, and absolute moral restraint. A righteous ruler lives entirely for the welfare of others.',
      'सत्यं नेतृत्वं न तु बलेन, अपि तु करुणया प्रजाप्रेम्णा नैतिकसंयमेन च सिद्ध्यति। प्रजाकल्याणमेव शासकस्य परमः धर्मः।',
    ),
  },
  2: {
    title: T('दुर्भावना से आत्म-रक्षा', 'Guarding Against Toxicity', 'दुर्बुद्धेः रक्षणम्'),
    body: T(
      'मन्थरा के कुचक्र से स्पष्ट है कि सत्संग और विवेक के बिना मनुष्य की बुद्धि क्षणार्ध में स्वार्थ और ईर्ष्या से विषाक्त हो सकती है। सदैव दुर्भावनापूर्ण परामर्श से सजग रहें।',
      'The poison of Manthara teaches us that without constant discernment and noble association, even well-meaning minds can succumb to envy and insecurity. Guard your thoughts from toxic counsel.',
      'मन्थराकुचक्रात् ज्ञायते यत् विवेकेन विना मतिः ईर्ष्याविषेण दूषिता भवति। दुर्जनेभ्यः सर्वदा सावधानैः भाव्यम्।',
    ),
  },
  3: {
    title: T('सत्य और त्याग का संकल्प', 'Truth Above Luxury', 'सत्यनिष्ठा त्यागः च'),
    body: T(
      'जब सांसारिक सुख और सत्य की रक्षा में चयन करना हो, तो धर्मात्मा पुरुष क्षणार्ध में राज्य का त्याग कर देते हैं। श्री राम के लिए पिता का वचन संपूर्ण साम्राज्य से श्रेष्ठ था।',
      'When faced with a choice between personal comfort and preserving a promise of truth, the noble soul renounces wealth without a trace of regret or bitterness.',
      'यदा सुखस्य सत्यस्य च मध्ये चयनं भवति, तदा धर्मिष्ठाः राज्यमपि त्यजन्ति। पितुर्वचनपालनं साम्राज्यादपि श्रेष्ठम्।',
    ),
  },
  4: {
    title: T('मातृ-भक्ति और धैर्य', 'Fortitude in Sorrow', 'मातृभक्तिः धैर्यं च'),
    body: T(
      'गंभीर संकट और पारिवारिक वियोग की घड़ी में धैर्य खोए बिना प्रियजनों को संबल देना और धर्म का मार्ग समझाना ही सच्ची संतान का लक्षण है।',
      'In moments of overwhelming personal grief, maintaining spiritual calm and consoling suffering elders with profound wisdom is the highest duty of a child.',
      'महान्त्यां विपत्तौ धैर्यमवलम्ब्य मातृपितृभ्यां सान्त्वनं धर्मोपदेशः च सतां लक्षणम्।',
    ),
  },
  5: {
    title: T('अखंड सहधर्मिता', 'Sacred Companionship', 'अखण्डसहधर्मिता'),
    body: T(
      'सच्चा प्रेम और वैवाहिक निष्ठा केवल सुख में नहीं, अपितु काँटों भरे पथ पर भी साथ चलने में प्रकट होती है। माता सीता ने सिद्ध किया कि प्रेम समर्पण और साहस का संगम है।',
      'True companionship reveals its divine depth not in luxury, but when walking hand-in-hand through the thorns of adversity with unwavering grace.',
      'सत्यं प्रेम न केवलं सुखे, अपि तु कण्टकमार्गेऽपि सहगमने प्रकाशते। सीतायाः त्यागः पातिव्रत्यस्य पराकाष्ठा।',
    ),
  },
  6: {
    title: T('क्रोध पर विवेक की विजय', 'Wisdom over Wrath', 'विवेकविजयः'),
    body: T(
      'क्रोध और प्रतिशोध से कभी समस्या का समाधान नहीं होता। जब लक्ष्मण के रोष को श्री राम ने मर्यादा से शांत किया, तो वही ऊर्जा 14 वर्षों के अखंड सेवाव्रत में बदल गई।',
      'Righteous warrior fury, when restrained and guided by spiritual wisdom, transforms into an indomitable shield of tireless and selfless service.',
      'क्रोधेन न किमपि सिद्ध्यति। यदा क्रोधः विवेकेन नियम्यते, तदा सः सेवायाः रक्षणस्य च महाशक्तिः भवति।',
    ),
  },
  7: {
    title: T('सर्वस्व-दान और अनासक्ति', 'Universal Generosity', 'सर्वस्वदानम्'),
    body: T(
      'जीवन की कठिन यात्रा आरम्भ करने से पूर्व अपनी संपदा को निर्धनों और याचकों में बांट देना अंतरात्मा को पूर्णतः मुक्त और निर्मल बना देता है।',
      'Before embarking upon life’s arduous journeys, distributing our blessings and wealth to the needy unburdens the spirit and elevates consciousness.',
      'कठिनयात्रायाः आरम्भात् पूर्वं निर्धनेभ्यः दानदानेन आत्मा निर्मलः बन्धनमुक्तः च भवति।',
    ),
  },
  8: {
    title: T('कर्म का अकाट्य विधान', 'The Immutable Law of Karma', 'कर्मफलविधानम्'),
    body: T(
      'चक्रवर्ती सम्राट हों या सामान्य जन, अनजाने में किए गए कर्मों का फल भी समय आने पर भोगना पड़ता है। दशरथ का देहावसान हमें कर्मों के प्रति निरंतर सजग रहने की प्रेरणा देता है।',
      'Whether an Emperor or an ordinary soul, the cosmic law of cause and effect remains absolute. Awareness of consequences inspires humility and moral vigilance.',
      'सम्राजो वा सामान्यस्य वा, कर्मफलम् अवश्यमेव भोक्तव्यम्। दशरथमरणं कर्मजागरूकतां शिक्षयति।',
    ),
  },
  9: {
    title: T('सामाजिक समरसता', 'Universal Brotherhood', 'सामाजिकसमरसता'),
    body: T(
      'धर्म और परमात्मा की दृष्टि में जाति, कुल या सामाजिक पद का कोई भेद नहीं। श्री राम और निषादराज गुह का आलिंगन भारत की शाश्वत एकात्मता का प्रतीक है।',
      'In the realm of Dharma and divine love, all artificial barriers of caste and status dissolve before the purity of a loving heart.',
      'धर्मदृष्टौ जातिकुलभेदाः न सन्ति। रामगुहयोः आलिङ्गनं सर्वमानवसमरसतायाः पावनं प्रतीकम्।',
    ),
  },
  10: {
    title: T('निश्छल भक्ति की शक्ति', 'Purity of Devotion', 'निश्छलभक्तिः'),
    body: T(
      'विद्वता और आडंबर से नहीं, अपितु केवट के सरल, निश्छल और समर्पित प्रेम से प्रभु प्रसन्न होते हैं। अहंकार-विहीन समर्पण ही मोक्ष का द्वार है।',
      'Intricate rituals and egoistic pride pale before the raw, loving innocence of a humble devotee. Complete surrender is the true gateway to liberation.',
      'आडम्बरेण न, अपि तु केवटस्य सरलभक्त्या एव प्रभुः प्रसीदति। निर्मलहृदयमेव ईश्वरप्राप्तेः द्वारम्।',
    ),
  },
  11: {
    title: T('सत्संग और मार्ग-दर्शन', 'Seeking Sacred Counsel', 'सत्सङ्गमहिम्'),
    body: T(
      'जीवन के अज्ञात और दुर्गम मार्गों पर महर्षि भारद्वाज जैसे ऋषियों और गुरुओं का मार्गदर्शन ही सही दिशा और आंतरिक शांति प्रदान करता है।',
      'When traversing bewildering wildernesses in life, seeking the blessings and clear guidance of wise sages (Bharadwaj) illuminates the path.',
      'जीवने सङ्कटसमये ज्ञानिनां गुरूणां च सङ्गतिः एव सम्यक् मार्गं प्रकाशयति।',
    ),
  },
  12: {
    title: T('प्रकृति के साथ तादात्म्य', 'Harmony with Nature', 'प्रकृत्या सह सामञ्जस्यम्'),
    body: T(
      'चित्रकूट के मंदाकिनी तट पर घास-फूस की कुटिया में भी परमात्मा ने परमानंद पाया। न्यूनतम आवश्यकताओं में प्रकृति के साथ जीना ही वास्तविक ऐश्वर्य है।',
      'Dwelling in a thatched grass cottage on the Mandakini river, Ram found supreme joy. Living in peaceful harmony with mother nature is true wealth.',
      'मन्दाकिनीतटे तृणकुट्यां निवसन् श्रीरामः आनन्दं प्राप्तवान्। प्रकृत्या सह सरलजीवनमेव वास्तविकं सुखम्।',
    ),
  },
  13: {
    title: T('त्याग की प्रतिस्पर्धा', 'The Nobility of Renunciation', 'त्यागप्रतिस्पर्धा'),
    body: T(
      'संसार सत्ता छीनने के लिए लड़ता है, किंतु राम और भरत एक-दूसरे के लिए राज्य त्यागने की होड़ में लगे थे। त्याग की यह भावना ही समाज को महान बनाती है।',
      'While ordinary minds wage war to conquer power, noble souls (Ram and Bharat) compete in self-sacrifice and fraternal love. Renunciation ennobles humanity.',
      'लोकाः राज्याय युध्यन्ते, किन्तु रामभरतौ त्यागाय स्पर्धेते स्म। त्यागभावनया एव समाजः श्रेष्ठः भवति।',
    ),
  },
  14: {
    title: T('अन्याय के विरुद्ध अभयदान', 'Protecting the Peaceful', 'अभयदानम्'),
    body: T(
      'दण्डकारण्य में ऋषियों की अस्थियों का ढेर देखकर श्री राम ने असहायों की रक्षा और राक्षसों के संहार की प्रतिज्ञा ली। निर्बलों की रक्षा ही बलवान का धर्म है।',
      'Witnessing the suffering of peaceful sages in Dandakaranya, Ram took an unyielding vow to eradicate terror. The ultimate purpose of strength is to defend the vulnerable.',
      'मुनीनां रक्षणाय श्रीरामः अभयं प्रादात्। दीनानां रक्षणमेव समर्थस्य परमः धर्मः।',
    ),
  },
  15: {
    title: T('अमर बलिदान और निष्ठा', 'Heroic Sacrifice for Truth', 'अमरबलिदानम्'),
    body: T(
      'वृद्ध जटायु जानते थे कि रावण महाबलशाली है, फिर भी उन्होंने धर्म और नारी-रक्षा हेतु अपने प्राणों की आहुति दे दी। न्याय के लिए लड़ा गया संघर्ष कभी व्यर्थ नहीं जाता।',
      'Knowing that Ravana was invincible, elderly Jatayu still fought courageously to protect Mata Sita. Sacrificing oneself for justice earns eternal glory.',
      'रावणस्य सामर्थ्यं ज्ञात्वापि जटायुः धर्मरक्षार्थं प्राणान् तत्याज। न्यायसङ्ग्रामः सर्वदा वन्दनीयः।',
    ),
  },
  16: {
    title: T('अधर्म पर धर्म की विजय', 'Ultimate Triumph of Righteousness', 'धर्मस्य जयः'),
    body: T(
      'कितना भी शक्तिशाली अधर्म क्यों न हो, अंततः मर्यादा, सत्य और एकता (राम-सेना) की ही विजय होती है। रामराज्य का अर्थ है सर्वत्र शांति, न्याय और अभय।',
      'No matter how colossal or arrogant evil may appear, righteousness, truth, and unified brotherhood inevitably prevail, ushering in the golden age of peace (Ramrajya).',
      'अधर्मः कियद् अपि प्रबलो भवतु, अन्ते धर्मस्यैव जयः भवति। रामराज्यं सत्यस्य शान्तेः च शाश्वतः आदर्शः।',
    ),
  },
}
