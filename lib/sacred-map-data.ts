export type MapText = { en: string; hi: string; sa: string }
export type MapSource = { label: string; url: string }
export type MapAttraction = {
  name: MapText; url: string;
  verification?: {
    linkType: 'published_detail' | 'published_guide_section' | 'mapped_place';
    sourceUrl: string; checkedOn: string; visitScope?: 'regional_excursion';
  };
}
export type MapStop = {
  slug: string; name: MapText; region: MapText; center: [number, number];
  zoom: number; kind: 'city' | 'tradition' | 'region'; summary: MapText;
  scripture: string; geography: MapSource; attractions: MapAttraction[]; image: string;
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
      82.194438,
      26.795563
    ],
    "zoom": 6.45,
    "kind": "city",
    "summary": {
      "en": "Ayodhya is Shri Ram’s birthplace in the Ramayana and the starting point of his exile. The modern Ram Janmabhoomi temple commemorates his birthplace.",
      "hi": "रामायण के अनुसार अयोध्या श्रीराम की जन्मभूमि और वनवास का प्रस्थान स्थल है। आधुनिक राम जन्मभूमि मंदिर इस स्मृति को समर्पित है।",
      "sa": "रामायणे अयोध्या श्रीरामस्य जन्मभूमिः वनवासप्रस्थानस्थलं च। आधुनिकं रामजन्मभूमिमन्दिरं तत्स्मारकम्।"
    },
    "scripture": "Bala Kanda 18; Ayodhya Kanda 41–46: birth and departure from Ayodhya.",
    "geography": {
      "label": "google.com",
      "url": "https://www.google.com/maps/search/ram%2Bmandir/data%3D%214m2%213m1%211s0x3be7b64a9f3b67a9%3A0x28608ca94599266a"
    },
    "attractions": [
      {
        "name": {
          "en": "Kanak Bhawan",
          "hi": "कनक भवन",
          "sa": "कनकभवनम्"
        },
        "url": "https://ayodhya.nic.in/tourist-place/kanak-bhawan/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ayodhya.nic.in/tourist-place/kanak-bhawan/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Hanuman Garhi",
          "hi": "हनुमान गढ़ी",
          "sa": "हनुमान्गढी"
        },
        "url": "https://ayodhya.nic.in/tourist-place/hanuman-garhi/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ayodhya.nic.in/tourist-place/hanuman-garhi/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Shri Ram Janmabhoomi Mandir",
          "hi": "श्री राम जन्मभूमि मंदिर",
          "sa": "श्रीरामजन्मभूमिमन्दिरम्"
        },
        "url": "https://www.pib.gov.in/FeaturesDeatils.aspx?ModuleId=2&NoteId=156167&lang=2&reg=48",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.pib.gov.in/FeaturesDeatils.aspx?ModuleId=2&NoteId=156167&lang=2&reg=48",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Nageshwar Nath Temple",
          "hi": "नागेश्वरनाथ मंदिर",
          "sa": "नागेश्वरनाथमन्दिरम्"
        },
        "url": "https://ayodhya.nic.in/tourist-place/nageshwar-nath-temple/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ayodhya.nic.in/tourist-place/nageshwar-nath-temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Ram Ki Paidi",
          "hi": "राम की पैड़ी",
          "sa": "रामस्य सोपानघट्टः"
        },
        "url": "https://ayodhya.nic.in/tourist-place/ram-ki-paidi/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ayodhya.nic.in/tourist-place/ram-ki-paidi/",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/ayodhya.webp"
  },
  {
    "slug": "tamsa-ghat",
    "name": {
      "en": "Tamsa Ghat",
      "hi": "तमसा घाट",
      "sa": "तमसाघट्टः"
    },
    "region": {
      "en": "Uttar Pradesh, India",
      "hi": "उत्तर प्रदेश, भारत",
      "sa": "उत्तरप्रदेशः, भारतम्"
    },
    "center": [
      82.193542,
      26.646628
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "The Ramayana describes the first night of exile beside the Tamasa. Gaura Ghat is a local identification of this episode.",
      "hi": "रामायण में वनवास की पहली रात तमसा के तट पर बीतने का वर्णन है। स्थानीय मान्यता गौरा घाट को इस प्रसंग से जोड़ती है।",
      "sa": "रामायणे तमसातटे वनवासस्य प्रथमा रात्रिः वर्णिता। स्थानीयपरम्परा गौराघट्टं तेन प्रसङ्गेन सम्बध्नाति।"
    },
    "scripture": "Ayodhya Kanda 46: first night beside Tamasa.",
    "geography": {
      "label": "ayodhya-dham.in",
      "url": "https://www.ayodhya-dham.in/home/attractionDetail?id=24"
    },
    "attractions": [
      {
        "name": {
          "en": "Ram Janki Mandir, Gaura Ghat",
          "hi": "राम जानकी मंदिर, गौरा घाट",
          "sa": "रामजानकीमन्दिरम्, गौराघट्टः"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Ram%20Janki%20Mandir%20%28%20Gauraghat%29%2C%20J5XP%2B78H%2C%20Bikapur%2C%20Uttar%20Pradesh%20224204%2C%20India&query_place_id=ChIJZTMCVQALmjkRCJVMXafPpOA",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Ram%20Janki%20Mandir%20%28%20Gauraghat%29%2C%20J5XP%2B78H%2C%20Bikapur%2C%20Uttar%20Pradesh%20224204%2C%20India&query_place_id=ChIJZTMCVQALmjkRCJVMXafPpOA",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Hanuman Mandir, Gaura Ghat",
          "hi": "हनुमान मंदिर, गौरा घाट",
          "sa": "हनुमन्मन्दिरम्, गौराघट्टः"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Hanuman%20Mandir%2C%20J5WV%2BJCP%2C%20Unnamed%20Road%2C%20Gaura%20Ghat%2C%20Uttar%20Pradesh%20224204%2C%20India&query_place_id=ChIJk3gb20ULmjkRXZ4iAE_LXCU",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Hanuman%20Mandir%2C%20J5WV%2BJCP%2C%20Unnamed%20Road%2C%20Gaura%20Ghat%2C%20Uttar%20Pradesh%20224204%2C%20India&query_place_id=ChIJk3gb20ULmjkRXZ4iAE_LXCU",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Bharat Kund, Nandigram",
          "hi": "भरत कुंड, नंदीग्राम",
          "sa": "भरतकुण्डम्, नन्दिग्रामः"
        },
        "url": "https://www.ayodhya-dham.in/home/attractionDetail?id=23",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.ayodhya-dham.in/home/attractionDetail?id=23",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Surya Kund, Darshan Nagar",
          "hi": "सूर्य कुंड, दर्शन नगर",
          "sa": "सूर्यकुण्डम्, दर्शननगरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Surya%20Kund%2C%20Harlalka%20Rd%2C%20Darshan%20Nagar%2C%20Ayodhya%2C%20Shanawa%2C%20Uttar%20Pradesh%20224135%2C%20India&query_place_id=ChIJw8isuB4ImjkR6EqHAAgKffU",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Surya%20Kund%2C%20Harlalka%20Rd%2C%20Darshan%20Nagar%2C%20Ayodhya%2C%20Shanawa%2C%20Uttar%20Pradesh%20224135%2C%20India&query_place_id=ChIJw8isuB4ImjkR6EqHAAgKffU",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Guptar Ghat, Ayodhya (regional excursion)",
          "hi": "गुप्तार घाट, अयोध्या (क्षेत्रीय भ्रमण)",
          "sa": "गुप्तारघट्टः, अयोध्या (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/ayodhya/guptar-ghat",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.incredibleindia.gov.in/en/uttar-pradesh/ayodhya/guptar-ghat",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/tamsa-ghat.webp"
  },
  {
    "slug": "shringverpur",
    "name": {
      "en": "Shringaverpur",
      "hi": "शृंगवेरपुर",
      "sa": "शृङ्गवेरपुरम्"
    },
    "region": {
      "en": "Uttar Pradesh, India",
      "hi": "उत्तर प्रदेश, भारत",
      "sa": "उत्तरप्रदेशः, भारतम्"
    },
    "center": [
      81.63939,
      25.58951
    ],
    "zoom": 6.6,
    "kind": "tradition",
    "summary": {
      "en": "The Ramayana recounts Guha welcoming Shri Ram and the Ganga crossing. Shri Ram Ghat commemorates this tradition.",
      "hi": "रामायण में निषादराज गुह के स्वागत और गंगा पार करने का वर्णन है। श्रीराम घाट इस परम्परा से जुड़ा है।",
      "sa": "रामायणे गुहेन श्रीरामस्य स्वागतं गङ्गातरणं च वर्णितम्। श्रीरामघट्टः तत्परम्परया सम्बद्धः।"
    },
    "scripture": "Ayodhya Kanda 50–52: welcome by Guha and crossing Ganga.",
    "geography": {
      "label": "voiceofvillage.com",
      "url": "https://www.voiceofvillage.com/temples/uttar-pradesh/prayagraj/shri-ram-ghat-shringverpur-56547"
    },
    "attractions": [
      {
        "name": {
          "en": "Shringi Rishi Ashram, Shringverpur Dham",
          "hi": "शृंगी ऋषि आश्रम, शृंगवेरपुर धाम",
          "sa": "शृङ्गिऋष्याश्रमः, शृङ्गवेरपुरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Shringverpur%20Dham%2C%20Shri%20Shringi%20Rishi%20Ashram%2C%20Shringverpur%2C%20Uttar%20Pradesh%20229411%2C%20India&query_place_id=ChIJs3RGWOHRmjkRBKME70nEE_U",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.incredibleindia.gov.in/en/uttar-pradesh/prayagraj/shringverpur",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Nishadraj Memorial Park and statue",
          "hi": "निषादराज स्मृति उद्यान और प्रतिमा",
          "sa": "निषादराजस्मृत्युद्यानं प्रतिमा च"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Nishadraj%20Ramji%20Statue%2C%20Park%2C%20Buripur%20Ramnager%2C%20Kachhar%2C%20Buripur%20Ramnager%20Kachhar%2C%20Uttar%20Pradesh%20229411%2C%20India&query_place_id=ChIJWbFk7YPRmjkRC_bANY6PGsc",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://cdn.s3waas.gov.in/s3cd00692c3bfe59267d5ecfac5310286c/uploads/2026/03/17727753489235.pdf#page=17",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Shri Ram Ghat, Shringverpur",
          "hi": "श्रीराम घाट, शृंगवेरपुर",
          "sa": "श्रीरामघट्टः, शृङ्गवेरपुरम्"
        },
        "url": "https://www.voiceofvillage.com/temples/uttar-pradesh/prayagraj/shri-ram-ghat-shringverpur-56547",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.voiceofvillage.com/temples/uttar-pradesh/prayagraj/shri-ram-ghat-shringverpur-56547",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Shringverpur archaeological water tanks",
          "hi": "शृंगवेरपुर पुरातात्त्विक जलाशय",
          "sa": "शृङ्गवेरपुरस्य पुरातत्त्वजलाशयाः"
        },
        "url": "https://cdn.s3waas.gov.in/s3cd00692c3bfe59267d5ecfac5310286c/uploads/2026/03/17727753489235.pdf#page=18",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://cdn.s3waas.gov.in/s3cd00692c3bfe59267d5ecfac5310286c/uploads/2026/03/17727753489235.pdf#page=18",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/shringaverpur.webp"
  },
  {
    "slug": "prayagraj",
    "name": {
      "en": "Prayagraj",
      "hi": "प्रयागराज",
      "sa": "प्रयागः"
    },
    "region": {
      "en": "Uttar Pradesh, India",
      "hi": "उत्तर प्रदेश, भारत",
      "sa": "उत्तरप्रदेशः, भारतम्"
    },
    "center": [
      81.85663,
      25.45969
    ],
    "zoom": 6.7,
    "kind": "tradition",
    "summary": {
      "en": "The Ramayana recounts Shri Ram visiting Maharishi Bharadwaj. The Colonelganj ashram is its traditional modern identification.",
      "hi": "रामायण में श्रीराम के महर्षि भरद्वाज के आश्रम जाने का वर्णन है। कर्नलगंज का आश्रम इसकी पारम्परिक पहचान है।",
      "sa": "रामायणे श्रीरामस्य भरद्वाजाश्रमगमनं वर्णितम्। कर्नलगञ्जस्थः आश्रमः तस्य पारम्परिकस्थलम्।"
    },
    "scripture": "Ayodhya Kanda 54: Shri Ram visits Bharadwaj.",
    "geography": {
      "label": "mandirmaps.com",
      "url": "https://www.mandirmaps.com/in/uttar-pradesh/prayagraj/p-76304277-188/"
    },
    "attractions": [
      {
        "name": {
          "en": "Triveni Sangam",
          "hi": "त्रिवेणी संगम",
          "sa": "त्रिवेणीसङ्गमः"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Shri%20Ganga%20Yamuna%20Saraswati%20Sangam%2C%20Prayagraj%2C%20CVGP%2B9VF%2C%20Sangam%20Marg%2C%20Near%20Sangam%20Ghat%2C%20Daraganj%2C%20Prayagraj%2C%20Uttar%20Pradesh%20211006%2C%20India&query_place_id=ChIJaeNiTrJKhTkRZ4ieEGu4JpY",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.incredibleindia.gov.in/en/uttar-pradesh/prayagraj",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Maharishi Bharadwaj Ashram, Colonelganj",
          "hi": "महर्षि भरद्वाज आश्रम, कर्नलगंज",
          "sa": "महर्षिभरद्वाजाश्रमः, कर्नलगञ्जः"
        },
        "url": "https://www.mandirmaps.com/in/uttar-pradesh/prayagraj/p-76304277-188/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.mandirmaps.com/in/uttar-pradesh/prayagraj/p-76304277-188/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Bade Hanuman Temple, Sangam",
          "hi": "बड़े हनुमान मंदिर, संगम",
          "sa": "बृहद्धनुमन्मन्दिरम्, सङ्गमः"
        },
        "url": "https://cdn.s3waas.gov.in/s3cd00692c3bfe59267d5ecfac5310286c/uploads/2023/12/2023120575.pdf#page=2",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://cdn.s3waas.gov.in/s3cd00692c3bfe59267d5ecfac5310286c/uploads/2023/12/2023120575.pdf#page=2",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Anand Bhawan",
          "hi": "आनंद भवन",
          "sa": "आनन्दभवनम्"
        },
        "url": "https://prayagraj.nic.in/tourist-place/anand-bhawan/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://prayagraj.nic.in/tourist-place/anand-bhawan/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Khusro Bagh",
          "hi": "खुसरो बाग",
          "sa": "खुसरोद्यानम्"
        },
        "url": "https://prayagraj.nic.in/tourist-place/khusro-bagh/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://prayagraj.nic.in/tourist-place/khusro-bagh/",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/prayagraj.webp"
  },
  {
    "slug": "chitrakoot",
    "name": {
      "en": "Chitrakoot",
      "hi": "चित्रकूट धाम",
      "sa": "चित्रकूटधाम"
    },
    "region": {
      "en": "Madhya Pradesh / Uttar Pradesh, India",
      "hi": "मध्य प्रदेश / उत्तर प्रदेश, भारत",
      "sa": "मध्यप्रदेशः / उत्तरप्रदेशः, भारतम्"
    },
    "center": [
      80.853118,
      25.171381
    ],
    "zoom": 6.5,
    "kind": "tradition",
    "summary": {
      "en": "Shri Ram, Mata Sita and Shri Lakshman dwell at Chitrakuta in the Ramayana. Kamadgiri is revered as part of sacred Chitrakoot.",
      "hi": "रामायण में श्रीराम, माता सीता और श्रीलक्ष्मण का चित्रकूट में निवास वर्णित है। कामदगिरि पवित्र चित्रकूट का पूजनीय स्थल है।",
      "sa": "रामायणे श्रीरामसीतालक्ष्मणानां चित्रकूटनिवासः वर्णितः। कामदगिरिः पवित्रचित्रकूटे पूज्यः।"
    },
    "scripture": "Ayodhya Kanda 56: dwelling at Chitrakuta.",
    "geography": {
      "label": "sd2.tourism.gov.in",
      "url": "https://sd2.tourism.gov.in/DocumentRepoFiles/MasterPlan/MPadf89d7d-01d2-4163-9a0e-44de62c400af.pdf#page=28"
    },
    "attractions": [
      {
        "name": {
          "en": "Kamadgiri / Kamtanath Temple",
          "hi": "कामदगिरि / कामतानाथ मंदिर",
          "sa": "कामदगिरिः / कामतानाथमन्दिरम्"
        },
        "url": "https://chitrakoot.nic.in/tourist-place/kamtanath/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://chitrakoot.nic.in/tourist-place/kamtanath/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Ram Ghat, Chitrakoot",
          "hi": "रामघाट, चित्रकूट",
          "sa": "रामघट्टः, चित्रकूटम्"
        },
        "url": "https://chitrakoot.nic.in/places-of-interest/#:~:text=RAM%20GHAT",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://chitrakoot.nic.in/places-of-interest/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Bharat Milap Mandir",
          "hi": "भरत मिलाप मंदिर",
          "sa": "भरतमिलापमन्दिरम्"
        },
        "url": "https://chitrakoot.nic.in/places-of-interest/#:~:text=BHARAT%20MILAP%20TEMPLE",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://chitrakoot.nic.in/places-of-interest/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Sati Anasuya Ashram",
          "hi": "सती अनुसूया आश्रम",
          "sa": "सतीअनसूयाश्रमः"
        },
        "url": "https://chitrakoot.nic.in/tourist-place/sati-anasuya/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://chitrakoot.nic.in/tourist-place/sati-anasuya/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Gupt Godavari Caves",
          "hi": "गुप्त गोदावरी गुफाएँ",
          "sa": "गुप्तगोदावरीगुहाः"
        },
        "url": "https://chitrakoot.nic.in/tourist-place/gupt-godavari/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://chitrakoot.nic.in/tourist-place/gupt-godavari/",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/chitrakoot.webp"
  },
  {
    "slug": "ramtek",
    "name": {
      "en": "Ramtek",
      "hi": "रामटेक",
      "sa": "रामटेकः"
    },
    "region": {
      "en": "Maharashtra, India",
      "hi": "महाराष्ट्र, भारत",
      "sa": "महाराष्ट्रम्, भारतम्"
    },
    "center": [
      79.3311,
      21.3989
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Local tradition identifies Ramgiri Hill at Ramtek with a stay by Shri Ram; no verse naming this modern temple has been verified.",
      "hi": "स्थानीय परम्परा रामटेक की रामगिरि पहाड़ी को श्रीराम के निवास से जोड़ती है। इस आधुनिक मंदिर का प्रत्यक्ष श्लोक सत्यापित नहीं है।",
      "sa": "स्थानीयपरम्परा रामगिरिं श्रीरामनिवासेन सम्बध्नाति। आधुनिकमन्दिरस्य प्रत्यक्षश्लोकः न सत्यापितः।"
    },
    "scripture": "No direct verse naming the modern temple verified.",
    "geography": {
      "label": "shriramstambh.com",
      "url": "https://www.shriramstambh.com/stambh-122/shrirammandir"
    },
    "attractions": [
      {
        "name": {
          "en": "Shri Ram Temple and Fort, Ramtek",
          "hi": "श्रीराम मंदिर और दुर्ग, रामटेक",
          "sa": "श्रीराममन्दिरं दुर्गश्च, रामटेकः"
        },
        "url": "https://maharashtratourism.gov.in/temple/ramtek-khindsi/#:~:text=Ramtek%20Fort%20Temple",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://maharashtratourism.gov.in/temple/ramtek-khindsi/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Khindsi Lake",
          "hi": "खिंडसी झील",
          "sa": "खिण्डसीसरः"
        },
        "url": "https://nagpur.gov.in/tourist-place/khindsi-lake/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://nagpur.gov.in/tourist-place/khindsi-lake/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Karpur Baoli",
          "hi": "कर्पूर बावड़ी",
          "sa": "कर्पूरवापी"
        },
        "url": "https://www.incredibleindia.gov.in/en/maharashtra/nagpur/karpur-baoli-ramtek",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.incredibleindia.gov.in/en/maharashtra/nagpur/karpur-baoli-ramtek",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Nagardhan Fort",
          "hi": "नगरधन किला",
          "sa": "नगरधनदुर्गम्"
        },
        "url": "https://maharashtratourism.gov.in/fort/nagardhan/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://maharashtratourism.gov.in/fort/nagardhan/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Sindoor Baoli",
          "hi": "सिंदूर बावड़ी",
          "sa": "सिन्दूरवापी"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Sindoor%20Baoli%20-%20Stepwell%2C%2098XM%2B5X2%2C%20opposite%20to%20Dattatraya%27s%20Temple%2C%20Ramtek%2C%20Maharashtra%20441106%2C%20India&query_place_id=ChIJc6Xn3Z_T1DsRtV3kuxxsHPw",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Sindoor%20Baoli%20-%20Stepwell%2C%2098XM%2B5X2%2C%20opposite%20to%20Dattatraya%27s%20Temple%2C%20Ramtek%2C%20Maharashtra%20441106%2C%20India&query_place_id=ChIJc6Xn3Z_T1DsRtV3kuxxsHPw",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/ramtek.webp"
  },
  {
    "slug": "raveri",
    "name": {
      "en": "Raveri",
      "hi": "रावेरी",
      "sa": "रावेरी"
    },
    "region": {
      "en": "Maharashtra, India",
      "hi": "महाराष्ट्र, भारत",
      "sa": "महाराष्ट्रम्, भारतम्"
    },
    "center": [
      78.5254401,
      20.3936394
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "The Sita Mata Temple is associated with Mata Sita and Lava-Kusha by local tradition. Shri Ram’s personal visit is not established.",
      "hi": "सीता माता मंदिर स्थानीय परम्परा में माता सीता और लव-कुश से जुड़ा है। श्रीराम का स्वयं यहाँ आना प्रमाणित नहीं है।",
      "sa": "सीतामातृमन्दिरं स्थानीयपरम्परया सीतालवकुशैः सम्बद्धम्। श्रीरामस्य स्वयमागमनं न प्रमाणितम्।"
    },
    "scripture": "Uttara Kanda contains Sita and Lava-Kusha episodes; no direct personal visit to this modern site verified.",
    "geography": {
      "label": "google.com",
      "url": "https://www.google.com/maps/place/Sita+Mata+Temple,+Raveri/@20.3936394,78.5254401,17z/data=!3m1!4b1!4m6!3m5!1s0x3bd39908dbb55a09:0x53e9165fa76efcb5!8m2!3d20.3936394!4d78.5254401!16s%2Fg%2F11byp62yk4"
    },
    "attractions": [
      {
        "name": {
          "en": "Sita Mata Temple, Raveri",
          "hi": "सीता माता मंदिर, रावेरी",
          "sa": "सीतामातृमन्दिरम्, रावेरी"
        },
        "url": "https://pilgrimdata.in/temple/sitamata-temple-raveri-ta-ralegaon-dist-yavatmal/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://pilgrimdata.in/temple/sitamata-temple-raveri-ta-ralegaon-dist-yavatmal/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Hanuman Mandir, Raveri",
          "hi": "हनुमान मंदिर, रावेरी",
          "sa": "हनुमन्मन्दिरम्, रावेरी"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Hanuman%20Mandir%20Raveri%2C%209GVF%2BGX7%2C%20Raver%2C%20Maharashtra%20445402%2C%20India&query_place_id=ChIJS_UGGCqZ0zsRT0IIUeUBzys",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://gunjan282.wordpress.com/2021/01/02/raveri-fortress-sita-mata-temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Raveri Fort (local ruins)",
          "hi": "रावेरी किला (स्थानीय अवशेष)",
          "sa": "रावेरीदुर्गः (स्थानीयावशेषाः)"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Raveri%20Fort%2C%209GVF%2BPQJ%2C%20Raver%2C%20Maharashtra%20445402%2C%20India&query_place_id=ChIJLWdUFtKZ0zsRQPShIpPMFfQ",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://gunjan282.wordpress.com/2021/01/02/raveri-fortress-sita-mata-temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Datta Mandir, Raveri",
          "hi": "दत्त मंदिर, रावेरी",
          "sa": "दत्तमन्दिरम्, रावेरी"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Datta%20Mandir%20raveri%2C%209GVF%2B6GH%2C%20Raver%2C%20Maharashtra%20445402%2C%20India&query_place_id=ChIJP-buLQCZ0zsREoLEEMolLfo",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Datta%20Mandir%20raveri%2C%209GVF%2B6GH%2C%20Raver%2C%20Maharashtra%20445402%2C%20India&query_place_id=ChIJP-buLQCZ0zsREoLEEMolLfo",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Ram Mandir, Ralegaon",
          "hi": "राम मंदिर, रालेगांव",
          "sa": "राममन्दिरम्, रालेग्रामः"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Ram%20Mandir%2C%20CGF9%2BVX9%2C%20Ralegaon%2C%20Maharashtra%20445402%2C%20India&query_place_id=ChIJ1Vp1GICZ0zsRi-SpuQv-jkE",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Ram%20Mandir%2C%20CGF9%2BVX9%2C%20Ralegaon%2C%20Maharashtra%20445402%2C%20India&query_place_id=ChIJ1Vp1GICZ0zsRi-SpuQv-jkE",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/raveri.webp"
  },
  {
    "slug": "lonar",
    "name": {
      "en": "Lonar",
      "hi": "लोणार",
      "sa": "लोणारः"
    },
    "region": {
      "en": "Maharashtra, India",
      "hi": "महाराष्ट्र, भारत",
      "sa": "महाराष्ट्रम्, भारतम्"
    },
    "center": [
      76.515734,
      19.976413
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Local tradition associates Ramgaya Temple at Lonar with Shri Ram bathing here. The modern location is not directly named in a verified passage.",
      "hi": "स्थानीय मान्यता लोणार के रामगया मंदिर को श्रीराम के स्नान से जोड़ती है। आधुनिक स्थान का प्रत्यक्ष श्लोक सत्यापित नहीं है।",
      "sa": "स्थानीयपरम्परा रामगयामन्दिरं श्रीरामस्य स्नानेन सम्बध्नाति। आधुनिकस्थलस्य प्रत्यक्षश्लोकः न सत्यापितः।"
    },
    "scripture": "No direct modern Lonar/Ramgaya reference verified.",
    "geography": {
      "label": "trip.com",
      "url": "https://www.trip.com/travel-guide/attraction/buldhana/ramgaya-temple-lonar-141722587/"
    },
    "attractions": [
      {
        "name": {
          "en": "Lonar Crater Lake",
          "hi": "लोणार क्रेटर झील",
          "sa": "लोणारविवरसरः"
        },
        "url": "https://maharashtratourism.gov.in/nature/lonar-crater/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://maharashtratourism.gov.in/nature/lonar-crater/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Daitya Sudan Temple",
          "hi": "दैत्य सूदन मंदिर",
          "sa": "दैत्यसूदनमन्दिरम्"
        },
        "url": "https://indiacinehub.gov.in/location/lonar-crater-lake#:~:text=Daitya%20Sudan",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://indiacinehub.gov.in/location/lonar-crater-lake",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Dhar Tirth (Gomukh Temple)",
          "hi": "धार तीर्थ (गोमुख मंदिर)",
          "sa": "धारतीर्थम् (गोमुखमन्दिरम्)"
        },
        "url": "https://heritageuniversityofkerala.com/JournalPDF/Volume9/49.pdf#page=1",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://heritageuniversityofkerala.com/JournalPDF/Volume9/49.pdf#page=1",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Kamalja Devi Temple",
          "hi": "कमलजा देवी मंदिर",
          "sa": "कमलजादेवीमन्दिरम्"
        },
        "url": "https://pilgrimdata.in/temple/kamalja-devi-temple-lonar-tal-lonar-dist-buldana/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://pilgrimdata.in/temple/kamalja-devi-temple-lonar-tal-lonar-dist-buldana/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Motha Maruti Temple",
          "hi": "मोठा मारुति मंदिर",
          "sa": "मारुतिमन्दिरम् (मोठा)"
        },
        "url": "https://pilgrimdata.in/temple/big-maruti-temple-lonar-tal-lonar-dist-buldana/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://pilgrimdata.in/temple/big-maruti-temple-lonar-tal-lonar-dist-buldana/",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/lonar.webp"
  },
  {
    "slug": "panchavati",
    "name": {
      "en": "Nashik / Panchavati",
      "hi": "पंचवटी (नाशिक)",
      "sa": "पञ्चवटी (नासिक)"
    },
    "region": {
      "en": "Maharashtra, India",
      "hi": "महाराष्ट्र, भारत",
      "sa": "महाराष्ट्रम्, भारतम्"
    },
    "center": [
      73.792367,
      20.008033
    ],
    "zoom": 6.5,
    "kind": "tradition",
    "summary": {
      "en": "The Ramayana describes the residence at Panchavati. Ramkund in Nashik is traditionally associated with Shri Ram’s bathing.",
      "hi": "रामायण में पंचवटी में निवास का वर्णन है। नाशिक के रामकुंड को परम्परा श्रीराम के स्नान से जोड़ती है।",
      "sa": "रामायणे पञ्चवटीनिवासः वर्णितः। नासिकस्थं रामकुण्डं परम्परया श्रीरामस्नानेन सम्बद्धम्।"
    },
    "scripture": "Aranya Kanda 15–16: residence in Panchavati.",
    "geography": {
      "label": "mpcb.gov.in",
      "url": "https://www.mpcb.gov.in/sites/default/files/New%20NWMP%20%20Stations.pdf#page=6"
    },
    "attractions": [
      {
        "name": {
          "en": "Kalaram Mandir",
          "hi": "कालाराम मंदिर",
          "sa": "कालाराममन्दिरम्"
        },
        "url": "https://maharashtratourism.gov.in/temple/kalaram/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://maharashtratourism.gov.in/temple/kalaram/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Sita Gufa",
          "hi": "सीता गुफा",
          "sa": "सीतागुहा"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Sita%20Gufa%2C%20Sita%20Gufaa%20Rd%2C%20Panchavati%2C%20Nashik%2C%20Maharashtra%20422003%2C%20India&query_place_id=ChIJizKFmVPq3TsR-rsPkUiBIj4",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.incredibleindia.gov.in/en/maharashtra/nashik/panchvati",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Tapovan",
          "hi": "तपोवन",
          "sa": "तपोवनम्"
        },
        "url": "https://nashik.gov.in/en/tourism/places-of-interest/#:~:text=Tapovana",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://nashik.gov.in/en/tourism/places-of-interest/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Kapaleshwar Mahadev Temple",
          "hi": "कपालेश्वर महादेव मंदिर",
          "sa": "कपालेश्वरमहादेवमन्दिरम्"
        },
        "url": "https://nashik.gov.in/en/tourist-place/panchvati/#:~:text=Kapaleshwar%20temple",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://nashik.gov.in/en/tourist-place/panchvati/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Naroshankar Temple",
          "hi": "नारोशंकर मंदिर",
          "sa": "नारोशङ्करमन्दिरम्"
        },
        "url": "https://nashik.gov.in/en/tourist-place/panchvati/#:~:text=Naroshankar%20temple",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://nashik.gov.in/en/tourist-place/panchvati/",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/panchavati.webp"
  },
  {
    "slug": "mumbai",
    "name": {
      "en": "Mumbai",
      "hi": "मुंबई",
      "sa": "मुम्बई"
    },
    "region": {
      "en": "Maharashtra, India",
      "hi": "महाराष्ट्र, भारत",
      "sa": "महाराष्ट्रम्, भारतम्"
    },
    "center": [
      72.7937,
      18.9455
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Local tradition links Banganga Tank to a spring created by Shri Ram’s arrow. This modern place is not directly identified in a verified verse.",
      "hi": "स्थानीय मान्यता बाणगंगा को श्रीराम के बाण से प्रकट जलस्रोत से जोड़ती है। आधुनिक स्थल का प्रत्यक्ष श्लोक सत्यापित नहीं है।",
      "sa": "स्थानीयपरम्परा बाणगङ्गां श्रीरामबाणेन प्रकटितेन जलस्रोतेन सम्बध्नाति। प्रत्यक्षश्लोकः न सत्यापितः।"
    },
    "scripture": "No direct Valmiki reference to Mumbai/Banganga verified.",
    "geography": {
      "label": "mapcarta.com",
      "url": "https://mapcarta.com/W38718204"
    },
    "attractions": [
      {
        "name": {
          "en": "Walkeshwar Temple",
          "hi": "वालकेश्वर मंदिर",
          "sa": "वालकेश्वरमन्दिरम्"
        },
        "url": "https://portal.mcgm.gov.in/irj/go/km/docs/documents/D%20Ward/Heritage-Sites/Heritage-28.pdf#page=1",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://portal.mcgm.gov.in/irj/go/km/docs/documents/D%20Ward/Heritage-Sites/Heritage-28.pdf#page=1",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Babulnath Temple",
          "hi": "बाबुलनाथ मंदिर",
          "sa": "बाबुलनाथमन्दिरम्"
        },
        "url": "https://portal.mcgm.gov.in/irj/go/km/docs/documents/D%20Ward/Heritage-Sites/Heritage-33.pdf#page=1",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://portal.mcgm.gov.in/irj/go/km/docs/documents/D%20Ward/Heritage-Sites/Heritage-33.pdf#page=1",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Hanging Gardens",
          "hi": "हैंगिंग गार्डन",
          "sa": "हैङ्गिङ्गुद्यानम्"
        },
        "url": "https://www.incredibleindia.gov.in/en/maharashtra/mumbai/hanging-gardens",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.incredibleindia.gov.in/en/maharashtra/mumbai/hanging-gardens",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Kamala Nehru Park",
          "hi": "कमला नेहरू पार्क",
          "sa": "कमलानेहरूद्यानम्"
        },
        "url": "https://www.gpsmycity.com/attractions/kamala-nehru-park-23178.html",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.gpsmycity.com/attractions/kamala-nehru-park-23178.html",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/mumbai.webp"
  },
  {
    "slug": "barshi",
    "name": {
      "en": "Barshi",
      "hi": "बार्शी",
      "sa": "बार्शी"
    },
    "region": {
      "en": "Maharashtra, India",
      "hi": "महाराष्ट्र, भारत",
      "sa": "महाराष्ट्रम्, भारतम्"
    },
    "center": [
      75.6879956,
      18.2342356
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "A documented local belief connects Barshi with Shri Ram passing through the area. Bhagwant Mandir is a modern visitor landmark, not a confirmed stay site.",
      "hi": "प्रलेखित स्थानीय मान्यता बार्शी को श्रीराम के मार्ग से जोड़ती है। भगवंत मंदिर आधुनिक दर्शनीय स्थल है, प्रमाणित निवास स्थल नहीं।",
      "sa": "स्थानीयपरम्परा बार्शीं श्रीराममार्गेण सम्बध्नाति। भगवन्तमन्दिरम् आधुनिकं दर्शनीयस्थलम्, न प्रमाणितनिवासः।"
    },
    "scripture": "No passage in the Valmiki Ramayana specifically identifying modern Barshi or Bhagwant Mandir has been verified.",
    "geography": {
      "label": "hundily.com",
      "url": "https://hundily.com/en/temples/ram-barshi"
    },
    "attractions": [
      {
        "name": {
          "en": "Shri Bhagwant Mandir, Barshi",
          "hi": "श्री भगवंत मंदिर, बार्शी",
          "sa": "श्रीभगवन्तमन्दिरम्, बार्शी"
        },
        "url": "https://solapur.gov.in/en/tourist-place/barshi/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://solapur.gov.in/en/tourist-place/barshi/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Uttareshwar Mahadev Temple",
          "hi": "उत्तरेश्वर महादेव मंदिर",
          "sa": "उत्तरेश्वरमहादेवमन्दिरम्"
        },
        "url": "https://pilgrimdata.in/temple/uttareshwar-mahadev-temple-barshi-city-tal-barshi-dist-solapur/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://pilgrimdata.in/temple/uttareshwar-mahadev-temple-barshi-city-tal-barshi-dist-solapur/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Bodhale Maharaj Samadhi Mandir, Dhamangaon",
          "hi": "बोधले महाराज समाधि मंदिर, धामणगांव",
          "sa": "बोधलेमहाराजसमाधिमन्दिरम्, धामणग्रामः"
        },
        "url": "https://pilgrimdata.in/temple/bodhale-maharaj-temple-dhamangaon-tal-barshi-dist-solapur/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://pilgrimdata.in/temple/bodhale-maharaj-temple-dhamangaon-tal-barshi-dist-solapur/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Laxmi-Sopan Garden, Barshi",
          "hi": "लक्ष्मी-सोपान उद्यान, बार्शी",
          "sa": "लक्ष्मीसोपानोद्यानम्, बार्शी"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Laxmi-Sopan%20Garden%20Barshi.%2C%20Jamgaon%20Rd%2C%20Sambhaji%20Nagar%2C%20Barshi%2C%20Maharashtra%20413401%2C%20India&query_place_id=ChIJPZrzV5xVxDsRFUjH6MMY9Lk",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Laxmi-Sopan%20Garden%20Barshi.%2C%20Jamgaon%20Rd%2C%20Sambhaji%20Nagar%2C%20Barshi%2C%20Maharashtra%20413401%2C%20India&query_place_id=ChIJPZrzV5xVxDsRFUjH6MMY9Lk",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/barshi.webp"
  },
  {
    "slug": "tuljapur",
    "name": {
      "en": "Tuljapur",
      "hi": "तुलजापुर",
      "sa": "तुलजापुरम्"
    },
    "region": {
      "en": "Maharashtra, India",
      "hi": "महाराष्ट्र, भारत",
      "sa": "महाराष्ट्रम्, भारतम्"
    },
    "center": [
      76.125641,
      18.011386
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Local tradition says Goddess Bhavani guided and blessed Shri Ram in his search for Sita. The Tulja Bhavani temple commemorates that belief.",
      "hi": "स्थानीय मान्यता के अनुसार देवी भवानी ने सीता की खोज में श्रीराम को आशीर्वाद और मार्गदर्शन दिया। तुलजा भवानी मंदिर इस मान्यता से जुड़ा है।",
      "sa": "स्थानीयपरम्परानुसारं भवानीदेवी सीतान्वेषणे श्रीरामम् अनुगृहीतवती। तुलजाभवानीमन्दिरं तत्परम्परया सम्बद्धम्।"
    },
    "scripture": "No direct modern Tuljapur reference verified.",
    "geography": {
      "label": "en.wikipedia.org",
      "url": "https://en.wikipedia.org/wiki/Tulja_Bhavani_Temple"
    },
    "attractions": [
      {
        "name": {
          "en": "Tulja Bhavani Temple",
          "hi": "तुलजा भवानी मंदिर",
          "sa": "तुलजाभवानीमन्दिरम्"
        },
        "url": "https://zpdharashiv.maharashtra.gov.in/en/places-centres/tuljabhavani-mandir/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://zpdharashiv.maharashtra.gov.in/en/places-centres/tuljabhavani-mandir/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Ghatshila Temple",
          "hi": "घाटशिला मंदिर",
          "sa": "घाटशिलामन्दिरम्"
        },
        "url": "https://pilgrimdata.in/temple/ghatshil-temple-tuljapur-tal-tuljapur-dist-dharashiv/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://pilgrimdata.in/temple/ghatshil-temple-tuljapur-tal-tuljapur-dist-dharashiv/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Kallola Tirth",
          "hi": "कल्लोल तीर्थ",
          "sa": "कल्लोलतीर्थम्"
        },
        "url": "https://www.makemytrip.com/tripideas/attractions/kallola-tirth",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.makemytrip.com/tripideas/attractions/kallola-tirth",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Dharashiv Caves (regional excursion)",
          "hi": "धाराशिव गुफाएँ (क्षेत्रीय भ्रमण)",
          "sa": "धाराशिवगुहाः (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://zpdharashiv.maharashtra.gov.in/en/places-centres/dharashiv-caves-dharashiv/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://zpdharashiv.maharashtra.gov.in/en/places-centres/dharashiv-caves-dharashiv/",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      },
      {
        "name": {
          "en": "Naldurg Fort (regional excursion)",
          "hi": "नलदुर्ग किला (क्षेत्रीय भ्रमण)",
          "sa": "नलदुर्गम् (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://osmanabad.gov.in/tourist-place/naldurg-fort-naldurg/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://osmanabad.gov.in/tourist-place/naldurg-fort-naldurg/",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/tuljapur.webp"
  },
  {
    "slug": "sureban",
    "name": {
      "en": "Sureban",
      "hi": "सुरेबान (शबरी आश्रम)",
      "sa": "सुरेबानम् (शबर्याश्रमः)"
    },
    "region": {
      "en": "Karnataka, India",
      "hi": "कर्नाटक, भारत",
      "sa": "कर्णाटकम्, भारतम्"
    },
    "center": [
      75.37422,
      15.90476
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "The Ramayana describes Shri Ram visiting Shabari; Sureban’s Shabari Kolla is a local traditional identification of her place of waiting.",
      "hi": "रामायण में श्रीराम के शबरी से मिलने का वर्णन है। सुरेबान का शबरी कोल्ला उनके प्रतीक्षा स्थल की स्थानीय पारम्परिक पहचान है।",
      "sa": "रामायणे श्रीरामस्य शबर्याः दर्शनं वर्णितम्। सुरेबानस्थं शबरीकोल्ला इति स्थलम् तस्याः प्रतीक्षास्थलरूपेण स्थानीयपरम्परया ज्ञायते।"
    },
    "scripture": "Aranya Kanda 74: Shri Ram visits Shabari.",
    "geography": {
      "label": "belagavitourism.com",
      "url": "https://www.belagavitourism.com/explore/shabari-kolla"
    },
    "attractions": [
      {
        "name": {
          "en": "Kabandha Ashram / Ayomukhi Gufa, Karadigudda",
          "hi": "कबन्ध आश्रम / अयोमुखी गुफा, करडीगुड्डा",
          "sa": "कबन्धाश्रमः / अयोमुखीगुहा, करडीगुड्डा"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Kaband%20Ashram%2FAyomukhi%20gufa%2C%20XC7C%2B64V%2C%20Unnamed%20Road%2C%20Ramdurg%2C%20Karadigudda%2C%20Karnataka%20591123%2C%20India&query_place_id=ChIJV9twc-qfuDsRlbcj-gDiJVU",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Kaband%20Ashram%2FAyomukhi%20gufa%2C%20XC7C%2B64V%2C%20Unnamed%20Road%2C%20Ramdurg%2C%20Karadigudda%2C%20Karnataka%20591123%2C%20India&query_place_id=ChIJV9twc-qfuDsRlbcj-gDiJVU",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Ramdurg Fort",
          "hi": "रामदुर्ग किला",
          "sa": "रामदुर्गम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Ramdurg%20Fort%2C%20W7XR%2B6QJ%2C%20Ramdurg%2C%20Karnataka%20591123%2C%20India&query_place_id=ChIJbyL97fahuDsR2V8XeJVNCXo",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Ramdurg%20Fort%2C%20W7XR%2B6QJ%2C%20Ramdurg%2C%20Karnataka%20591123%2C%20India&query_place_id=ChIJbyL97fahuDsR2V8XeJVNCXo",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Veerabhadreshwara Temple, Godachi",
          "hi": "वीरभद्रेश्वर मंदिर, गोदाची",
          "sa": "वीरभद्रेश्वरमन्दिरम्, गोदाची"
        },
        "url": "https://www.belagavitourism.com/explore/godachi",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.belagavitourism.com/explore/godachi",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Doddmallur Gudda / Ashokavana Shiva Statue",
          "hi": "दोद्दमल्लूर गुड्डा / अशोकवन शिव प्रतिमा",
          "sa": "दोद्दमल्लूरगुड्डा / अशोकवनशिवप्रतिमा"
        },
        "url": "https://www.belagavitourism.com/explore/doddmallur-gudda-ashokavana-shiva-statue",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.belagavitourism.com/explore/doddmallur-gudda-ashokavana-shiva-statue",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Torgal Fort",
          "hi": "तोरगल किला",
          "sa": "तोरगलदुर्गम्"
        },
        "url": "https://www.belagavitourism.com/explore/killathoragal",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.belagavitourism.com/explore/killathoragal",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/sureban.webp"
  },
  {
    "slug": "ayomukhi-gufa",
    "name": {
      "en": "Ayomukhi Gufa / Kabandha Ashram",
      "hi": "अयोमुखी गुफा / कबन्ध आश्रम",
      "sa": "अयोमुखीगुहा / कबन्धाश्रमः"
    },
    "region": {
      "en": "Karnataka, India",
      "hi": "कर्नाटक, भारत",
      "sa": "कर्णाटकम्, भारतम्"
    },
    "center": [
      75.4203,
      15.9631167
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Karadigudda is traditionally linked to the Ayomukhi and Kabandha episodes, which are described separately from Viradha in the Ramayana.",
      "hi": "करडीगुड्डा को परम्परा अयोमुखी और कबन्ध प्रसंगों से जोड़ती है। रामायण में विराध का प्रसंग अलग है।",
      "sa": "करडीगुड्डा परम्परया अयोमुखीकबन्धप्रसङ्गाभ्यां सम्बद्धम्। रामायणे विराधप्रसङ्गः पृथक्।"
    },
    "scripture": "Valmiki Ramayana, Aranya Kanda 69 (the Ayomukhi episode and encounter with Kabandha), 70–72 (Kabandha episode). Viradha is a different episode in Aranya Kanda 2–4.",
    "geography": {
      "label": "ramyatra.com",
      "url": "https://www.ramyatra.com/Detail-Yatra/zqvg230rwjh/ayomukhi-gufa"
    },
    "attractions": [
      {
        "name": {
          "en": "Shabari Kolla Temple, Sureban",
          "hi": "शबरी कोल्ला मंदिर, सुरेबान",
          "sa": "शबरीकोल्लामन्दिरम्, सुरेबानम्"
        },
        "url": "https://www.belagavitourism.com/explore/shabari-kolla",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.belagavitourism.com/explore/shabari-kolla",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Ramdurg Fort",
          "hi": "रामदुर्ग किला",
          "sa": "रामदुर्गम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Ramdurg%20Fort%2C%20W7XR%2B6QJ%2C%20Ramdurg%2C%20Karnataka%20591123%2C%20India&query_place_id=ChIJbyL97fahuDsR2V8XeJVNCXo",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Ramdurg%20Fort%2C%20W7XR%2B6QJ%2C%20Ramdurg%2C%20Karnataka%20591123%2C%20India&query_place_id=ChIJbyL97fahuDsR2V8XeJVNCXo",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Veerabhadreshwara Temple, Godachi",
          "hi": "वीरभद्रेश्वर मंदिर, गोदाची",
          "sa": "वीरभद्रेश्वरमन्दिरम्, गोदाची"
        },
        "url": "https://www.belagavitourism.com/explore/godachi",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.belagavitourism.com/explore/godachi",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Doddmallur Gudda / Ashokavana Shiva Statue",
          "hi": "दोद्दमल्लूर गुड्डा / अशोकवन शिव प्रतिमा",
          "sa": "दोद्दमल्लूरगुड्डा / अशोकवनशिवप्रतिमा"
        },
        "url": "https://www.belagavitourism.com/explore/doddmallur-gudda-ashokavana-shiva-statue",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.belagavitourism.com/explore/doddmallur-gudda-ashokavana-shiva-statue",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Torgal Fort",
          "hi": "तोरगल किला",
          "sa": "तोरगलदुर्गम्"
        },
        "url": "https://www.belagavitourism.com/explore/killathoragal",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.belagavitourism.com/explore/killathoragal",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/ayomukhi.webp"
  },
  {
    "slug": "kishkindha",
    "name": {
      "en": "Kishkindha / Hampi",
      "hi": "किष्किन्धा (हम्पी क्षेत्र)",
      "sa": "किष्किन्धा (हम्पीप्रदेशः)"
    },
    "region": {
      "en": "Karnataka, India",
      "hi": "कर्नाटक, भारत",
      "sa": "कर्णाटकम्, भारतम्"
    },
    "center": [
      76.47746,
      15.3537
    ],
    "zoom": 6.3,
    "kind": "tradition",
    "summary": {
      "en": "The Ramayana describes Pampa and Shri Ram’s meeting with Hanuman and Sugriva. The Hampi–Anegundi area is its traditional identification.",
      "hi": "रामायण में पम्पा और श्रीराम की हनुमान व सुग्रीव से भेंट का वर्णन है। हम्पी–अनेगुंडी क्षेत्र इसकी पारम्परिक पहचान है।",
      "sa": "रामायणे पम्पा तथा श्रीरामस्य हनुमत्सुग्रीवाभ्यां मेलनं वर्णितम्। हम्पी-अनेगुण्डीप्रदेशः पारम्परिकस्थलम्।"
    },
    "scripture": "Aranya Kanda 73–75; Kishkindha Kanda 1–4: Pampa and encounter with Hanuman/Sugriva.",
    "geography": {
      "label": "koppal.nic.in",
      "url": "https://koppal.nic.in/en/tourist-place/pampa-sarovar/"
    },
    "attractions": [
      {
        "name": {
          "en": "Pampa Sarovar",
          "hi": "पम्पा सरोवर",
          "sa": "पम्पासरः"
        },
        "url": "https://koppal.nic.in/en/tourist-place/pampa-sarovar/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://koppal.nic.in/en/tourist-place/pampa-sarovar/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Anjanadri Hill",
          "hi": "अंजनाद्रि पहाड़ी",
          "sa": "आञ्जनेयाद्रिः"
        },
        "url": "https://karnatakatourism.org/en/attractions/anjanadri-hill/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://karnatakatourism.org/en/attractions/anjanadri-hill/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Virupaksha Temple, Hampi",
          "hi": "विरुपाक्ष मंदिर, हम्पी",
          "sa": "विरूपाक्षमन्दिरम्, हम्पी"
        },
        "url": "https://karnatakatourism.org/en/attractions/virupaksha-temple/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://karnatakatourism.org/en/attractions/virupaksha-temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Vittala Temple and Stone Chariot",
          "hi": "विट्ठल मंदिर और पत्थर का रथ",
          "sa": "विठ्ठलमन्दिरं शिलारथश्च"
        },
        "url": "https://karnatakatourism.org/en/attractions/stone-chariot/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://karnatakatourism.org/en/attractions/stone-chariot/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Anegundi Village and Durga Temple",
          "hi": "अनेगुंडी गांव और दुर्गा मंदिर",
          "sa": "अनेगुण्डीग्रामः दुर्गामन्दिरं च"
        },
        "url": "https://www.incredibleindia.gov.in/en/karnataka/hampi/anegundi",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.incredibleindia.gov.in/en/karnataka/hampi/anegundi",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/kishkindha.webp"
  },
  {
    "slug": "chitradurga",
    "name": {
      "en": "Chitradurga",
      "hi": "चित्रदुर्ग",
      "sa": "चित्रदुर्गम्"
    },
    "region": {
      "en": "Karnataka, India",
      "hi": "कर्नाटक, भारत",
      "sa": "कर्णाटकम्, भारतम्"
    },
    "center": [
      76.29171,
      13.87777
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Local belief associates Halu Rameshwara Temple near Hosadurga with Shri Ram worshipping Shiva. The modern temple is not directly named in a verified verse.",
      "hi": "स्थानीय मान्यता होसदुर्ग के निकट हलु रामेश्वर मंदिर को श्रीराम की शिव-पूजा से जोड़ती है। आधुनिक मंदिर का प्रत्यक्ष श्लोक सत्यापित नहीं है।",
      "sa": "स्थानीयपरम्परा होसदुर्गसमीपस्थं हलुरामेश्वरमन्दिरं श्रीरामस्य शिवपूजया सम्बध्नाति। प्रत्यक्षश्लोकः न सत्यापितः।"
    },
    "scripture": "No direct verse naming this temple verified.",
    "geography": {
      "label": "mapcarta.com",
      "url": "https://mapcarta.com/N4708437991"
    },
    "attractions": [
      {
        "name": {
          "en": "Gangamma Temple, Narasipura",
          "hi": "गंगम्मा मंदिर, नरसीपुरा",
          "sa": "गङ्गम्मामन्दिरम्, नरसीपुरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Gangamma%20Temple%2C%20Halu%20Rameshwara%20Temple%2C%20Narasipura%2C%20Karnataka%20577527%2C%20India&query_place_id=ChIJiWPpeOuHujsR3g3HaS-A47o",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Gangamma%20Temple%2C%20Halu%20Rameshwara%20Temple%2C%20Narasipura%2C%20Karnataka%20577527%2C%20India&query_place_id=ChIJiWPpeOuHujsR3g3HaS-A47o",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Vani Vilas Sagar Dam",
          "hi": "वाणी विलास सागर बांध",
          "sa": "वाणीविलाससागरसेतुः"
        },
        "url": "https://karnatakatourism.org/en/attractions/vani-vilas-sagar-dam-mari-kanive/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://karnatakatourism.org/en/attractions/vani-vilas-sagar-dam-mari-kanive/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Marikamba Devi Temple, Mari Kanive",
          "hi": "मारिकाम्बा देवी मंदिर, मारी कनिवे",
          "sa": "मारिकाम्बादेवीमन्दिरम्, मारीकनिवे"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Marikanive%20Shri%20Marikamba%20Devi%20Temple%2C%20Vani%20Vilasa%20Pura%2C%20Karnataka%20577599%2C%20India&query_place_id=ChIJSQ6R48V_sDsRnYBAUeEtNjo",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://karnatakatourism.org/en/attractions/vani-vilas-sagar-dam-mari-kanive/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Chitradurga Fort (regional excursion)",
          "hi": "चित्रदुर्ग किला (क्षेत्रीय भ्रमण)",
          "sa": "चित्रदुर्गम् (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://karnatakatourism.org/en/attractions/chitradurga-fort/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://karnatakatourism.org/en/attractions/chitradurga-fort/",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      },
      {
        "name": {
          "en": "Chandravalli Caves (regional excursion)",
          "hi": "चंद्रवल्ली गुफाएँ (क्षेत्रीय भ्रमण)",
          "sa": "चन्द्रवल्लीगुहाः (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://karnatakatourism.org/en/destinations/chandravalli/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://karnatakatourism.org/en/destinations/chandravalli/",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/chitradurga.webp"
  },
  {
    "slug": "banavara",
    "name": {
      "en": "Banavara",
      "hi": "बाणावर",
      "sa": "बाणावरम्"
    },
    "region": {
      "en": "Karnataka, India",
      "hi": "कर्नाटक, भारत",
      "sa": "कर्णाटकम्, भारतम्"
    },
    "center": [
      76.1640461,
      13.4124786
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Banavara is on the team map. Sri Rama Mandira is a modern devotional landmark; a personal visit by Shri Ram is not established.",
      "hi": "बाणावर टीम के मानचित्र में है। श्रीराम मंदिर आधुनिक भक्ति स्थल है; श्रीराम का स्वयं यहाँ आना प्रमाणित नहीं है।",
      "sa": "बाणावरं प्रदत्तमानचित्रे निर्दिष्टम्। श्रीराममन्दिरम् आधुनिकं भक्तिस्थलम्; श्रीरामस्य स्वयमागमनं न प्रमाणितम्।"
    },
    "scripture": "No direct Valmiki reference verified.",
    "geography": {
      "label": "google.com",
      "url": "https://www.google.com/maps/search/?api=1&query=Sri%20Rama%20Mandira%2C%20Banavara%2C%20Karnataka%2C%20India&query_place_id=ChIJTQOJuKe5ujsRBFcMRIN-Ne4"
    },
    "attractions": [
      {
        "name": {
          "en": "Kote Anjaneya Swamy Temple, Banavara",
          "hi": "कोटे आंजनेय स्वामी मंदिर, बाणावर",
          "sa": "कोटे आञ्जनेयस्वामिमन्दिरम्, बाणावरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Kote%20Anjaneya%20Swamy%20Temple%2C%20C576%2BGQH%2C%20Hassan%2C%20Banavara%2C%20Karnataka%20573112%2C%20India&query_place_id=ChIJVVVVFWm5ujsRDik4bNohC7I",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Kote%20Anjaneya%20Swamy%20Temple%2C%20C576%2BGQH%2C%20Hassan%2C%20Banavara%2C%20Karnataka%20573112%2C%20India&query_place_id=ChIJVVVVFWm5ujsRDik4bNohC7I",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Banavar Fort",
          "hi": "बाणावर किला",
          "sa": "बाणावरदुर्गम्"
        },
        "url": "https://hassan.nic.in/en/tour-package-10/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://hassan.nic.in/en/tour-package-10/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Ishvara / Chandramouleswara Temple, Arasikere",
          "hi": "ईश्वर / चंद्रमौलेश्वर मंदिर, अरसीकेरे",
          "sa": "ईश्वरमन्दिरम् / चन्द्रमौलेश्वरमन्दिरम्, अरसीकेरे"
        },
        "url": "https://www.trawell.in/karnataka/hassan/arasikere-chandramouleswara-temple",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.trawell.in/karnataka/hassan/arasikere-chandramouleswara-temple",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Amaragiri Malekal Tirupati Temple",
          "hi": "अमरगिरि मालेकल तिरुपति मंदिर",
          "sa": "अमरगिरिमालेकलतिरुपतिमन्दिरम्"
        },
        "url": "https://www.karnataka.com/hassan/arsikere-amargiri-malekal-tirupati-temple/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.karnataka.com/hassan/arsikere-amargiri-malekal-tirupati-temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Jenukallu Siddeshwara Hill Temple",
          "hi": "जेनुकल्लु सिद्धेश्वर पहाड़ी मंदिर",
          "sa": "जेनुकल्लुसिद्धेश्वरगिरिमन्दिरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Shri%20Jenukallu%20Siddeshwara%20Swamy%20Betta%2C%20near%2C%20Arasikere%2C%20Yadapur%2C%20Karnataka%20573103%2C%20India&query_place_id=ChIJX6YheQOxujsRymM--kg_Aik",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://hassan.nic.in/en/tour-package-08/",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/banavara.webp"
  },
  {
    "slug": "ramanathapura",
    "name": {
      "en": "Ramanathapura",
      "hi": "रामनाथपुरा",
      "sa": "रामनाथपुरम्"
    },
    "region": {
      "en": "Karnataka, India",
      "hi": "कर्नाटक, भारत",
      "sa": "कर्णाटकम्, भारतम्"
    },
    "center": [
      76.089077,
      12.607223
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Local tradition associates the Kaveri’s Go-Garbha Shile with Shri Ram’s post-war worship of Shiva. The Rameshwara Temple is a modern visitor landmark.",
      "hi": "स्थानीय मान्यता कावेरी की गो-गर्भ शिला को युद्ध के बाद श्रीराम की शिव-पूजा से जोड़ती है। रामेश्वर मंदिर आधुनिक दर्शनीय स्थल है।",
      "sa": "स्थानीयपरम्परा कावेरीस्थां गो-गर्भशिलां युद्धानन्तरं श्रीरामस्य शिवपूजया सम्बध्नाति। रामेश्वरमन्दिरम् आधुनिकं दर्शनीयस्थलम्।"
    },
    "scripture": "No direct scriptural reference naming modern site verified.",
    "geography": {
      "label": "prasannasubramanyatemple.in",
      "url": "https://prasannasubramanyatemple.in/sight.htm"
    },
    "attractions": [
      {
        "name": {
          "en": "Prasanna Subramanya Temple, Ramanathapura",
          "hi": "प्रसन्न सुब्रमण्य मंदिर, रामनाथपुरा",
          "sa": "प्रसन्नसुब्रह्मण्यमन्दिरम्, रामनाथपुरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Prasanna%20Subramanya%20Temple%2C%20Ramanathapura%2C%20Karnataka%2C%20India&query_place_id=ChIJxY2bCFMNpTsRS5e3EkRIESc",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://hassan.nic.in/en/tour-package-09/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Sri Pattabhi Rama Temple",
          "hi": "श्री पट्टाभि राम मंदिर",
          "sa": "श्रीपट्टाभिराममन्दिरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Sri%20Pattabhi%20Rama%20Temple%2C%20J36P%2BCGH%2C%20Temple%20Street%2C%20Ramanathapura%2C%20Ramanathapura%2C%20Karnataka%20573133%2C%20India&query_place_id=ChIJbVzyR61ypTsR-22FEnVdhlQ",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Sri%20Pattabhi%20Rama%20Temple%2C%20J36P%2BCGH%2C%20Temple%20Street%2C%20Ramanathapura%2C%20Ramanathapura%2C%20Karnataka%20573133%2C%20India&query_place_id=ChIJbVzyR61ypTsR-22FEnVdhlQ",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Agasteshwara Temple",
          "hi": "अगस्तेश्वर मंदिर",
          "sa": "अगस्त्येश्वरमन्दिरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Agastheshwara%20Temple%2C%20J38M%2BJJF%2C%20Kotavalu%2C%20Karnataka%20573133%2C%20India&query_place_id=ChIJ____v1QNpTsRhJ9ztGyom-0",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Agastheshwara%20Temple%2C%20J38M%2BJJF%2C%20Kotavalu%2C%20Karnataka%20573133%2C%20India&query_place_id=ChIJ____v1QNpTsRhJ9ztGyom-0",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Lakshmi Narasimha Swamy Temple, Ramanathapura",
          "hi": "लक्ष्मी नरसिंह स्वामी मंदिर, रामनाथपुरा",
          "sa": "लक्ष्मीनृसिंहस्वामिमन्दिरम्, रामनाथपुरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Shri%20Lakshmi%20Narasimha%20Swami%20Temple%2C%20J36P%2BMH6%2C%20Ramanathapura%2C%20Karnataka%20573133%2C%20India&query_place_id=ChIJIzCOOq1ypTsRtRmkRh9yBa4",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Shri%20Lakshmi%20Narasimha%20Swami%20Temple%2C%20J36P%2BMH6%2C%20Ramanathapura%2C%20Karnataka%20573133%2C%20India&query_place_id=ChIJIzCOOq1ypTsRtRmkRh9yBa4",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Rameshwara Temple, Ramanathapura",
          "hi": "रामेश्वर मंदिर, रामनाथपुरा",
          "sa": "रामेश्वरमन्दिरम्, रामनाथपुरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Rameshwara%20Temple%2C%20Ramanathapura%2C%20Karnataka%2C%20India&query_place_id=ChIJtTSsU7JypTsRnrv0ME3FDMg",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://hassan.nic.in/en/tour-package-09/",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/ramanathapura.webp"
  },
  {
    "slug": "chunchanakatte",
    "name": {
      "en": "Chunchanakatte",
      "hi": "चुंचनकट्टे",
      "sa": "चुञ्चनकट्टे"
    },
    "region": {
      "en": "Karnataka, India",
      "hi": "कर्नाटक, भारत",
      "sa": "कर्णाटकम्, भारतम्"
    },
    "center": [
      76.295297,
      12.506513
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Local tradition links Chunchanakatte to Shri Ram’s exile and the hospitality of Chuncha and Chunchi. The pin marks the falls visitor site near Kodanda Rama Temple.",
      "hi": "स्थानीय मान्यता चुंचनकट्टे को श्रीराम के वनवास और चुंचा-चुंची के आतिथ्य से जोड़ती है। चिन्ह कोदंड राम मंदिर के पास जलप्रपात स्थल का है।",
      "sa": "स्थानीयपरम्परा चुञ्चनकट्टे इति स्थलं श्रीरामवनवासेन चुञ्चाचुञ्च्योः आतिथ्येन च सम्बध्नाति। चिह्नं कोदण्डराममन्दिरसमीपस्थे जलप्रपाते अस्ति।"
    },
    "scripture": "No direct modern place name verified.",
    "geography": {
      "label": "wanderlog.com",
      "url": "https://wanderlog.com/place/details/182458/chunchanakatte-falls"
    },
    "attractions": [
      {
        "name": {
          "en": "Kodanda Rama Temple, Chunchanakatte",
          "hi": "कोदंड राम मंदिर, चुंचनकट्टे",
          "sa": "कोदण्डराममन्दिरम्, चुञ्चनकट्टे"
        },
        "url": "https://www.trawell.in/karnataka/mysore/sri-kodanda-rama-temple-chunchanakatte",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.trawell.in/karnataka/mysore/sri-kodanda-rama-temple-chunchanakatte",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Chunchanakatte Falls",
          "hi": "चुंचनकट्टे जलप्रपात",
          "sa": "चुञ्चनकट्टेजलप्रपातः"
        },
        "url": "https://www.karnataka.com/mysore/chunchanakatte-falls/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.karnataka.com/mysore/chunchanakatte-falls/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Anjaneya Temple, Chunchanakatte",
          "hi": "आंजनेय मंदिर, चुंचनकट्टे",
          "sa": "आञ्जनेयमन्दिरम्, चुञ्चनकट्टे"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Anjaneya%20Temple%2C%20G74W%2B3JF%2C%20Chunchanakatte%2C%20Kuppehantha%2C%20Karnataka%20571617%2C%20India&query_place_id=ChIJ___zV7Z5pTsRhFBmFtYjAdQ",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Anjaneya%20Temple%2C%20G74W%2B3JF%2C%20Chunchanakatte%2C%20Kuppehantha%2C%20Karnataka%20571617%2C%20India&query_place_id=ChIJ___zV7Z5pTsRhFBmFtYjAdQ",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Arkeshwara Swamy Temple, Yadatore",
          "hi": "अर्केश्वर स्वामी मंदिर, यादतोरे",
          "sa": "अर्केश्वरस्वामिमन्दिरम्, यादतोरे"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Meenakshi%20Sametha%20Sri%20Arkeshwara%20temple%20yadatore%2C%20F98R%2BVV4%2C%20Basavarajapura%2C%20Krishnarajanagara%2C%20Karnataka%20571602%2C%20India&query_place_id=ChIJJZNjSZp_pTsRV2CjH-YVAb0",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.karnataka.com/mysore/chunchanakatte-falls/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Prasanna Subramanya Temple, Ramanathapura (regional excursion)",
          "hi": "प्रसन्न सुब्रमण्य मंदिर, रामनाथपुरा (क्षेत्रीय भ्रमण)",
          "sa": "प्रसन्नसुब्रह्मण्यमन्दिरम्, रामनाथपुरम् (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Prasanna%20Subramanya%20Temple%2C%20Ramanathapura%2C%20Karnataka%2C%20India&query_place_id=ChIJxY2bCFMNpTsRS5e3EkRIESc",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://hassan.nic.in/en/tour-package-09/",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/chunchanakatte.webp"
  },
  {
    "slug": "tiruchirappalli",
    "name": {
      "en": "Tiruchirappalli",
      "hi": "तिरुचिरापल्ली (श्रीरंगम)",
      "sa": "तिरुचिरापल्ली (श्रीरङ्गम्)"
    },
    "region": {
      "en": "Tamil Nadu, India",
      "hi": "तमिलनाडु, भारत",
      "sa": "तमिळनाडुः, भारतम्"
    },
    "center": [
      78.689722,
      10.8625
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Srirangam temple tradition recounts Shri Ram gifting the sacred Ranganatha image to Vibhishana. It does not establish a personal visit to this modern site.",
      "hi": "श्रीरंगम मंदिर की परम्परा में श्रीराम द्वारा विभीषण को रंगनाथ की पवित्र प्रतिमा देने का उल्लेख है। इस आधुनिक स्थल पर उनका स्वयं आना प्रमाणित नहीं है।",
      "sa": "श्रीरङ्गपरम्परायां श्रीरामेण विभीषणाय रङ्गनाथप्रतिमाप्रदानं वर्ण्यते। आधुनिकस्थले श्रीरामस्य स्वयमागमनं न प्रमाणितम्।"
    },
    "scripture": "No direct Valmiki reference to modern Srirangam verified.",
    "geography": {
      "label": "whc.unesco.org",
      "url": "https://whc.unesco.org/en/tentativelists/5894/"
    },
    "attractions": [
      {
        "name": {
          "en": "Sri Ranganathaswamy Temple, Srirangam",
          "hi": "श्री रंगनाथस्वामी मंदिर, श्रीरंगम",
          "sa": "श्रीरङ्गनाथस्वामिमन्दिरम्, श्रीरङ्गम्"
        },
        "url": "https://tiruchirappalli.nic.in/tourist-place/srirangam-temple/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tiruchirappalli.nic.in/tourist-place/srirangam-temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Jambukeswarar Temple, Thiruvanaikaval",
          "hi": "जम्बुकेश्वर मंदिर, तिरुवनैकावल",
          "sa": "जम्बुकेश्वरमन्दिरम्, तिरुवनैकावल्"
        },
        "url": "https://tiruchirappalli.nic.in/tourist-place/jambukeswarar-temple/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tiruchirappalli.nic.in/tourist-place/jambukeswarar-temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Rockfort Temple, Tiruchirappalli",
          "hi": "रॉकफोर्ट मंदिर, तिरुचिरापल्ली",
          "sa": "शैलदुर्गमन्दिरम्, तिरुचिरापल्ली"
        },
        "url": "https://tiruchirappalli.nic.in/tourist-place/rockfort-temple/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tiruchirappalli.nic.in/tourist-place/rockfort-temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Samayapuram Mariamman Temple",
          "hi": "समयपुरम मारियम्मन मंदिर",
          "sa": "समयपुरमारियम्मन्मन्दिरम्"
        },
        "url": "https://tiruchirappalli.nic.in/tourist-place/samayapuram/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tiruchirappalli.nic.in/tourist-place/samayapuram/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Kallanai (Grand Anaicut)",
          "hi": "कल्लणै (ग्रैंड एनीकट)",
          "sa": "कल्लणैजलसेतुः"
        },
        "url": "https://www.incredibleindia.gov.in/en/tamil-nadu/tiruchirappalli/grand-anaicut",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.incredibleindia.gov.in/en/tamil-nadu/tiruchirappalli/grand-anaicut",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/tiruchirappalli.webp"
  },
  {
    "slug": "kodiyakkarai",
    "name": {
      "en": "Kodiyakkarai",
      "hi": "कोडियाक्करै",
      "sa": "कोडियाक्करै"
    },
    "region": {
      "en": "Tamil Nadu, India",
      "hi": "तमिलनाडु, भारत",
      "sa": "तमिळनाडुः, भारतम्"
    },
    "center": [
      79.8424,
      10.332
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Local tradition associates Ramar Padham with Shri Ram’s footprints and looking towards Lanka. The modern shrine’s identification is traditional.",
      "hi": "स्थानीय मान्यता रामर पादम को श्रीराम के चरणचिह्न और लंका की ओर देखने से जोड़ती है। आधुनिक तीर्थ की पहचान पारम्परिक है।",
      "sa": "स्थानीयपरम्परा रामरपादम् इति स्थलं श्रीरामपदचिह्नैः लङ्कादिशादर्शनेन च सम्बध्नाति। आधुनिकतीर्थस्य परिचयः पारम्परिकः।"
    },
    "scripture": "No direct modern place reference verified.",
    "geography": {
      "label": "bda.ai",
      "url": "https://www.bda.ai/teerth/ramar-padham-vedaraniyam-tamil-nadu"
    },
    "attractions": [
      {
        "name": {
          "en": "Point Calimere Wildlife and Bird Sanctuary",
          "hi": "पॉइंट कैलिमेयर वन्यजीव एवं पक्षी अभयारण्य",
          "sa": "पॉइण्टकैलिमेयरवन्यजीवपक्ष्यभयारण्यम्"
        },
        "url": "https://tnswa.tn.gov.in/ramsar-site-information.php?token=Point-Calimere-Wildlife-and-Bird-Sanctuary",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tnswa.tn.gov.in/ramsar-site-information.php?token=Point-Calimere-Wildlife-and-Bird-Sanctuary",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Kodikkarai Lighthouse",
          "hi": "कोडिक्करै प्रकाश स्तंभ",
          "sa": "कोडिक्करैदीपस्तम्भः"
        },
        "url": "https://lighthouse.nic.in/index.php/lighthouses/chennai/kodikkarai-lighthouse",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://lighthouse.nic.in/index.php/lighthouses/chennai/kodikkarai-lighthouse",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Kodikkarai Beach",
          "hi": "कोडिक्करै समुद्र तट",
          "sa": "कोडिक्करैसमुद्रतटः"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Kodikkarai%20Beach%2C%207RFC%2BX9G%2C%20Kodiyakarai%2C%20Tamil%20Nadu%20614807%2C%20India&query_place_id=ChIJtZmEXgaS_zoRDMpXl-35ysA",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Kodikkarai%20Beach%2C%207RFC%2BX9G%2C%20Kodiyakarai%2C%20Tamil%20Nadu%20614807%2C%20India&query_place_id=ChIJtZmEXgaS_zoRDMpXl-35ysA",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Vedaranyeswaraswamy Temple, Vedaranyam",
          "hi": "वेदारणेश्वर स्वामी मंदिर, वेदारण्यम",
          "sa": "वेदारण्येश्वरस्वामिमन्दिरम्, वेदारण्यम्"
        },
        "url": "https://hrce.tn.gov.in/hrcehome/index_temple.php?action=contact_us&tid=14589",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://temple.dinamalar.com/en/new_en.php?id=515",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Point Calimere Lighthouse",
          "hi": "पॉइंट कैलिमेयर प्रकाश स्तंभ",
          "sa": "पॉइण्टकैलिमेयरदीपस्तम्भः"
        },
        "url": "https://dgll.gov.in/DGLL-light-house-location/about-chennai/point-calimere-lighthouse",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://dgll.gov.in/DGLL-light-house-location/about-chennai/point-calimere-lighthouse",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/kodiyakkarai.webp"
  },
  {
    "slug": "uppur",
    "name": {
      "en": "Uppur",
      "hi": "उप्पूर",
      "sa": "उप्पूरम्"
    },
    "region": {
      "en": "Tamil Nadu, India",
      "hi": "तमिलनाडु, भारत",
      "sa": "तमिळनाडुः, भारतम्"
    },
    "center": [
      78.925,
      9.61449
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Local temple tradition says Shri Ram worshipped Vinayagar here. The pin is the Veyil Ugantha Vinayagar Temple.",
      "hi": "स्थानीय मंदिर परम्परा के अनुसार श्रीराम ने यहाँ विनायक की पूजा की। चिन्ह वेयिल उगंथा विनायगर मंदिर का है।",
      "sa": "स्थानीयमन्दिरपरम्परानुसारं श्रीरामः अत्र विनायकं पूजितवान्। चिह्नं विनायकमन्दिरस्य अस्ति।"
    },
    "scripture": "No direct Valmiki reference to this temple verified.",
    "geography": {
      "label": "voiceofvillage.com",
      "url": "https://www.voiceofvillage.com/temples/tamil-nadu/ramanathapuram/uppoor-veilugantha-vinayagar-temple-1532977"
    },
    "attractions": [
      {
        "name": {
          "en": "Veyil Ugantha Vinayagar Temple, Uppur",
          "hi": "वेयिल उगंथा विनायगर मंदिर, उप्पूर",
          "sa": "वेयिलुगन्थविनायकमन्दिरम्, उप्पूरम्"
        },
        "url": "https://karmavaani.com/temples/uppoor-veilugantha-vinayagar-temple-181ws/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://karmavaani.com/temples/uppoor-veilugantha-vinayagar-temple-181ws/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Aadhirethineswarar Temple, Thiruvadanai",
          "hi": "आधिरथिनेश्वर मंदिर, तिरुवादानै",
          "sa": "आधिरथिनेश्वरमन्दिरम्, तिरुवादानै"
        },
        "url": "https://hrce.tn.gov.in/hrcehome/index_temple.php?action=temple_eo&tid=35936",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://hrce.tn.gov.in/hrcehome/index_temple.php?action=temple_eo&tid=35936",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Unthipootha Perumal Temple, Thondi",
          "hi": "उंथिपूथा पेरुमल मंदिर, थोंडी",
          "sa": "उन्थिपूथपेरुमल्मन्दिरम्, थोण्डी"
        },
        "url": "https://hrce.tn.gov.in/hrcehome/index_temple.php?action=temple_eo&tid=35715",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://hrce.tn.gov.in/hrcehome/index_temple.php?action=temple_eo&tid=35715",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Navapashanam Navagraha Temple, Devipattinam",
          "hi": "नवपाषाण नवग्रह मंदिर, देवीपट्टिनम",
          "sa": "नवपाषाणनवग्रहमन्दिरम्, देवीपट्टनम्"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/devipattinam/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ramanathapuram.nic.in/tourist-place/devipattinam/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "St John de Britto Shrine Basilica, Oriyur (regional excursion)",
          "hi": "सेंट जॉन डी ब्रिटो तीर्थ, ओरियूर (क्षेत्रीय भ्रमण)",
          "sa": "सेंट् जॉन् डी ब्रिटो तीर्थम्, ओरियूरम् (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://www.dioceseofsivagangai.org/st-john-de-britto-shrine",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.dioceseofsivagangai.org/st-john-de-britto-shrine",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/uppur.webp"
  },
  {
    "slug": "devipattinam",
    "name": {
      "en": "Devipattinam",
      "hi": "देवीपट्टिनम",
      "sa": "देवीपट्टनम्"
    },
    "region": {
      "en": "Tamil Nadu, India",
      "hi": "तमिलनाडु, भारत",
      "sa": "तमिळनाडुः, भारतम्"
    },
    "center": [
      78.89861,
      9.48139
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Local tradition associates Navapashanam with Shri Ram worshipping the Navagrahas before the battle.",
      "hi": "स्थानीय मान्यता नवपाषाणम को युद्ध से पहले श्रीराम की नवग्रह-पूजा से जोड़ती है।",
      "sa": "स्थानीयपरम्परा नवपाषाणस्थलं युद्धात् पूर्वं श्रीरामस्य नवग्रहपूजया सम्बध्नाति।"
    },
    "scripture": "No direct reference to this modern shrine verified.",
    "geography": {
      "label": "en.wikipedia.org",
      "url": "https://en.wikipedia.org/wiki/Navapashanam_temple"
    },
    "attractions": [
      {
        "name": {
          "en": "Navapashanam Navagraha Temple, Devipattinam",
          "hi": "नवपाषाण नवग्रह मंदिर, देवीपट्टिनम",
          "sa": "नवपाषाणनवग्रहमन्दिरम्, देवीपट्टनम्"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/devipattinam/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ramanathapuram.nic.in/tourist-place/devipattinam/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Thilakeshwarar Temple, Devipattinam",
          "hi": "तिलकेश्वर मंदिर, देवीपट्टिनम",
          "sa": "तिलकेश्वरमन्दिरम्, देवीपट्टनम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Arulmigu%20Thilakeshwarar%20Temple%2C%20NH%20210%2C%20Devipattanam%2C%20Tamil%20Nadu%20623514%2C%20India&query_place_id=ChIJfz9uoJe7ATsRpAQ2WnjvxTE",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Arulmigu%20Thilakeshwarar%20Temple%2C%20NH%20210%2C%20Devipattanam%2C%20Tamil%20Nadu%20623514%2C%20India&query_place_id=ChIJfz9uoJe7ATsRpAQ2WnjvxTE",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Ramalinga Vilasam Palace Museum, Ramanathapuram",
          "hi": "रामलिंगा विलासम महल संग्रहालय, रामनाथपुरम",
          "sa": "रामलिङ्गविलासप्रासादसंग्रहालयः, रामनाथपुरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Ramalinga%20Vilasam%20Palace%20Museum%2C%20Ramanathapuram%2C%20Tamil%20Nadu%2C%20India&query_place_id=ChIJA2pPmaiiATsRdrNEo3nx4tc",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://cdn.s3waas.gov.in/s3f9b902fc3289af4dd08de5d1de54f68f/uploads/2021/07/2021070813.pdf#page=36",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Veyil Ugantha Vinayagar Temple, Uppur",
          "hi": "वेयिल उगंथा विनायगर मंदिर, उप्पूर",
          "sa": "वेयिलुगन्थविनायकमन्दिरम्, उप्पूरम्"
        },
        "url": "https://karmavaani.com/temples/uppoor-veilugantha-vinayagar-temple-181ws/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://karmavaani.com/temples/uppoor-veilugantha-vinayagar-temple-181ws/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Mangalanathaswamy Temple, Uthirakosamangai (regional excursion)",
          "hi": "मंगलनाथस्वामी मंदिर, उत्तिरकोसमंगै (क्षेत्रीय भ्रमण)",
          "sa": "मङ्गलनाथस्वामिमन्दिरम्, उत्तिरकोसमङ्गै (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/thiru-uthirakosamangai/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ramanathapuram.nic.in/tourist-place/thiru-uthirakosamangai/",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/devipattinam.webp"
  },
  {
    "slug": "thiruppullani",
    "name": {
      "en": "Thiruppullani",
      "hi": "तिरुप्पुल्लाणि",
      "sa": "तिरुप्पुल्लाणि"
    },
    "region": {
      "en": "Tamil Nadu, India",
      "hi": "तमिलनाडु, भारत",
      "sa": "तमिळनाडुः, भारतम्"
    },
    "center": [
      78.82451,
      9.28287
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "The Ramayana describes Shri Ram’s prayers by the ocean. This temple is traditionally associated with his penance on kusa grass.",
      "hi": "रामायण में श्रीराम की समुद्र तट पर प्रार्थना का वर्णन है। यह मंदिर कुश पर उनकी तपस्या से पारम्परिक रूप से जुड़ा है।",
      "sa": "रामायणे समुद्रतटे श्रीरामस्य प्रार्थना वर्णिता। मन्दिरं कुशशयने तस्य तपसा परम्परया सम्बद्धम्।"
    },
    "scripture": "Yuddha Kanda 19.42, 21–22: prayers at the ocean while seated on kusa grass.",
    "geography": {
      "label": "voiceofvillage.com",
      "url": "https://www.voiceofvillage.com/temples/tamil-nadu/ramanathapuram/sri-adhi-jagannatha-perumal-temple-349260"
    },
    "attractions": [
      {
        "name": {
          "en": "Adi Jagannatha Perumal Temple, Thiruppullani",
          "hi": "आदि जगन्नाथ पेरुमल मंदिर, तिरुप्पुल्लाणि",
          "sa": "आदिजगन्नाथपेरुमल्मन्दिरम्, तिरुप्पुल्लाणि"
        },
        "url": "https://temple.dinamalar.com/en/new_en.php?id=837",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://temple.dinamalar.com/en/new_en.php?id=837",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Chakra Theertham, Thiruppullani",
          "hi": "चक्र तीर्थ, तिरुप्पुल्लाणि",
          "sa": "चक्रतीर्थम्, तिरुप्पुल्लाणि"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Chakra%20Theertham%2C%207RMG%2B66M%2C%20Thirupullani%2C%20Tamil%20Nadu%20623532%2C%20India&query_place_id=ChIJJw8FUwCZATsR45s6R1MQ_cI",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Chakra%20Theertham%2C%207RMG%2B66M%2C%20Thirupullani%2C%20Tamil%20Nadu%20623532%2C%20India&query_place_id=ChIJJw8FUwCZATsR45s6R1MQ_cI",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Sethu Bandhana Anjaneya Temple, Sethukarai",
          "hi": "सेतु बंधन आंजनेय मंदिर, सेतुक्करै",
          "sa": "सेतुबन्धनाञ्जनेयमन्दिरम्, सेतुकरै"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Sethu%20Bandhana%20Anjaneya%20Temple%2C%20Sethukarai%2C%20Tamil%20Nadu%2C%20India&query_place_id=ChIJp4uxddyRATsRUQyT7M4gwLw",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://cdn.s3waas.gov.in/s3f9b902fc3289af4dd08de5d1de54f68f/uploads/2021/07/2021070813.pdf#page=29",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Ramalinga Vilasam Palace Museum, Ramanathapuram",
          "hi": "रामलिंगा विलासम महल संग्रहालय, रामनाथपुरम",
          "sa": "रामलिङ्गविलासप्रासादसंग्रहालयः, रामनाथपुरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Ramalinga%20Vilasam%20Palace%20Museum%2C%20Ramanathapuram%2C%20Tamil%20Nadu%2C%20India&query_place_id=ChIJA2pPmaiiATsRdrNEo3nx4tc",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://cdn.s3waas.gov.in/s3f9b902fc3289af4dd08de5d1de54f68f/uploads/2021/07/2021070813.pdf#page=36",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Mangalanathaswamy Temple, Uthirakosamangai",
          "hi": "मंगलनाथस्वामी मंदिर, उत्तिरकोसमंगै",
          "sa": "मङ्गलनाथस्वामिमन्दिरम्, उत्तिरकोसमङ्गै"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/thiru-uthirakosamangai/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ramanathapuram.nic.in/tourist-place/thiru-uthirakosamangai/",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/thiruppullani.webp"
  },
  {
    "slug": "sethukarai",
    "name": {
      "en": "Sethukarai",
      "hi": "सेतुक्करै",
      "sa": "सेतुकरै"
    },
    "region": {
      "en": "Tamil Nadu, India",
      "hi": "तमिलनाडु, भारत",
      "sa": "तमिळनाडुः, भारतम्"
    },
    "center": [
      78.84323,
      9.2485
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "The Ramayana describes the ocean crossing and bridge. Sethukarai is traditionally associated with preparations for the crossing.",
      "hi": "रामायण में समुद्र पार करने और सेतु का वर्णन है। सेतुक्करै को परम्परा समुद्र पार करने की तैयारी से जोड़ती है।",
      "sa": "रामायणे समुद्रतरणं सेतुश्च वर्णितौ। सेतुकरै परम्परया तरणस्य सज्जतया सम्बद्धम्।"
    },
    "scripture": "Yuddha Kanda 22: ocean crossing and bridge.",
    "geography": {
      "label": "voiceofvillage.com",
      "url": "https://www.voiceofvillage.com/temples/tamil-nadu/ramanathapuram/hanuman-temple-349259"
    },
    "attractions": [
      {
        "name": {
          "en": "Sethukkarai Beach",
          "hi": "सेतुक्करै समुद्र तट",
          "sa": "सेतुकरैसमुद्रतटः"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Sethukkarai%20Beach%2C%20Sethu%20Karai%20Rd%2C%20Thirupullani%2C%20Sethu%20Karai%2C%20Tamil%20Nadu%20623532%2C%20India&query_place_id=ChIJsXQ1owKaATsRciAvoHiDBeI",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Sethukkarai%20Beach%2C%20Sethu%20Karai%20Rd%2C%20Thirupullani%2C%20Sethu%20Karai%2C%20Tamil%20Nadu%20623532%2C%20India&query_place_id=ChIJsXQ1owKaATsRciAvoHiDBeI",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Sethu Bandhana Anjaneya Temple, Sethukarai",
          "hi": "सेतु बंधन आंजनेय मंदिर, सेतुक्करै",
          "sa": "सेतुबन्धनाञ्जनेयमन्दिरम्, सेतुकरै"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Sethu%20Bandhana%20Anjaneya%20Temple%2C%20Sethukarai%2C%20Tamil%20Nadu%2C%20India&query_place_id=ChIJp4uxddyRATsRUQyT7M4gwLw",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://cdn.s3waas.gov.in/s3f9b902fc3289af4dd08de5d1de54f68f/uploads/2021/07/2021070813.pdf#page=29",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Adi Jagannatha Perumal Temple, Thiruppullani",
          "hi": "आदि जगन्नाथ पेरुमल मंदिर, तिरुप्पुल्लाणि",
          "sa": "आदिजगन्नाथपेरुमल्मन्दिरम्, तिरुप्पुल्लाणि"
        },
        "url": "https://temple.dinamalar.com/en/new_en.php?id=837",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://temple.dinamalar.com/en/new_en.php?id=837",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Chakra Theertham, Thiruppullani",
          "hi": "चक्र तीर्थ, तिरुप्पुल्लाणि",
          "sa": "चक्रतीर्थम्, तिरुप्पुल्लाणि"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Chakra%20Theertham%2C%207RMG%2B66M%2C%20Thirupullani%2C%20Tamil%20Nadu%20623532%2C%20India&query_place_id=ChIJJw8FUwCZATsR45s6R1MQ_cI",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Chakra%20Theertham%2C%207RMG%2B66M%2C%20Thirupullani%2C%20Tamil%20Nadu%20623532%2C%20India&query_place_id=ChIJJw8FUwCZATsR45s6R1MQ_cI",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Ervadi Beach (regional excursion)",
          "hi": "एरवाड़ी समुद्र तट (क्षेत्रीय भ्रमण)",
          "sa": "एरवाडीसमुद्रतटः (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Ervadi%20Beach%28%20%E0%AE%8F%E0%AE%B0%E0%AF%8D%E0%AE%B5%E0%AE%BE%E0%AE%9F%E0%AE%BF%20%E0%AE%95%E0%AE%9F%E0%AE%B1%E0%AF%8D%E0%AE%95%E0%AE%B0%E0%AF%88%29%2C%20Ervadi%2C%20Tamil%20Nadu%2C%20India&query_place_id=ChIJgQ_PnQCdATsR-wKbnR4d6Tw",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Ervadi%20Beach%28%20%E0%AE%8F%E0%AE%B0%E0%AF%8D%E0%AE%B5%E0%AE%BE%E0%AE%9F%E0%AE%BF%20%E0%AE%95%E0%AE%9F%E0%AE%B1%E0%AF%8D%E0%AE%95%E0%AE%B0%E0%AF%88%29%2C%20Ervadi%2C%20Tamil%20Nadu%2C%20India&query_place_id=ChIJgQ_PnQCdATsR-wKbnR4d6Tw",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/sethukarai.webp"
  },
  {
    "slug": "rameshwaram",
    "name": {
      "en": "Rameswaram",
      "hi": "रामेश्वरम्",
      "sa": "रामेश्वरम्"
    },
    "region": {
      "en": "Tamil Nadu, India",
      "hi": "तमिलनाडु, भारत",
      "sa": "तमिळनाडुः, भारतम्"
    },
    "center": [
      79.31716,
      9.28805
    ],
    "zoom": 6.3,
    "kind": "tradition",
    "summary": {
      "en": "Ramanathaswamy Temple is traditionally associated with Shri Ram worshipping Shiva. The Ramayana describes the Setu crossing.",
      "hi": "रामनाथस्वामी मंदिर को परम्परा श्रीराम की शिव-पूजा से जोड़ती है। रामायण में सेतु पार करने का वर्णन है।",
      "sa": "रामनाथस्वामिमन्दिरं श्रीरामस्य शिवपूजया परम्परया सम्बद्धम्। रामायणे सेतुतरणं वर्णितम्।"
    },
    "scripture": "Yuddha Kanda describes the Setu crossing and return; no direct modern temple identification established from this text alone.",
    "geography": {
      "label": "mapcarta.com",
      "url": "https://mapcarta.com/W362706060"
    },
    "attractions": [
      {
        "name": {
          "en": "Ramanathaswamy Temple, Rameswaram",
          "hi": "रामनाथस्वामी मंदिर, रामेश्वरम्",
          "sa": "रामनाथस्वामिमन्दिरम्, रामेश्वरम्"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/ramanathaswamy-temple/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ramanathapuram.nic.in/tourist-place/ramanathaswamy-temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Agni Theertham",
          "hi": "अग्नि तीर्थ",
          "sa": "अग्नितीर्थम्"
        },
        "url": "https://www.ttdcbooking.com/destinations/agni-theertham-beach",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.ttdcbooking.com/destinations/agni-theertham-beach",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Kothandaramaswamy Temple",
          "hi": "कोदंडरामस्वामी मंदिर",
          "sa": "कोदण्डरामस्वामिमन्दिरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Kothandaramaswamy%20Temple%2C%20Dhanushkodi%20Road%2C%20Rameswaram%2C%20India&query_place_id=ChIJlRcyXujiATsRCn11gysx8VM",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://ramanathapuram.nic.in/tourist-place/dhanushkodi/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Dhanushkodi Historic Town and Beach",
          "hi": "धनुष्कोडि ऐतिहासिक नगर और समुद्र तट",
          "sa": "धनुष्कोटिप्राचीननगरं समुद्रतटश्च"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/dhanushkodi/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ramanathapuram.nic.in/tourist-place/dhanushkodi/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Dr APJ Abdul Kalam Memorial",
          "hi": "डॉ. ए.पी.जे. अब्दुल कलाम स्मारक",
          "sa": "डा. ए.पी.जे. अब्दुलकलामस्मारकम्"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/dr-apj-abdul-kalams-memorial/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ramanathapuram.nic.in/tourist-place/dr-apj-abdul-kalams-memorial/",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/rameswaram.webp"
  },
  {
    "slug": "dhanushkodi",
    "name": {
      "en": "Dhanushkodi",
      "hi": "धनुष्कोडि",
      "sa": "धनुष्कोटिः"
    },
    "region": {
      "en": "Tamil Nadu, India",
      "hi": "तमिलनाडु, भारत",
      "sa": "तमिळनाडुः, भारतम्"
    },
    "center": [
      79.34764,
      9.23292
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Kothandaramaswamy Temple commemorates Vibhishana taking refuge with Shri Ram in local tradition. The pin is the temple on Dhanushkodi Road, not the town tip.",
      "hi": "स्थानीय परम्परा कोदंडरामस्वामी मंदिर को विभीषण की श्रीराम के पास शरणागति से जोड़ती है। चिन्ह धनुष्कोडि मार्ग पर मंदिर का है, नगर के अंतिम छोर का नहीं।",
      "sa": "स्थानीयपरम्परा कोदण्डरामस्वामिमन्दिरं विभीषणस्य श्रीरामशरणागतिप्रसङ्गेन सम्बध्नाति। चिह्नं धनुष्कोटिमार्गस्थमन्दिरस्य अस्ति।"
    },
    "scripture": "Yuddha Kanda 17–19: Vibhishana takes refuge with Shri Ram.",
    "geography": {
      "label": "mapcarta.com",
      "url": "https://mapcarta.com/W364896944"
    },
    "attractions": [
      {
        "name": {
          "en": "Dhanushkodi Historic Town and Beach",
          "hi": "धनुष्कोडि ऐतिहासिक नगर और समुद्र तट",
          "sa": "धनुष्कोटिप्राचीननगरं समुद्रतटश्च"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/dhanushkodi/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ramanathapuram.nic.in/tourist-place/dhanushkodi/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Arichal Munai",
          "hi": "अरिचल मुनै",
          "sa": "अरिचलमुनै"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Arichal%20Munai%20%28Last%20Road%20of%20India%29%20-%20Rameswaram%2C%205C2X%2B5JJ%2C%20Dhanushkodi%20Beach%20Rd%2C%20Rameswaram%2C%20Tamil%20Nadu%20623526%2C%20India&query_place_id=ChIJo741OAAD_joRmbVF8Gdb0s4",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Arichal%20Munai%20%28Last%20Road%20of%20India%29%20-%20Rameswaram%2C%205C2X%2B5JJ%2C%20Dhanushkodi%20Beach%20Rd%2C%20Rameswaram%2C%20Tamil%20Nadu%20623526%2C%20India&query_place_id=ChIJo741OAAD_joRmbVF8Gdb0s4",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Kothandaramaswamy Temple",
          "hi": "कोदंडरामस्वामी मंदिर",
          "sa": "कोदण्डरामस्वामिमन्दिरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Kothandaramaswamy%20Temple%2C%20Dhanushkodi%20Road%2C%20Rameswaram%2C%20India&query_place_id=ChIJlRcyXujiATsRCn11gysx8VM",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://ramanathapuram.nic.in/tourist-place/dhanushkodi/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Ramanathaswamy Temple, Rameswaram",
          "hi": "रामनाथस्वामी मंदिर, रामेश्वरम्",
          "sa": "रामनाथस्वामिमन्दिरम्, रामेश्वरम्"
        },
        "url": "https://ramanathapuram.nic.in/tourist-place/ramanathaswamy-temple/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://ramanathapuram.nic.in/tourist-place/ramanathaswamy-temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Agni Theertham",
          "hi": "अग्नि तीर्थ",
          "sa": "अग्नितीर्थम्"
        },
        "url": "https://www.ttdcbooking.com/destinations/agni-theertham-beach",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.ttdcbooking.com/destinations/agni-theertham-beach",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/dhanushkodi.webp"
  },
  {
    "slug": "talaimannar",
    "name": {
      "en": "Talaimannar",
      "hi": "तलाईमन्नार",
      "sa": "तलाईमन्नारम्"
    },
    "region": {
      "en": "Northern Province, Sri Lanka",
      "hi": "उत्तरी प्रांत, श्रीलंका",
      "sa": "उत्तरप्रदेशः, श्रीलङ्का"
    },
    "center": [
      79.69873,
      9.08145
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "The Ramayana describes the bridge to Lanka. This modern coastal viewpoint is associated with Rama Setu; it is not a proven ancient landing point.",
      "hi": "रामायण में लंका तक सेतु का वर्णन है। यह आधुनिक तटीय दृश्य स्थल राम सेतु से जुड़ा है, प्रमाणित प्राचीन उतरने का स्थान नहीं।",
      "sa": "रामायणे लङ्कापर्यन्तं सेतुः वर्णितः। आधुनिकं तटदर्शनस्थलं रामसेतुना सम्बद्धम्, न प्रमाणितप्राचीनावतरणस्थलम्।"
    },
    "scripture": "Yuddha Kanda 22: construction of bridge and crossing to Lanka.",
    "geography": {
      "label": "mapcarta.com",
      "url": "https://mapcarta.com/N10976238973"
    },
    "attractions": [
      {
        "name": {
          "en": "Talaimannar Lighthouse",
          "hi": "तलाईमन्नार प्रकाश स्तंभ",
          "sa": "तलाईमन्नारदीपस्तम्भः"
        },
        "url": "https://tourismnorth.lk/destinations/show/talaimannar-light-house",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tourismnorth.lk/destinations/show/talaimannar-light-house",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Talaimannar Old Ferry Pier",
          "hi": "तलाईमन्नार पुराना नौका घाट",
          "sa": "तलाईमन्नारपुरातननौकाघट्टः"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Talaimannar%20old%20pier%2C%204P5J%2BW36%2C%20A14%2C%20Talaimannar%20Pier%2C%20Sri%20Lanka&query_place_id=ChIJc-4XojcL_joRbM7y1LniAHs",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.epicsrilankaholidays.com/things-to-do/mannar/talaimannar.html",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Talaimannar Pier Beach",
          "hi": "तलाईमन्नार समुद्र तट",
          "sa": "तलाईमन्नारसमुद्रतटः"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Talaimannar%20Pier%20Beach%2C%204P4P%2BCHW%2C%20Talaimannar%20pier%2C%20Beach%20Rd%2C%20Talaimannar%2C%20Sri%20Lanka&query_place_id=ChIJ92gKzjQL_joRoUbJoqP2Mqk",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.epicsrilankaholidays.com/things-to-do/mannar/talaimannar.html",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Rama Setu coastal viewpoint (shore only)",
          "hi": "राम सेतु तटीय दृश्य स्थल (केवल तट)",
          "sa": "रामसेतुतटदर्शनस्थलम् (केवलं तटात्)"
        },
        "url": "https://mapcarta.com/N10976238973",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://tourismnorth.lk/destinations/show/ram-s-bridge",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Mannar Dutch Fort (regional excursion)",
          "hi": "मन्नार डच किला (क्षेत्रीय भ्रमण)",
          "sa": "मन्नारडच्दुर्गम् (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://tourismnorth.lk/destinations/show/forts-in-mannar",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tourismnorth.lk/destinations/show/forts-in-mannar",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/talaimannar.webp"
  },
  {
    "slug": "mannar",
    "name": {
      "en": "Mannar",
      "hi": "मन्नार",
      "sa": "मन्नारम्"
    },
    "region": {
      "en": "Northern Province, Sri Lanka",
      "hi": "उत्तरी प्रांत, श्रीलंका",
      "sa": "उत्तरप्रदेशः, श्रीलङ्का"
    },
    "center": [
      79.96224,
      8.95782
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Sri Lankan pilgrimage tradition associates Thiruketheeswaram Temple with Shri Ram’s worship of Shiva after the battle.",
      "hi": "श्रीलंका की तीर्थ परम्परा तिरुकेतीश्वरम मंदिर को युद्ध के बाद श्रीराम की शिव-पूजा से जोड़ती है।",
      "sa": "श्रीलङ्कायाः तीर्थपरम्परा तिरुकेतीश्वरमन्दिरं युद्धानन्तरं श्रीरामस्य शिवपूजया सम्बध्नाति।"
    },
    "scripture": "No direct modern temple name verified in Valmiki Ramayana.",
    "geography": {
      "label": "mapcarta.com",
      "url": "https://mapcarta.com/34492814"
    },
    "attractions": [
      {
        "name": {
          "en": "Thiruketheeswaram Temple",
          "hi": "तिरुकेतीश्वरम मंदिर",
          "sa": "तिरुकेतीश्वरमन्दिरम्"
        },
        "url": "https://tourismnorth.lk/destinations/show/thirukketheeswaram-temple",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tourismnorth.lk/destinations/show/thirukketheeswaram-temple",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Mannar Dutch Fort",
          "hi": "मन्नार डच किला",
          "sa": "मन्नारडच्दुर्गम्"
        },
        "url": "https://tourismnorth.lk/destinations/show/forts-in-mannar",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tourismnorth.lk/destinations/show/forts-in-mannar",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Baobab Tree, Pallimunai",
          "hi": "बाओबाब वृक्ष, पल्लिमुनै",
          "sa": "बाओबाबवृक्षः, पल्लिमुनै"
        },
        "url": "https://tourismnorth.lk/destinations/show/baobab-tree",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tourismnorth.lk/destinations/show/baobab-tree",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Vankalai Bird Sanctuary",
          "hi": "वनकलै पक्षी अभयारण्य",
          "sa": "वनकलैपक्ष्यभयारण्यम्"
        },
        "url": "https://tourismnorth.lk/destinations/show/vankalai-birds-sanctuary",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tourismnorth.lk/destinations/show/vankalai-birds-sanctuary",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Doric Fort at Arippu",
          "hi": "डोरिक किला, अरिप्पु",
          "sa": "डोरिकदुर्गम्, अरिप्पु"
        },
        "url": "https://tourismnorth.lk/destinations/show/doric-fort-at-arippu",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tourismnorth.lk/destinations/show/doric-fort-at-arippu",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/thiruketheeswaram.webp"
  },
  {
    "slug": "chilaw",
    "name": {
      "en": "Chilaw",
      "hi": "चिलाव",
      "sa": "चिलावम्"
    },
    "region": {
      "en": "North Western Province, Sri Lanka",
      "hi": "उत्तर-पश्चिमी प्रांत, श्रीलंका",
      "sa": "वायव्यप्रदेशः, श्रीलङ्का"
    },
    "center": [
      79.81674,
      7.58088
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Sri Lankan pilgrimage tradition associates Munneswaram Temple with Shri Ram seeking Shiva’s guidance after the war.",
      "hi": "श्रीलंका की तीर्थ परम्परा मुन्नेश्वरम मंदिर को युद्ध के बाद श्रीराम द्वारा शिव का मार्गदर्शन लेने से जोड़ती है।",
      "sa": "श्रीलङ्कायाः तीर्थपरम्परा मुन्नेश्वरमन्दिरं युद्धानन्तरं श्रीरामस्य शिवमार्गदर्शनप्रार्थनया सम्बध्नाति।"
    },
    "scripture": "No direct modern temple name verified in Valmiki Ramayana.",
    "geography": {
      "label": "mapcarta.com",
      "url": "https://mapcarta.com/W320244460"
    },
    "attractions": [
      {
        "name": {
          "en": "Munneswaram Temple",
          "hi": "मुन्नेश्वरम मंदिर",
          "sa": "मुन्नेश्वरमन्दिरम्"
        },
        "url": "https://www.munneswaram.com/temple/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.munneswaram.com/temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Manavari Shivan Kovil",
          "hi": "मनावरी शिवन कोविल",
          "sa": "मनावरीशिवमन्दिरम्"
        },
        "url": "https://www.srilankatravelguides.com/destinations/manavari-temple-chilaw",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.srilankatravelguides.com/destinations/manavari-temple-chilaw",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Chilaw Beach Park",
          "hi": "चिलाव समुद्र तट उद्यान",
          "sa": "चिलावसमुद्रतटोद्याने"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Chilaw%20Beach%20Park%2C%20Chilaw%2C%20Sri%20Lanka&query_place_id=ChIJiTKLeNXL4joRK6VY2ryScQU",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.lovesrilanka.org/explore-chilaw-in-a-day/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Anawilundawa Wetland Sanctuary",
          "hi": "अनाविलुंडावा आर्द्रभूमि अभयारण्य",
          "sa": "अनाविलुण्डावार्द्रभूम्यभयारण्यम्"
        },
        "url": "https://www.lovesrilanka.org/anawilundawa-wetland-sanctuary/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.lovesrilanka.org/anawilundawa-wetland-sanctuary/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Sri Vijayarama Viharaya, Chilaw",
          "hi": "श्री विजयाराम विहार, चिलाव",
          "sa": "श्रीविजयारामविहारः, चिलावम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Sri%20Vijayarama%20Viharaya%20%E0%B7%80%E0%B7%92%E0%B6%A2%E0%B6%BA%E0%B7%8F%E0%B6%BB%E0%B7%8F%E0%B6%B8%20%E0%B7%80%E0%B7%92%E0%B7%84%E0%B7%8F%E0%B6%BB%E0%B6%BA%20%E0%B7%84%E0%B6%BD%E0%B7%8F%E0%B7%80%E0%B6%AD%2C%20HQGW%2B7JW%2C%20Colombo%20-%20Puttalam%20Rd%2C%20Chilaw%2061000%2C%20Sri%20Lanka&query_place_id=ChIJ22qo0WLJ4joRHiy1JkYy0KY",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Sri%20Vijayarama%20Viharaya%20%E0%B7%80%E0%B7%92%E0%B6%A2%E0%B6%BA%E0%B7%8F%E0%B6%BB%E0%B7%8F%E0%B6%B8%20%E0%B7%80%E0%B7%92%E0%B7%84%E0%B7%8F%E0%B6%BB%E0%B6%BA%20%E0%B7%84%E0%B6%BD%E0%B7%8F%E0%B7%80%E0%B6%AD%2C%20HQGW%2B7JW%2C%20Colombo%20-%20Puttalam%20Rd%2C%20Chilaw%2061000%2C%20Sri%20Lanka&query_place_id=ChIJ22qo0WLJ4joRHiy1JkYy0KY",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/munneswaram.webp"
  },
  {
    "slug": "manavari",
    "name": {
      "en": "Manavari",
      "hi": "मनावरी",
      "sa": "मनावरी"
    },
    "region": {
      "en": "North Western Province, Sri Lanka",
      "hi": "उत्तर-पश्चिमी प्रांत, श्रीलंका",
      "sa": "वायव्यप्रदेशः, श्रीलङ्का"
    },
    "center": [
      79.8312998,
      7.647327
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Sri Lankan pilgrimage tradition associates Manavari Shivan Kovil with Shri Ram’s post-war worship of Shiva.",
      "hi": "श्रीलंका की तीर्थ परम्परा मनावरी शिवन कोविल को युद्ध के बाद श्रीराम की शिव-पूजा से जोड़ती है।",
      "sa": "श्रीलङ्कायाः तीर्थपरम्परा मनावरीशिवमन्दिरं युद्धानन्तरं श्रीरामस्य शिवपूजया सम्बध्नाति।"
    },
    "scripture": "No direct modern temple name verified in Valmiki Ramayana.",
    "geography": {
      "label": "sri-lanka.worldplaces.me",
      "url": "https://sri-lanka.worldplaces.me/review/100313087-manavari-sivan-kovil.html"
    },
    "attractions": [
      {
        "name": {
          "en": "Munneswaram Temple",
          "hi": "मुन्नेश्वरम मंदिर",
          "sa": "मुन्नेश्वरमन्दिरम्"
        },
        "url": "https://www.munneswaram.com/temple/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.munneswaram.com/temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Chilaw Beach Park",
          "hi": "चिलाव समुद्र तट उद्यान",
          "sa": "चिलावसमुद्रतटोद्याने"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Chilaw%20Beach%20Park%2C%20Chilaw%2C%20Sri%20Lanka&query_place_id=ChIJiTKLeNXL4joRK6VY2ryScQU",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.lovesrilanka.org/explore-chilaw-in-a-day/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Anawilundawa Wetland Sanctuary",
          "hi": "अनाविलुंडावा आर्द्रभूमि अभयारण्य",
          "sa": "अनाविलुण्डावार्द्रभूम्यभयारण्यम्"
        },
        "url": "https://www.lovesrilanka.org/anawilundawa-wetland-sanctuary/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.lovesrilanka.org/anawilundawa-wetland-sanctuary/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Sri Vijayarama Viharaya, Chilaw",
          "hi": "श्री विजयाराम विहार, चिलाव",
          "sa": "श्रीविजयारामविहारः, चिलावम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Sri%20Vijayarama%20Viharaya%20%E0%B7%80%E0%B7%92%E0%B6%A2%E0%B6%BA%E0%B7%8F%E0%B6%BB%E0%B7%8F%E0%B6%B8%20%E0%B7%80%E0%B7%92%E0%B7%84%E0%B7%8F%E0%B6%BB%E0%B6%BA%20%E0%B7%84%E0%B6%BD%E0%B7%8F%E0%B7%80%E0%B6%AD%2C%20HQGW%2B7JW%2C%20Colombo%20-%20Puttalam%20Rd%2C%20Chilaw%2061000%2C%20Sri%20Lanka&query_place_id=ChIJ22qo0WLJ4joRHiy1JkYy0KY",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Sri%20Vijayarama%20Viharaya%20%E0%B7%80%E0%B7%92%E0%B6%A2%E0%B6%BA%E0%B7%8F%E0%B6%BB%E0%B7%8F%E0%B6%B8%20%E0%B7%80%E0%B7%92%E0%B7%84%E0%B7%8F%E0%B6%BB%E0%B6%BA%20%E0%B7%84%E0%B6%BD%E0%B7%8F%E0%B7%80%E0%B6%AD%2C%20HQGW%2B7JW%2C%20Colombo%20-%20Puttalam%20Rd%2C%20Chilaw%2061000%2C%20Sri%20Lanka&query_place_id=ChIJ22qo0WLJ4joRHiy1JkYy0KY",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/manavari.webp"
  },
  {
    "slug": "trincomalee",
    "name": {
      "en": "Trincomalee",
      "hi": "त्रिंकोमाली",
      "sa": "त्रिंकोमाली"
    },
    "region": {
      "en": "Eastern Province, Sri Lanka",
      "hi": "पूर्वी प्रांत, श्रीलंका",
      "sa": "पूर्वप्रदेशः, श्रीलङ्का"
    },
    "center": [
      81.24528,
      8.58257
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Sri Lankan pilgrimage tradition associates Koneswaram Temple with Shri Ram installing a Shiva lingam after the battle.",
      "hi": "श्रीलंका की तीर्थ परम्परा कोनेश्वरम मंदिर को युद्ध के बाद श्रीराम द्वारा शिवलिंग की स्थापना से जोड़ती है।",
      "sa": "श्रीलङ्कायाः तीर्थपरम्परा कोनेश्वरमन्दिरं युद्धानन्तरं श्रीरामेण शिवलिङ्गस्थापनया सम्बध्नाति।"
    },
    "scripture": "No direct modern temple name verified.",
    "geography": {
      "label": "mapcarta.com",
      "url": "https://mapcarta.com/W495792678"
    },
    "attractions": [
      {
        "name": {
          "en": "Thiru Koneswaram Temple",
          "hi": "तिरु कोनेश्वरम मंदिर",
          "sa": "तिरुकोनेश्वरमन्दिरम्"
        },
        "url": "https://koneswaram.com/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://koneswaram.com/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Fort Frederick",
          "hi": "फोर्ट फ्रेडरिक",
          "sa": "फ्रेडरिकदुर्गम्"
        },
        "url": "https://connectlanka.com/attractions/fort-frederick/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://connectlanka.com/attractions/fort-frederick/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Kanniya Hot Springs",
          "hi": "कन्निया गर्म जलस्रोत",
          "sa": "कन्नियाउष्णजलस्रोतांसि"
        },
        "url": "https://www.trawell.in/sri-lanka/trincomalee/kanniya-hot-water-springs",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.trawell.in/sri-lanka/trincomalee/kanniya-hot-water-springs",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Maritime and Naval History Museum, Trincomalee",
          "hi": "समुद्री एवं नौसैनिक इतिहास संग्रहालय, त्रिंकोमाली",
          "sa": "समुद्रनौसेतिहाससंग्रहालयः, त्रिंकोमाली"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Maritime%20And%20Naval%20History%20Museum%2C%20Lavender%20Ln%2C%20Trincomalee%2C%20Sri%20Lanka&query_place_id=ChIJjV6P7bC8-zoRCTaicUxY1G4",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Maritime%20And%20Naval%20History%20Museum%2C%20Lavender%20Ln%2C%20Trincomalee%2C%20Sri%20Lanka&query_place_id=ChIJjV6P7bC8-zoRCTaicUxY1G4",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Pigeon Island National Park",
          "hi": "पिजन द्वीप राष्ट्रीय उद्यान",
          "sa": "पिजनद्वीपराष्ट्रियोद्यानम्"
        },
        "url": "https://www.mwfc.gov.lk/wp-content/uploads/2023/07/E-Book-.-Publication-English-Volume-2-1.pdf#page=89",
        "verification": {
          "linkType": "published_guide_section",
          "sourceUrl": "https://www.mwfc.gov.lk/wp-content/uploads/2023/07/E-Book-.-Publication-English-Volume-2-1.pdf#page=89",
          "checkedOn": "2026-12-31"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/koneswaram.webp"
  },
  {
    "slug": "divurumpola",
    "name": {
      "en": "Divurumpola",
      "hi": "दिवुरुम्पोला",
      "sa": "दिवुरुम्पोला"
    },
    "region": {
      "en": "Uva Province, Sri Lanka",
      "hi": "ऊवा प्रांत, श्रीलंका",
      "sa": "ऊवाप्रदेशः, श्रीलङ्का"
    },
    "center": [
      80.88497,
      6.90278
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "The Ramayana describes Sita’s trial by fire. Local pilgrimage tradition associates Divurumpola with that episode.",
      "hi": "रामायण में माता सीता की अग्नि-परीक्षा का वर्णन है। स्थानीय तीर्थ परम्परा दिवुरुम्पोला को इस प्रसंग से जोड़ती है।",
      "sa": "रामायणे सीतायाः अग्निपरीक्षा वर्णिता। स्थानीयतीर्थपरम्परा दिवुरुम्पोला इति स्थलं तेन प्रसङ्गेन सम्बध्नाति।"
    },
    "scripture": "IIT Kanpur edition Yuddha Kanda 119–121: Sita enters the fire and is restored by Agni.",
    "geography": {
      "label": "mapcarta.com",
      "url": "https://mapcarta.com/N1821136023"
    },
    "attractions": [
      {
        "name": {
          "en": "Divurumpola Raja Maha Viharaya",
          "hi": "दिवुरुम्पोला राजा महा विहार",
          "sa": "दिवुरुम्पोलाराजमहाविहारः"
        },
        "url": "https://www.lakpura.com/pages/divurumpola-temple",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.lakpura.com/pages/divurumpola-temple",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Seetha Amman Kovil, Seetha Eliya",
          "hi": "सीता अम्मन मंदिर, सीता एलिया",
          "sa": "सीतामातृमन्दिरम्, सीताएलिया"
        },
        "url": "https://tourism.cp.gov.lk/en/seetha-amman-kovil",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://tourism.cp.gov.lk/en/seetha-amman-kovil",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Hakgala Botanic Gardens",
          "hi": "हकगला वनस्पति उद्यान",
          "sa": "हकगलावनस्पत्युद्यानम्"
        },
        "url": "https://en.botanicgardens.gov.lk/service/botanic-gardens-hakgala/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://en.botanicgardens.gov.lk/service/botanic-gardens-hakgala/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Dhowa Rock Temple, Bandarawela",
          "hi": "धोवा शैल मंदिर, बंदारवेला",
          "sa": "धोवाशैलमन्दिरम्, बन्दारवेला"
        },
        "url": "https://touringsrilanka.com/attraction/dhowa-rock-temple/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://touringsrilanka.com/attraction/dhowa-rock-temple/",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Gregory Lake, Nuwara Eliya (regional excursion)",
          "hi": "ग्रेगरी झील, नुवारा एलिया (क्षेत्रीय भ्रमण)",
          "sa": "ग्रेगरीसरः, नुवाराएलिया (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://www.srilanka.travel/attractions/gregory-lake",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://www.srilanka.travel/attractions/gregory-lake",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/divurumpola.webp"
  },
  {
    "slug": "dunuwila",
    "name": {
      "en": "Dunuwila",
      "hi": "दुनुविला",
      "sa": "दुनुविला"
    },
    "region": {
      "en": "Central Province, Sri Lanka",
      "hi": "मध्य प्रांत, श्रीलंका",
      "sa": "मध्यप्रदेशः, श्रीलङ्का"
    },
    "center": [
      80.9260577,
      7.6186714
    ],
    "zoom": 7.6,
    "kind": "tradition",
    "summary": {
      "en": "Sri Lankan tradition associates Dunuwila Lake with the final battle. The pin marks a named modern landmark near the lake, not the battle site or a public entrance.",
      "hi": "श्रीलंका की परम्परा दुनुविला झील को अंतिम युद्ध से जोड़ती है। चिन्ह झील के पास आधुनिक स्थल का है, युद्ध स्थल या सार्वजनिक प्रवेश का नहीं।",
      "sa": "श्रीलङ्कायाः परम्परा दुनुविलासरः अन्तिमयुद्धेन सम्बध्नाति। चिह्नं सरःसमीपस्थस्य आधुनिकस्थलस्य अस्ति, न युद्धस्थलस्य न सार्वजनिकप्रवेशस्य।"
    },
    "scripture": "IIT Kanpur edition Yuddha Kanda 111: Ravana is defeated by Shri Ram.",
    "geography": {
      "label": "google.com",
      "url": "https://www.google.com/maps/place/Lavendish+Wild+Safari/@7.6186714,80.9260577,17z/data=!4m9!3m8!1s0x3ae4ac3c06a214ab:0x9ba32d204a08d51f!5m2!4m1!1i2!8m2!3d7.6186714!4d80.9260577!16s%2Fg%2F11fztnmhyt"
    },
    "attractions": [
      {
        "name": {
          "en": "Dunuwila Lake (local guide required)",
          "hi": "दुनुविला झील (स्थानीय मार्गदर्शक आवश्यक)",
          "sa": "दुनुविलासरः (स्थानीयमार्गदर्शकः आवश्यकः)"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Dunuvila%20Wewa%2C%20JW8F%2B992%2C%20Wawe%2C%20Sri%20Lanka&query_place_id=ChIJy7c53OWt5DoR7Vlj8uBaIqw",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.lakpura.com/pages/dunuwila",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Wasgamuwa National Park",
          "hi": "वसगमुवा राष्ट्रीय उद्यान",
          "sa": "वसगमुवाराष्ट्रियोद्यानम्"
        },
        "url": "https://lk.chm-cbd.net/en/protected-areas/wasgamuwa-national-park",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://lk.chm-cbd.net/en/protected-areas/wasgamuwa-national-park",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Wasgamuwa National Park Visitor Centre and Museum",
          "hi": "वसगमुवा राष्ट्रीय उद्यान आगंतुक केंद्र और संग्रहालय",
          "sa": "वसगमुवाराष्ट्रियोद्यानस्य आगन्तुककेन्द्रं संग्रहालयश्च"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Wasgamuwa%20National%20Park%20Visitor%20center%20%26%20museum%2C%20B484%2C%20Sri%20Lanka&query_place_id=ChIJgz_Zzaut5DoRipjmrNrOHe0",
        "verification": {
          "linkType": "mapped_place",
          "sourceUrl": "https://www.google.com/maps/search/?api=1&query=Wasgamuwa%20National%20Park%20Visitor%20center%20%26%20museum%2C%20B484%2C%20Sri%20Lanka&query_place_id=ChIJgz_Zzaut5DoRipjmrNrOHe0",
          "checkedOn": "2026-12-31"
        }
      },
      {
        "name": {
          "en": "Buduruwayaya Archaeological Site, Bakamuna (regional excursion)",
          "hi": "बुदुरुवयाया पुरातात्त्विक स्थल, बकामुना (क्षेत्रीय भ्रमण)",
          "sa": "बुदुरुवयायापुरातत्त्वस्थलम्, बकामुना (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://amazinglanka.com/wp/Buduruwayaya/",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://amazinglanka.com/wp/Buduruwayaya/",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      },
      {
        "name": {
          "en": "Mahiyangana Raja Maha Viharaya (regional excursion)",
          "hi": "महियंगना राजा महा विहार (क्षेत्रीय भ्रमण)",
          "sa": "महियङ्गनाराजमहाविहारः (प्रादेशिकभ्रमणम्)"
        },
        "url": "https://mahiyanganarajamahaviharaya.com/about?id=1&lang=en",
        "verification": {
          "linkType": "published_detail",
          "sourceUrl": "https://mahiyanganarajamahaviharaya.com/about?id=1&lang=en",
          "checkedOn": "2026-12-31",
          "visitScope": "regional_excursion"
        }
      }
    ],
    "image": "/images/map/destination-illustrations/dunuwila.webp"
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
  subtitle: { en: '34 Ramayana-associated destinations', hi: 'रामायण से जुड़े 34 स्थल', sa: 'रामायणसम्बद्धानि ३४ स्थलानि' },
  play: { en: 'Resume', hi: 'जारी रखें', sa: 'यात्रां पुनः प्रवर्तयतु' },
  pause: { en: 'Pause', hi: 'विराम', sa: 'विरामः' },
  previous: { en: 'Previous', hi: 'पिछला', sa: 'पूर्वम्' },
  next: { en: 'Next', hi: 'अगला', sa: 'अग्रिमम्' },
  restart: { en: 'Restart', hi: 'पुनः आरम्भ', sa: 'पुनरारम्भः' },
  explore: { en: 'Explore destination', hi: 'स्थान का विवरण देखें', sa: 'स्थलविवरणम्' },
  all: { en: 'All destinations', hi: 'सभी पड़ाव', sa: 'सर्वाणि स्थलानि' },
  loading: { en: 'Loading satellite map…', hi: 'उपग्रह मानचित्र लोड हो रहा है…', sa: 'उपग्रहमानचित्रं सज्जं भवति…' },
  fallback: { en: 'Using the local 2D map', hi: 'स्थानीय द्वि-आयामी मानचित्र', sa: 'स्थानीयं द्विविमीयं मानचित्रम्' },
  disclaimer: { en: 'Illustrative sequence of modern pilgrimage sites and Ramayana-associated places, including indirect associations; not a verified ancient itinerary.', hi: 'यह आधुनिक तीर्थों और रामायण से जुड़े स्थलों का सांकेतिक क्रम है, जिसमें अप्रत्यक्ष सम्बन्ध भी हैं; यह प्रमाणित प्राचीन यात्रा मार्ग नहीं है।', sa: 'आधुनिकतीर्थानां रामायणसम्बद्धस्थलानां च सांकेतिकः क्रमः, परोक्षसम्बन्धा अपि सन्ति; न प्रमाणितः प्राचीनमार्गः।' },
  approximate: { en: 'Approximate modern location', hi: 'आधुनिक स्थान (अनुमानित)', sa: 'आधुनिकस्थलम् (आनुमानिकम्)' },
  traditional: { en: 'Traditional geographical association', hi: 'पारम्परिक भौगोलिक पहचान', sa: 'पारम्परिकभौगोलिकसम्बन्धः' },
  regional: { en: 'Illustrative regional focus, not an exact site', hi: 'सांकेतिक क्षेत्रीय केंद्र, सटीक स्थल नहीं', sa: 'सांकेतिकप्रदेशकेन्द्रम्, न निश्चितस्थलम्' },
  back: { en: 'Return to map', hi: 'मानचित्र पर लौटें', sa: 'मानचित्रं प्रति' },
  sources: { en: 'Sources and references', hi: 'स्रोत और सन्दर्भ', sa: 'स्रोतांसि सन्दर्भाश्च' },
  sacred: { en: 'Nearby places to visit', hi: 'आसपास के दर्शनीय स्थल', sa: 'समीपस्थानि दर्शनीयस्थलानि' },
  noSites: { en: 'Nearby places have not yet been listed. Check with a local guide.', hi: 'आसपास के स्थल अभी सूचीबद्ध नहीं हैं। स्थानीय मार्गदर्शक से जानकारी लें।', sa: 'समीपस्थानि स्थलानि अद्यापि न सूचीकृतानि। स्थानीयमार्गदर्शकं पृच्छन्तु।' },
  visitNote: { en: 'Modern pilgrimage sites and traditional associations; check local guidance before travelling.', hi: 'आधुनिक तीर्थ स्थल और पारम्परिक मान्यताएँ; यात्रा से पहले स्थानीय जानकारी देखें।', sa: 'आधुनिकतीर्थस्थलानि पारम्परिकसम्बन्धाश्च; यात्रायाः पूर्वं स्थानीयसूचनां पश्यन्तु।' },
  story: { en: 'Ramayana connection', hi: 'रामायण से सम्बन्ध', sa: 'रामायणसम्बन्धः' },
} satisfies Record<string, MapText>
export function locationLabel(stop: MapStop): MapText {
  return stop.kind === 'region' ? mapCopy.regional : stop.kind === 'tradition' ? mapCopy.traditional : mapCopy.approximate
}
