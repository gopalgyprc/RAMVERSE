export type MapText = { en: string; hi: string; sa: string }
export type MapSource = { label: string; url: string }
export type MapAttraction = { name: MapText; url: string }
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
    "image": ""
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
    "attractions": [],
    "image": ""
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
          "en": "Shringaverpur sacred riverfront",
          "hi": "शृंगवेरपुर का पावन गंगा तट",
          "sa": "शृङ्गवेरपुरस्य गङ्गातटः"
        },
        "url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/prayagraj/shringverpur"
      }
    ],
    "image": ""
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
        "url": "https://www.google.com/maps/search/?api=1&query=Triveni%20Sangam%2C%20Prayagraj%2C%20India"
      },
      {
        "name": {
          "en": "Bharadwaj Ashram (Colonelganj)",
          "hi": "भारद्वाज आश्रम (कर्नलगंज)",
          "sa": "भरद्वाजाश्रमः (कर्नलगञ्ज्)"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Bharadwaj%20Ashram%20(Colonelganj)%2C%20Prayagraj%2C%20India"
      },
      {
        "name": {
          "en": "Sankat Mochan Hanuman Temple (Daraganj)",
          "hi": "संकटमोचन हनुमान मंदिर (दारागंज)",
          "sa": "सङ्कटमोचनहनुमन्मन्दिरम् (दारागञ्ज्)"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Sankat%20Mochan%20Hanuman%20Temple%20(Daraganj)%2C%20Prayagraj%2C%20India"
      }
    ],
    "image": ""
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
          "en": "Kamadgiri",
          "hi": "कामदगिरि",
          "sa": "कामदगिरिः"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Kamadgiri%2C%20Chitrakoot%2C%20India"
      },
      {
        "name": {
          "en": "Ramghat",
          "hi": "रामघाट",
          "sa": "रामघट्टः"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Ramghat%2C%20Chitrakoot%2C%20India"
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
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
        "url": "https://www.google.com/maps/search/?api=1&query=Kalaram%20Mandir%2C%20Panchavati%2C%20Nashik%2C%20India"
      },
      {
        "name": {
          "en": "Sita Gufa",
          "hi": "सीता गुफा",
          "sa": "सीतागुहा"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Sita%20Gufa%2C%20Panchavati%2C%20Nashik%2C%20India"
      },
      {
        "name": {
          "en": "Tapovan",
          "hi": "तपोवन",
          "sa": "तपोवनम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Tapovan%2C%20Panchavati%2C%20Nashik%2C%20India"
      }
    ],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "image": ""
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
    "attractions": [],
    "image": ""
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
          "en": "Kote Anjaneya Swamy Temple",
          "hi": "कोटे आंजनेय स्वामी मंदिर",
          "sa": "कोटे आञ्जनेयस्वामिमन्दिरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Kote%20Anjaneya%20Swamy%20Temple%2C%20Banavara%2C%20Karnataka%2C%20India&query_place_id=ChIJVVVVFWm5ujsRDik4bNohC7I"
      }
    ],
    "image": ""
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
          "en": "Prasanna Subramanya Temple",
          "hi": "प्रसन्न सुब्रमण्य मंदिर",
          "sa": "प्रसन्नसुब्रह्मण्यमन्दिरम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Prasanna%20Subramanya%20Temple%2C%20Ramanathapura%2C%20Karnataka%2C%20India"
      }
    ],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
        "url": "https://www.google.com/maps/search/?api=1&query=Kothandaramaswamy%20Temple%2C%20Rameswaram%2C%20India"
      }
    ],
    "image": ""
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
      }
    ],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
    "attractions": [],
    "image": ""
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
          "en": "Wasgamuwa National Park",
          "hi": "वसगमुवा राष्ट्रीय उद्यान",
          "sa": "वसगमुवा राष्ट्रियोद्यानम्"
        },
        "url": "https://www.google.com/maps/search/?api=1&query=Wasgamuwa%20National%20Park%2C%20Sri%20Lanka"
      }
    ],
    "image": ""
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
