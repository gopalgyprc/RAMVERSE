// Map-only dataset. The existing Journey and Places registries are not changed.
// Coordinates are approximate modern camera anchors, never asserted ancient GPS points.
export type MapText = { en: string; hi: string; sa: string }
export type MapSource = { label: string; url: string }
export type MapAttraction = { name: MapText; url: string }
export type MapStop = {
  slug: string; name: MapText; region: MapText; center: [number, number];
  zoom: number; kind: 'city' | 'tradition' | 'region'; summary: MapText;
  scripture: string; geography: MapSource; attractions: MapAttraction[]; image: string
}
export const SCRIPTURE_URL = 'https://heritage.iitk.ac.in/VRAM'
export const MAP_STOPS: MapStop[] = [
  {
    "slug": "ayodhya",
    "name": {
      "en": "Ayodhya Dham",
      "hi": "अयोध्या धाम",
      "sa": "अयोध्याधाम"
    },
    "region": {
      "en": "Uttar Pradesh, India",
      "hi": "उत्तर प्रदेश, भारत",
      "sa": "उत्तरप्रदेशः, भारतम्"
    },
    "center": [
      82.2,
      26.79
    ],
    "zoom": 6.45,
    "kind": "city",
    "summary": {
      "en": "The Ramayana describes Shri Ram leaving Ayodhya with Mata Sita and Shri Lakshman for exile.",
      "hi": "रामायण में श्रीराम, माता सीता और श्रीलक्ष्मण के अयोध्या से वनवास के लिए प्रस्थान का वर्णन है।",
      "sa": "रामायणे श्रीरामस्य सीतालक्ष्मणाभ्यां सह अयोध्यायाः वनवासाय प्रस्थानं वर्णितम्।"
    },
    "scripture": "Ayodhya Kanda, Sargas 41–46",
    "geography": {
      "label": "Ayodhya district administration",
      "url": "https://ayodhya.nic.in/about-district/"
    },
    "attractions": [
      {
        "name": {
          "en": "Kanak Bhawan",
          "hi": "कनक भवन",
          "sa": "कनकभवनम्"
        },
        "url": "https://ayodhya.nic.in/tourist-place/kanak-bhawan/"
      },
      {
        "name": {
          "en": "Hanuman Garhi",
          "hi": "हनुमान गढ़ी",
          "sa": "हनुमान्गढी"
        },
        "url": "https://ayodhya.nic.in/tourist-place/hanuman-garhi/"
      },
      {
        "name": {
          "en": "Ram Janmabhoomi",
          "hi": "राम जन्मभूमि",
          "sa": "रामजन्मभूमिः"
        },
        "url": "https://ayodhya.nic.in/gallery/sri-ram-janm-bhumi-mandir/"
      }
    ],
    "image": "/images/journey/scene-01-ayodhya.jpg"
  },
  {
    "slug": "shringverpur",
    "name": {
      "en": "Shringaverpur",
      "hi": "शृंगवेरपुर",
      "sa": "शृङ्गवेरपुरम्"
    },
    "region": {
      "en": "Prayagraj district, India",
      "hi": "प्रयागराज जिला, भारत",
      "sa": "प्रयागराजजनपदः, भारतम्"
    },
    "center": [
      81.64,
      25.59
    ],
    "zoom": 6.6,
    "kind": "tradition",
    "summary": {
      "en": "In the Ramayana, Nishadraj Guha welcomes Shri Ram, Mata Sita and Shri Lakshman at Shringaverapura before they cross the Ganga.",
      "hi": "रामायण के अनुसार शृंगवेरपुर में निषादराज गुह श्रीराम, माता सीता और श्रीलक्ष्मण का स्वागत करते हैं। इसके बाद तीनों गंगा पार करते हैं।",
      "sa": "रामायणे शृङ्गवेरपुरे निषादराजो गुहः श्रीरामं सीतां लक्ष्मणं च सत्करोति। ततस्ते त्रयो गङ्गां तरन्ति।"
    },
    "scripture": "Ayodhya Kanda, Sargas 50–52",
    "geography": {
      "label": "Prayagraj district administration",
      "url": "https://prayagraj.nic.in/development-block/"
    },
    "attractions": [
      {
        "name": {
          "en": "Shringaverpur sacred riverfront",
          "hi": "शृंगवेरपुर का पावन गंगा तट",
          "sa": "शृङ्गवेरपुरस्य गङ्गातटः"
        },
        "url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/prayagraj/shringverpur"
      }
    ],
    "image": "/images/journey/scene-02-shringverpur.jpg"
  },
  {
    "slug": "prayagraj",
    "name": {
      "en": "Prayagraj (Prayag)",
      "hi": "प्रयागराज (प्रयाग)",
      "sa": "प्रयागः"
    },
    "region": {
      "en": "Uttar Pradesh, India",
      "hi": "उत्तर प्रदेश, भारत",
      "sa": "उत्तरप्रदेशः, भारतम्"
    },
    "center": [
      81.85,
      25.44
    ],
    "zoom": 6.7,
    "kind": "tradition",
    "summary": {
      "en": "Shri Ram, Mata Sita and Shri Lakshman visit Sage Bharadwaj at the confluence of the Ganga and Yamuna before proceeding towards Chitrakoot.",
      "hi": "श्रीराम, माता सीता और श्रीलक्ष्मण गंगा-यमुना संगम के समीप महर्षि भारद्वाज से मिलकर चित्रकूट की ओर जाते हैं।",
      "sa": "श्रीरामः सीतालक्ष्मणाभ्यां सह गङ्गायमुनासङ्गमसमीपे भरद्वाजमुनिम् उपगच्छति। तस्य निर्देशेन ते चित्रकूटं प्रति गच्छन्ति।"
    },
    "scripture": "Ayodhya Kanda, Sarga 54",
    "geography": {
      "label": "Prayagraj district administration",
      "url": "https://prayagraj.nic.in/top-attractions/"
    },
    "attractions": [
      {
        "name": {
          "en": "Triveni Sangam",
          "hi": "त्रिवेणी संगम",
          "sa": "त्रिवेणीसङ्गमः"
        },
        "url": "https://prayagraj.nic.in/top-attractions/"
      },
      {
        "name": {
          "en": "Bharadwaj Ashram (Colonelganj)",
          "hi": "भारद्वाज आश्रम (कर्नलगंज)",
          "sa": "भरद्वाजाश्रमः (कर्नलगञ्ज्)"
        },
        "url": "https://prayagraj.nic.in/top-attractions/"
      },
      {
        "name": {
          "en": "Sankat Mochan Hanuman Temple (Daraganj)",
          "hi": "संकटमोचन हनुमान मंदिर (दारागंज)",
          "sa": "सङ्कटमोचनहनुमन्मन्दिरम् (दारागञ्ज्)"
        },
        "url": "https://prayagraj.nic.in/top-attractions/"
      }
    ],
    "image": "/images/journey/scene-03-prayagraj.jpg"
  },
  {
    "slug": "chitrakoot",
    "name": {
      "en": "Chitrakoot Dham",
      "hi": "चित्रकूट धाम",
      "sa": "चित्रकूटधाम"
    },
    "region": {
      "en": "Uttar Pradesh–Madhya Pradesh, India",
      "hi": "उत्तर प्रदेश–मध्य प्रदेश, भारत",
      "sa": "उत्तरप्रदेश-मध्यप्रदेशौ, भारतम्"
    },
    "center": [
      80.87,
      25.18
    ],
    "zoom": 6.5,
    "kind": "tradition",
    "summary": {
      "en": "The exiles establish a dwelling in Chitrakoot. The region is also associated with the meeting of Shri Ram and Bharat.",
      "hi": "चित्रकूट में वनवासियों का निवास स्थापित होता है। यह क्षेत्र श्रीराम और भरत के मिलन से भी जुड़ा है।",
      "sa": "चित्रकूटे लक्ष्मणः पर्णशालां निर्माति। तत्र श्रीरामः सीतालक्ष्मणाभ्यां सह निवसति। तत्रैव भरतः श्रीरामं पश्यति।"
    },
    "scripture": "Ayodhya Kanda, Sargas 54–56, 99–101",
    "geography": {
      "label": "Chitrakoot district administration",
      "url": "https://chitrakoot.nic.in/places-of-interest/"
    },
    "attractions": [
      {
        "name": {
          "en": "Kamadgiri",
          "hi": "कामदगिरि",
          "sa": "कामदगिरिः"
        },
        "url": "https://chitrakoot.nic.in/places-of-interest/"
      },
      {
        "name": {
          "en": "Ramghat",
          "hi": "रामघाट",
          "sa": "रामघट्टः"
        },
        "url": "https://chitrakoot.nic.in/places-of-interest/"
      },
      {
        "name": {
          "en": "Bharat Milap Mandir",
          "hi": "भरत मिलाप मंदिर",
          "sa": "भरतमिलापमन्दिरम्"
        },
        "url": "https://chitrakoot.nic.in/chitrakoot_tourism-2/"
      },
      {
        "name": {
          "en": "Sati Anasuya Ashram",
          "hi": "सती अनसूया आश्रम",
          "sa": "सती अनसूया आश्रमः"
        },
        "url": "https://chitrakoot.nic.in/tourist-place/sati-anasuya/"
      },
      {
        "name": {
          "en": "Gupt Godavari",
          "hi": "गुप्त गोदावरी",
          "sa": "गुप्तगोदावरी"
        },
        "url": "https://chitrakoot.nic.in/tourist-place/gupt-godavari/"
      }
    ],
    "image": "/images/journey/scene-04-chitrakoot.jpg"
  },
  {
    "slug": "dandakaranya",
    "name": {
      "en": "Dandakaranya",
      "hi": "दण्डकारण्य",
      "sa": "दण्डकारण्यम्"
    },
    "region": {
      "en": "East-central India (regional view)",
      "hi": "पूर्व-मध्य भारत (क्षेत्रीय दृश्य)",
      "sa": "पूर्वमध्यभारतस्य प्रदेशः"
    },
    "center": [
      81.5,
      20.0
    ],
    "zoom": 4.9,
    "kind": "region",
    "summary": {
      "en": "The Aranya Kanda opens with the family entering the Dandaka forest and being received by sages. Its ancient extent is not precisely known.",
      "hi": "अरण्यकाण्ड के आरम्भ में श्रीराम, माता सीता और श्रीलक्ष्मण दण्डक वन में प्रवेश करते हैं और ऋषियों से मिलते हैं। प्राचीन वन की सटीक सीमा निश्चित नहीं है।",
      "sa": "अरण्यकाण्डस्य आरम्भे श्रीरामः सीतालक्ष्मणाभ्यां सह दण्डकारण्यं प्रविशति। ऋषयस्तान् सत्कुर्वन्ति। प्राचीनस्य वनस्य सीमाः निश्चिततया न ज्ञायन्ते।"
    },
    "scripture": "Aranya Kanda, Sarga 1",
    "geography": {
      "label": "Chhattisgarh Tourism Board: Kanker and the Dandakaranya tradition",
      "url": "https://tourism.cgstate.gov.in/destinations/Kanker"
    },
    "attractions": [],
    "image": "/images/journey/scene-05-dandakaranya.jpg"
  },
  {
    "slug": "panchavati",
    "name": {
      "en": "Panchavati (Nashik)",
      "hi": "पंचवटी (नाशिक)",
      "sa": "पञ्चवटी (नासिक)"
    },
    "region": {
      "en": "Maharashtra, India",
      "hi": "महाराष्ट्र, भारत",
      "sa": "महाराष्ट्रम्, भारतम्"
    },
    "center": [
      73.79,
      20.01
    ],
    "zoom": 6.5,
    "kind": "tradition",
    "summary": {
      "en": "The epic describes the three settling at Panchavati on the Godavari. Nashik's Panchavati is traditionally identified with this abode.",
      "hi": "रामायण में तीनों के गोदावरी के तट पर पंचवटी में रहने का वर्णन है। नाशिक की पंचवटी को परम्परा से इस स्थान से जोड़ा जाता है।",
      "sa": "रामायणे श्रीरामः सीतालक्ष्मणाभ्यां सह गोदावरीतटे पञ्चवट्यां निवसति। परम्परया नासिकनगरस्य पञ्चवटी तदेव स्थानम् इति मन्यते।"
    },
    "scripture": "Aranya Kanda, Sarga 15",
    "geography": {
      "label": "Incredible India: Panchavati",
      "url": "https://www.incredibleindia.gov.in/en/maharashtra/nashik/panchvati"
    },
    "attractions": [
      {
        "name": {
          "en": "Kalaram Mandir",
          "hi": "कालाराम मंदिर",
          "sa": "कालाराममन्दिरम्"
        },
        "url": "https://simhasthamahakumbh.maharashtra.gov.in/panchavati-and-the-ramayana-connection"
      },
      {
        "name": {
          "en": "Sita Gufa",
          "hi": "सीता गुफा",
          "sa": "सीतागुहा"
        },
        "url": "https://simhasthamahakumbh.maharashtra.gov.in/panchavati-and-the-ramayana-connection"
      },
      {
        "name": {
          "en": "Tapovan",
          "hi": "तपोवन",
          "sa": "तपोवनम्"
        },
        "url": "https://simhasthamahakumbh.maharashtra.gov.in/panchavati-and-the-ramayana-connection"
      }
    ],
    "image": "/images/journey/scene-06-panchavati.jpg"
  },
  {
    "slug": "kishkindha",
    "name": {
      "en": "Kishkindha (Hampi region)",
      "hi": "किष्किन्धा (हम्पी क्षेत्र)",
      "sa": "किष्किन्धा (हम्पीप्रदेशः)"
    },
    "region": {
      "en": "Karnataka, India",
      "hi": "कर्नाटक, भारत",
      "sa": "कर्णाटकम्, भारतम्"
    },
    "center": [
      76.46,
      15.34
    ],
    "zoom": 6.3,
    "kind": "tradition",
    "summary": {
      "en": "The Kishkindha Kanda describes Shri Ram meeting Shri Hanuman and forming an alliance with Sugriva. The Hampi–Anegundi region is a traditional identification.",
      "hi": "किष्किन्धाकाण्ड में श्रीराम की श्रीहनुमान से भेंट और सुग्रीव से मित्रता का वर्णन है। हम्पी-अनेगुंडी क्षेत्र की पहचान परम्परा पर आधारित है।",
      "sa": "किष्किन्धाकाण्डे श्रीरामः हनुमन्तं पश्यति, सुग्रीवेण च सख्यं करोति। हम्पी-अनेगुण्डीप्रदेशः परम्परया किष्किन्धा इति मन्यते।"
    },
    "scripture": "Kishkindha Kanda, Sargas 3–5",
    "geography": {
      "label": "Karnataka Tourism: Anegundi",
      "url": "https://karnatakatourism.org/en/destinations/anegundi/"
    },
    "attractions": [
      {
        "name": {
          "en": "Pampa Sarovar",
          "hi": "पंपा सरोवर",
          "sa": "पम्पासरोवरम्"
        },
        "url": "https://koppal.nic.in/en/tourist-place/pampa-sarovar/"
      },
      {
        "name": {
          "en": "Anjanadri Hill",
          "hi": "अंजनाद्रि पर्वत",
          "sa": "अञ्जनाद्रिः"
        },
        "url": "https://karnatakatourism.org/en/attractions/anjanadri-hill/"
      }
    ],
    "image": "/images/journey/scene-07-kishkindha.jpg"
  },
  {
    "slug": "rameshwaram",
    "name": {
      "en": "Rameswaram & Ram Setu",
      "hi": "रामेश्वरम् एवं राम सेतु",
      "sa": "रामेश्वरं सेतुबन्धश्च"
    },
    "region": {
      "en": "Tamil Nadu, India",
      "hi": "तमिलनाडु, भारत",
      "sa": "तमिळनाडुः, भारतम्"
    },
    "center": [
      79.31,
      9.29
    ],
    "zoom": 6.3,
    "kind": "tradition",
    "summary": {
      "en": "The Yuddha Kanda describes building a bridge and crossing the ocean. Rameswaram is traditionally associated with the southern departure region.",
      "hi": "युद्धकाण्ड में सेतु निर्माण और समुद्र पार करने का वर्णन है। रामेश्वरम् को परम्परा से दक्षिणी प्रस्थान क्षेत्र माना जाता है।",
      "sa": "युद्धकाण्डे सेतुनिर्माणं समुद्रतरणं च वर्णितम्। परम्परया रामेश्वरं सेतुनिर्माणस्य आरम्भस्थलेन सम्बद्धं मन्यते।"
    },
    "scripture": "Yuddha Kanda, Sargas 4 and 22",
    "geography": {
      "label": "Ramanathapuram district administration",
      "url": "https://ramanathapuram.nic.in/places-of-interest/"
    },
    "attractions": [
      {
        "name": {
          "en": "Ramanathaswamy Temple",
          "hi": "रामनाथस्वामी मंदिर",
          "sa": "रामनाथस्वामिमन्दिरम्"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/ramanathaswamy-temple/"
      },
      {
        "name": {
          "en": "Agni Theertham",
          "hi": "अग्नि तीर्थ",
          "sa": "अग्नितीर्थम्"
        },
        "url": "https://ramanathapuram.nic.in/places-of-interest/"
      },
      {
        "name": {
          "en": "Dhanushkodi",
          "hi": "धनुष्कोडि",
          "sa": "धनुष्कोटिः"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/dhanushkodi/"
      },
      {
        "name": {
          "en": "Kothandaramaswamy Temple",
          "hi": "कोदण्डरामस्वामी मंदिर",
          "sa": "कोदण्डरामस्वामिमन्दिरम्"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/dhanushkodi/"
      }
    ],
    "image": "/images/journey/scene-08-rameshwaram.jpg"
  },
  {
    "slug": "lanka",
    "name": {
      "en": "Lanka",
      "hi": "लंका",
      "sa": "लङ्का"
    },
    "region": {
      "en": "Sri Lanka (traditional regional view)",
      "hi": "श्रीलंका (पारम्परिक क्षेत्रीय दृश्य)",
      "sa": "श्रीलङ्का (पारम्परिकप्रदेशः)"
    },
    "center": [
      80.7,
      7.0
    ],
    "zoom": 5.0,
    "kind": "region",
    "summary": {
      "en": "The Yuddha Kanda describes the defeat of Ravana and reunion with Mata Sita. Modern Sri Lanka contains pilgrimage traditions associated with the epic; no exact ancient site is asserted.",
      "hi": "युद्धकाण्ड में रावण के वध और माता सीता से पुनर्मिलन का वर्णन है। आधुनिक श्रीलंका में रामायण से जुड़ी तीर्थ परम्पराएँ हैं; कोई सटीक प्राचीन स्थल निश्चित नहीं बताया गया है।",
      "sa": "युद्धकाण्डे रावणस्य वधः श्रीरामस्य सीतया सह पुनः समागमश्च वर्णितौ। आधुनिकश्रीलङ्कायां रामायणसम्बद्धाः तीर्थपरम्पराः सन्ति। प्राचीनं स्थानं निश्चिततया न ज्ञायते।"
    },
    "scripture": "Yuddha Kanda, Sargas 111, 117–121",
    "geography": {
      "label": "Sri Lanka Urban Development Authority: Nuwara Eliya Development Plan",
      "url": "https://www.uda.gov.lk/attachments/dev-plans-2021-2030/Nuwara%20Eliya.pdf#page=87"
    },
    "attractions": [
      {
        "name": {
          "en": "Seetha Amman Kovil (Seetha Eliya)",
          "hi": "सीता अम्मन कोविल (सीता एलिया)",
          "sa": "सीता अम्मन् मन्दिरम्"
        },
        "url": "https://www.selalihiniwasanthaya.gov.lk/attractions/"
      }
    ],
    "image": "/images/journey/scene-09-ayodhya-return.jpg"
  }
]
export const READ_MS = 8000
export const MOVE_MS = 2500
export const OVERVIEW_BOUNDS: [[number, number], [number, number]] = [[72.0, 5.5], [84.0, 28.5]]
export const MAP_TILE_URL = 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_NextGeneration/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg'
export const MAP_CREDIT = 'https://nasa-gibs.github.io/gibs-api-docs/'
export const MAP_ATTRIBUTION = `<a href="${MAP_CREDIT}" target="_blank" rel="noopener noreferrer">NASA EOSDIS GIBS / Blue Marble</a>`
export const mapStopIndex = (slug?: string) => MAP_STOPS.findIndex(s => s.slug === slug)
export const mapStopHref = (slug: string) => '/map/' + slug

export const mapCopy = {
  title: { en: 'In the footsteps of Shri Ram', hi: 'श्रीराम के पदचिह्नों पर', sa: 'श्रीरामस्य पदचिह्नेषु' },
  subtitle: { en: 'Nine milestones of the sacred journey', hi: 'पावन यात्रा के नौ प्रमुख पड़ाव', sa: 'पवित्रयात्रायाः नव स्थलानि' },
  play: { en: 'Resume', hi: 'जारी रखें', sa: 'यात्रां पुनः प्रवर्तयतु' },
  pause: { en: 'Pause', hi: 'विराम', sa: 'विरामः' },
  previous: { en: 'Previous', hi: 'पिछला', sa: 'पूर्वम्' },
  next: { en: 'Next', hi: 'अगला', sa: 'अग्रिमम्' },
  restart: { en: 'Restart', hi: 'पुनः आरम्भ', sa: 'पुनरारम्भः' },
  explore: { en: 'Explore destination', hi: 'स्थान का विवरण देखें', sa: 'स्थलविवरणम्' },
  all: { en: 'All destinations', hi: 'सभी पड़ाव', sa: 'सर्वाणि स्थलानि' },
  loading: { en: 'Loading satellite map…', hi: 'उपग्रह मानचित्र लोड हो रहा है…', sa: 'उपग्रहमानचित्रं सज्जं भवति…' },
  fallback: { en: 'Using the local 2D map', hi: 'स्थानीय द्वि-आयामी मानचित्र', sa: 'स्थानीयं द्विविमीयं मानचित्रम्' },
  disclaimer: { en: 'Illustrative journey connecting approximate modern locations and traditional regional associations; not a verified ancient itinerary.', hi: 'यह यात्रा आधुनिक स्थानों और पारम्परिक क्षेत्रीय मान्यताओं का सांकेतिक चित्रण है; यह प्रमाणित प्राचीन यात्रा मार्ग नहीं है।', sa: 'आधुनिकस्थलानां पारम्परिकप्रदेशानां च सांकेतिकयात्रा; न प्रमाणितः प्राचीनमार्गः।' },
  approximate: { en: 'Approximate modern location', hi: 'आधुनिक स्थान (अनुमानित)', sa: 'आधुनिकस्थलम् (आनुमानिकम्)' },
  traditional: { en: 'Traditional geographical association', hi: 'पारम्परिक भौगोलिक पहचान', sa: 'पारम्परिकभौगोलिकसम्बन्धः' },
  regional: { en: 'Illustrative regional focus, not an exact site', hi: 'सांकेतिक क्षेत्रीय केंद्र, सटीक स्थल नहीं', sa: 'सांकेतिकप्रदेशकेन्द्रम्, न निश्चितस्थलम्' },
  back: { en: 'Return to map', hi: 'मानचित्र पर लौटें', sa: 'मानचित्रं प्रति' },
  sources: { en: 'Sources and references', hi: 'स्रोत और सन्दर्भ', sa: 'स्रोतांसि सन्दर्भाश्च' },
  sacred: { en: 'Sacred places to visit', hi: 'दर्शनीय तीर्थ स्थल', sa: 'दर्शनीयानि तीर्थस्थलानि' },
  noSites: { en: 'No specific local site is listed until its geographical association can be responsibly verified.', hi: 'भौगोलिक पहचान की पुष्टि होने तक किसी विशिष्ट स्थानीय स्थल को सूचीबद्ध नहीं किया गया है।', sa: 'भौगोलिकसम्बन्धस्य पुष्टिं विना विशिष्टस्थलं न निर्दिश्यते।' },
  visitNote: { en: 'Modern pilgrimage sites and traditional associations; check local guidance before travelling.', hi: 'आधुनिक तीर्थ स्थल और पारम्परिक मान्यताएँ; यात्रा से पहले स्थानीय जानकारी देखें।', sa: 'आधुनिकतीर्थस्थलानि पारम्परिकसम्बन्धाश्च; यात्रायाः पूर्वं स्थानीयसूचनां पश्यन्तु।' },
  story: { en: 'Ramayana connection', hi: 'रामायण से सम्बन्ध', sa: 'रामायणसम्बन्धः' },
} satisfies Record<string, MapText>
export function locationLabel(stop: MapStop): MapText {
  return stop.kind === 'region' ? mapCopy.regional : stop.kind === 'tradition' ? mapCopy.traditional : mapCopy.approximate
}
