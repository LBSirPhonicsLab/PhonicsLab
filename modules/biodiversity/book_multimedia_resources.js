// book_multimedia_resources.js
// 19 अध्यायों के लिए विषय-वार आधिकारिक वेबसाइट्स, यूट्यूब चैनल्स, वृत्तचित्र और शैक्षणिक चित्र

const CHAPTER_MULTIMEDIA = {
  1: {
    title: "भूमिका, उद्देश्य और जैव विविधता का अर्थ",
    websites: [
      {
        name: "National Biodiversity Authority (NBA India)",
        url: "http://nbaindia.org",
        desc: "भारत सरकार का राष्ट्रीय जैव विविधता प्राधिकरण — जैविक विविधता अधिनियम 2002 एवं राष्ट्रीय नीतियों का आधिकारिक पोर्टल।",
        tag: "आधिकारिक पोर्टल"
      },
      {
        name: "India Biodiversity Portal (IBP)",
        url: "https://indiabiodiversity.org",
        desc: "भारत की 50,000+ प्रजातियों का खुला नागरिक विज्ञान डेटाबेस व मानचित्र।",
        tag: "सिटिजन साइंस"
      },
      {
        name: "IUCN Red List of Threatened Species",
        url: "https://www.iucnredlist.org",
        desc: "वैश्विक स्तर पर जीवों एवं वनस्पतियों के संरक्षण दर्जे की आधिकारिक अंतरराष्ट्रीय सूची।",
        tag: "वैश्विक डेटाबेस"
      }
    ],
    youtube: [
      {
        channel: "NCERT Official",
        title: "Biodiversity & Conservation - Ecology Class 12 Biology (NCERT Swayam Prabha)",
        url: "https://www.youtube.com/@NCERTOFFICIAL",
        desc: "कक्षा 12 जीवविज्ञान — जैव विविधता के प्रकार (आनुवंशिक, प्रजातीय, पारिस्थितिक) पर विस्तृत शैक्षणिक व्याख्यान।"
      },
      {
        channel: "Sansad TV (Rajya Sabha TV)",
        title: "Science Monitor / Earth Matters: Biodiversity of India",
        url: "https://www.youtube.com/@SansadTV",
        desc: "भारत की मेगा-बायोडायवर्सिटी और प्राकृतिक धरोहर पर संसद टीवी का प्रामाणिक वृत्तचित्र।"
      },
      {
        channel: "WWF-India",
        title: "Why Biodiversity Matters for Humanity",
        url: "https://www.youtube.com/@WWFIndia",
        desc: "जैव विविधता हमारे भोजन, जल और जीवन के लिए क्यों अनिवार्य है — वर्ल्ड वाइल्डलाइफ फंड भारत।"
      }
    ],
    images: [
      {
        url: "assets/crops/levels_3_icons.jpg",
        caption: "आरेख 1.1: जैव विविधता के तीन स्तर — आनुवंशिक, प्रजातीय एवं पारिस्थितिकी तंत्र विविधता",
        source: "NCERT / राज्य संदर्भ"
      },
      {
        url: "assets/crops/header_globe.jpg",
        caption: "चित्र 1.2: पृथ्वी पर जीवन का सजीव जाल — पादप, जंतु एवं सूक्ष्मजीव",
        source: "जैव विविधता अभिलेखागार"
      },
      {
        url: "assets/crops/sapling_hands.jpg",
        caption: "चित्र 1.3: संरक्षण की शुरुआत — विद्यालयी पौधरोपण एवं प्रकृति सहभागिता",
        source: "पर्यावरण शिक्षण"
      }
    ]
  },
  2: {
    title: "भारत की भौगोलिक एवं पारिस्थितिक विविधता (10 जैव-भौगोलिक क्षेत्र)",
    websites: [
      {
        name: "Wildlife Institute of India (WII Dehradun)",
        url: "https://wii.gov.in",
        desc: "भारतीय वन्यजीव संस्थान — भारत के 10 जैव-भौगोलिक क्षेत्रों और 27 प्रांतों का आधिकारिक अनुसंधान संस्थान।",
        tag: "अनुसंधान संस्थान"
      },
      {
        name: "Critical Ecosystem Partnership Fund (CEPF) - Hotspots",
        url: "https://www.cepf.net/our-work/biodiversity-hotspots",
        desc: "दुनिया के 36 हॉटस्पॉट्स व भारत के 4 प्रमुख हॉटस्पॉट्स (Himalaya, Western Ghats, Indo-Burma, Sundaland) का विस्तृत विवरण।",
        tag: "हॉटस्पॉट पोर्टल"
      }
    ],
    youtube: [
      {
        channel: "Sansad TV",
        title: "Virasat: India's 10 Biogeographic Zones & Hotspots",
        url: "https://www.youtube.com/@SansadTV",
        desc: "ट्रांस-हिमालय से लेकर सुंदरवन और अंडमान तक भारत के 10 पारिस्थितिक क्षेत्रों की संपूर्ण यात्रा।"
      },
      {
        channel: "National Geographic India",
        title: "Wild India: Extreme Habitats of the Subcontinent",
        url: "https://www.youtube.com/@natgeoindia",
        desc: "भारत के रेगिस्तान, हिमालयी चोटियों, वर्षावनों और समुद्री तटों के अद्भुत वन्यजीव।"
      }
    ],
    images: [
      {
        url: "assets/crops/india_map_full_visual.jpg",
        caption: "मानचित्र 2.1: भारत के 10 जैव-भौगोलिक क्षेत्र (Biogeographic Zones) एवं 4 हॉटस्पॉट",
        source: "WII देहरादून / एनबीए"
      },
      {
        url: "assets/crops/india_map.jpg",
        caption: "मानचित्र 2.2: भारत के प्रमुख राष्ट्रीय उद्यान एवं बायोस्फीयर रिजर्व",
        source: "पर्यावरण मंत्रालय"
      }
    ]
  },
  3: {
    title: "हिमालय पर्वत शृंखला एवं ट्रांस-हिमालय क्षेत्र",
    websites: [
      {
        name: "G.B. Pant National Institute of Himalayan Environment",
        url: "https://gbpihed.gov.in",
        desc: "गोविंद बल्लभ पंत राष्ट्रीय हिमालयी पर्यावरण संस्थान — अल्मोड़ा, उत्तराखंड।",
        tag: "हिमालय शोध"
      },
      {
        name: "Snow Leopard Trust",
        url: "https://snowleopard.org",
        desc: "हिम तेंदुए और उच्च हिमालयी अल्पाइन पारिस्थितिकी तंत्र के संरक्षण का वैश्विक संगठन।",
        tag: "संरक्षण नेटवर्क"
      }
    ],
    youtube: [
      {
        channel: "Doordarshan National",
        title: "The Himalayas: Abode of High Altitude Wildlife",
        url: "https://www.youtube.com/@DoordarshanNational",
        desc: "लद्दाख के हेमिस नेशनल पार्क और ग्रेट हिमालयन नेशनल पार्क पर प्रामाणिक डॉक्यूमेंट्री।"
      },
      {
        channel: "Wildlife Trust of India",
        title: "Conserving the Ghost of the Mountains: Snow Leopard",
        url: "https://www.youtube.com/@wildlifetrustofindia",
        desc: "लद्दाख व हिमाचल में हिम तेंदुए के संरक्षण और ग्रामीणों की सहभागिता पर केस स्टडी।"
      }
    ],
    images: [
      {
        url: "assets/crops/eco_1_himalaya.jpg",
        caption: "चित्र 3.1: हिमालय की उच्च अल्पाइन घासभूमि (बुग्याल) एवं सदाबहार देवदार वन",
        source: "हिमालयन प्रोजेक्ट"
      }
    ]
  },
  4: {
    title: "गंगा और ब्रह्मपुत्र के विशाल मैदानी क्षेत्र एवं आर्द्रभूमियाँ",
    websites: [
      {
        name: "National Mission for Clean Ganga (NMCG)",
        url: "https://nmcg.nic.in",
        desc: "नमामि गंगे — गंगा नदी बेसिन एवं जलीय जैव विविधता संरक्षण का राष्ट्रीय मिशन।",
        tag: "राष्ट्रीय मिशन"
      },
      {
        name: "Ramsar Sites Information Service - India",
        url: "https://rsis.ramsar.org",
        desc: "भारत की 85+ रामसर आर्द्रभूमियों की आधिकारिक अंतरराष्ट्रीय सूची एवं डेटाशीट।",
        tag: "आर्द्रभूमि पोर्टल"
      }
    ],
    youtube: [
      {
        channel: "Sansad TV",
        title: "Living Ganga: Aquatic Life, Dolphins & Wetlands",
        url: "https://www.youtube.com/@SansadTV",
        desc: "गंगा डॉल्फिन, घड़ियाल और कछुओं के संरक्षण पर विशेष रिपोर्ट।"
      },
      {
        channel: "Down To Earth",
        title: "Why India's Wetlands are Vanishing & How to Save Them",
        url: "https://www.youtube.com/@DownToEarthIndia",
        desc: "गोखुर झीलों, तालाबों और रामसर आर्द्रभूमियों की पारिस्थितिक उपयोगिता।"
      }
    ],
    images: [
      {
        url: "assets/crops/eco_2_ganga.jpg",
        caption: "चित्र 4.1: गंगा-यमुना का उपजाऊ कछार एवं स्थानीय पक्षी विहार",
        source: "गंगा बेसिन अध्ययन"
      },
      {
        url: "assets/crops/up_wetland.jpg",
        caption: "चित्र 4.2: उत्तर प्रदेश की रामसर आर्द्रभूमि (बखीरा/समसपुर) में प्रवासी पक्षी",
        source: "यूपी वन विभाग"
      }
    ]
  },
  5: {
    title: "पश्चिमी घाट एवं पूर्वी घाट: पर्वतमालाएँ एवं सदाबहार वर्षावन",
    websites: [
      {
        name: "Western Ghats Biodiversity Portal",
        url: "https://thewesternghats.in",
        desc: "यूनेस्को विश्व धरोहर पश्चिमी घाट की 5,000+ पादप व जंतु प्रजातियों का संकलन।",
        tag: "हॉटस्पॉट रिसर्च"
      },
      {
        name: "UNESCO World Heritage Centre - Western Ghats",
        url: "https://whc.unesco.org/en/list/1342",
        desc: "पश्चिमी घाट के 39 विश्व धरोहर स्थलों का विस्तृत पुरातात्विक व पारिस्थितिक ब्यौरा।",
        tag: "विश्व धरोहर"
      }
    ],
    youtube: [
      {
        channel: "National Geographic India",
        title: "Secrets of the Western Ghats: Rainforest Wildlife",
        url: "https://www.youtube.com/@natgeoindia",
        desc: "शेर-पूंछ मकाक, नीलगिरि तहर और मालाबार पिट वाइपर के जीवन पर अद्भुत वृत्तचित्र।"
      },
      {
        channel: "WWF-India",
        title: "Shola Forests and Grasslands of Nilgiris",
        url: "https://www.youtube.com/@WWFIndia",
        desc: "शोला वनों की जल-संग्रहण क्षमता और दक्षिण भारत की नदियों का उद्गम।"
      }
    ],
    images: [
      {
        url: "assets/crops/eco_3_wghats.jpg",
        caption: "चित्र 5.1: पश्चिमी घाट के घने सदाबहार वर्षावन और जलप्रपात",
        source: "बायोडायवर्सिटी हॉटस्पॉट"
      }
    ]
  },
  6: {
    title: "भारतीय मरुस्थल एवं अर्ध-शुष्क क्षेत्र (थार और कच्छ का रण)",
    websites: [
      {
        name: "Arid Forest Research Institute (AFRI Jodhpur)",
        url: "https://afri.icfre.gov.in",
        desc: "शुष्क वन अनुसंधान संस्थान — शुष्क एवं अर्ध-शुष्क क्षेत्रों के वृक्षारोपण और मरुस्थलीकरण रोकथाम पर शोध।",
        tag: "शोध संस्थान"
      },
      {
        name: "Desert National Park Jaisalmer",
        url: "https://rajasthan.gov.in",
        desc: "ग्रेट इंडियन बस्टर्ड (गोडावण) और थार रेगिस्तान के वन्यजीवों का प्रमुख अभयारण्य।",
        tag: "राष्ट्रीय उद्यान"
      }
    ],
    youtube: [
      {
        channel: "Sanctuary Asia",
        title: "Thar: The Living Desert and Great Indian Bustard",
        url: "https://www.youtube.com/@SanctuaryAsia",
        desc: "रेगिस्तान की जैव विविधता और गोडावण पक्षी को विलुप्त होने से बचाने की जंग।"
      },
      {
        channel: "Sansad TV",
        title: "Rann of Kutch: Where Flamingos & Wild Ass Rule",
        url: "https://www.youtube.com/@SansadTV",
        desc: "कच्छ के सफेद रण में जंगली गधों (खुड़) और राजहंसों (फ्लेमिंगो) का अद्भुत संसार।"
      }
    ],
    images: [
      {
        url: "assets/crops/eco_4_thar.jpg",
        caption: "चित्र 6.1: थार का रेतीला मरुस्थल और खेजड़ी वृक्ष (जीवनरेखा)",
        source: "शुष्क पारिस्थितिकी"
      }
    ]
  },
  7: {
    title: "दक्कन का पठार एवं मध्य भारत के शुष्क व आर्द्र पर्णपाती वन",
    websites: [
      {
        name: "National Tiger Conservation Authority (NTCA)",
        url: "https://ntca.gov.in",
        desc: "प्रोजेक्ट टाइगर और भारत के 55+ टाइगर रिजर्व का आधिकारिक राष्ट्रीय प्राधिकरण।",
        tag: "टाइगर कंजर्वेशन"
      },
      {
        name: "Kanha Tiger Reserve Official",
        url: "https://kanhatigerreserve.com",
        desc: "मध्य भारत के साल वनों और बारहसिंगा (हार्ड ग्राउंड) के पुनरुद्धार की सफलता गाथा।",
        tag: "टाइगर रिजर्व"
      }
    ],
    youtube: [
      {
        channel: "National Geographic India",
        title: "Tigers of Central India: Bandhavgarh & Kanha",
        url: "https://www.youtube.com/@natgeoindia",
        desc: "मध्य भारत के पर्णपाती वनों में बाघ, तेंदुए और चीतल की पारिस्थितिक शृंखला।"
      },
      {
        channel: "Down To Earth",
        title: "Barasingha Comeback: Central India's Conservation Miracle",
        url: "https://www.youtube.com/@DownToEarthIndia",
        desc: "कान्हा में लुप्तप्राय बारहसिंगा की संख्या को बचाने का ऐतिहासिक वैज्ञानिक प्रयास।"
      }
    ],
    images: [
      {
        url: "assets/crops/header_left.jpg",
        caption: "चित्र 7.1: मध्य भारत के सागौन और साल वन — बाघ एवं शाकाहारी जीवों का आश्रय",
        source: "वन्यजीव प्रभाग"
      }
    ]
  },
  8: {
    title: "तटीय पारिस्थितिकी तंत्र, मैंग्रोव वन एवं सुंदरबन",
    websites: [
      {
        name: "Sundarban Biosphere Reserve Portal",
        url: "https://sundarbanbiosphere.org",
        desc: "विश्व के सबसे बड़े मैंग्रोव डेल्टा एवं यूनेस्को बायोस्फीयर रिजर्व का आधिकारिक पोर्टल।",
        tag: "मैंग्रोव रिजर्व"
      },
      {
        name: "National Centre for Sustainable Coastal Management (NCSCM)",
        url: "https://ncscm.res.in",
        desc: "तटीय विनियमन क्षेत्र (CRZ) और तटीय जैव विविधता का वैज्ञानिक प्रबंधन।",
        tag: "तटीय प्रबंधन"
      }
    ],
    youtube: [
      {
        channel: "Sansad TV",
        title: "Sundarbans: The Mangrove Fortress Protecting India",
        url: "https://www.youtube.com/@SansadTV",
        desc: "सुंदरी वृक्ष, न्यूमेटोफोर (श्वसन जड़ें) और बंगाल टाइगर का अनोखा खारा पानी आवास।"
      },
      {
        channel: "WWF-India",
        title: "Mangroves: Guardians of the Coast",
        url: "https://www.youtube.com/@WWFIndia",
        desc: "चक्रवातों और सुनामी से रक्षा करने वाले मैंग्रोव वनों की पारिस्थितिक उपयोगिता।"
      }
    ],
    images: [
      {
        url: "assets/crops/eco_6_sundarban.jpg",
        caption: "चित्र 8.1: सुंदरबन के मैंग्रोव वन और दलदली कछार",
        source: "डेल्टा पारिस्थितिकी"
      }
    ]
  },
  9: {
    title: "द्वीप समूह एवं समुद्री जैव विविधता (अंडमान, निकोबार और लक्षद्वीप)",
    websites: [
      {
        name: "Zoological Survey of India - Marine Biology Centre",
        url: "https://zsi.gov.in",
        desc: "भारतीय समुद्री जीवों, प्रवाल भित्तियों (कोरल रीफ्स) और दुर्लभ अकशेरुकी जीवों का अध्ययन।",
        tag: "समुद्री शोध"
      },
      {
        name: "Gulf of Mannar Biosphere Reserve Trust",
        url: "https://forests.tn.gov.in",
        desc: "मन्नार की खाड़ी में 3,600+ समुद्री प्रजातियों और डुगोंग (समुद्री गाय) का संरक्षण।",
        tag: "बायोस्फीयर ट्रस्ट"
      }
    ],
    youtube: [
      {
        channel: "National Geographic India",
        title: "Coral Reefs of Andaman & Lakshadweep: Underwater Wonders",
        url: "https://www.youtube.com/@natgeoindia",
        desc: "भारत के जीवंत प्रवाल द्वीप, समुद्री कछुए, शार्क और कोरल ब्लीचिंग का संकट।"
      },
      {
        channel: "Sanctuary Asia",
        title: "Saving the Dugong: India's Gentle Marine Herbivore",
        url: "https://www.youtube.com/@SanctuaryAsia",
        desc: "समुद्री घास के मैदानों और डुगोंग के संरक्षण का जमीनी प्रयास।"
      }
    ],
    images: [
      {
        url: "assets/crops/eco_7_marine.jpg",
        caption: "चित्र 9.1: प्रवाल भित्तियाँ (Coral Reefs) — समुद्र के वर्षावन",
        source: "समुद्री जैव विविधता"
      },
      {
        url: "assets/crops/eco_8_islands.jpg",
        caption: "चित्र 9.2: अंडमान-निकोबार के तटीय वन और प्राचीन द्वीप आवास",
        source: "द्वीप प्रभाग"
      }
    ]
  },
  10: {
    title: "भारत का वनस्पति संसार: पादप विविधता, औषधीय पौधे एवं वानिकी",
    websites: [
      {
        name: "Botanical Survey of India (BSI)",
        url: "https://bsi.gov.in",
        desc: "भारतीय वनस्पति सर्वेक्षण — भारत के 47,000+ पादपों का सर्वेक्षण, नामकरण व हर्बेरियम।",
        tag: "राष्ट्रीय सर्वेक्षण"
      },
      {
        name: "National Medicinal Plants Board (NMPB - आयुष मंत्रालय)",
        url: "https://nmpb.nic.in",
        desc: "भारत के 8,000+ औषधीय पौधों की खेती, संरक्षण और मूल्यवर्धन का राष्ट्रीय बोर्ड।",
        tag: "आयुष पोर्टल"
      }
    ],
    youtube: [
      {
        channel: "NCERT Official",
        title: "Plant Diversity & Taxonomy in India - Class 11 Biology",
        url: "https://www.youtube.com/@NCERTOFFICIAL",
        desc: "कक्षा 11 जीवविज्ञान — शैवाल, ब्रायोफाइट्स, टेरिडोफाइट्स, जिम्नोस्पर्म एवं एंजियोस्पर्म।"
      },
      {
        channel: "Sansad TV",
        title: "Sanjeevani: Medicinal Plants of India (Ayurveda Herbs)",
        url: "https://www.youtube.com/@SansadTV",
        desc: "अश्वगंधा, कालमेघ, गिलोय, सर्पगंधा और तुलसी की चिकित्सीय व पारिस्थितिक महत्ता।"
      }
    ],
    images: [
      {
        url: "assets/crops/flora_fauna_6_circles.jpg",
        caption: "चित्र 10.1: भारत के प्रमुख पादप एवं वन्यजीव — समृद्ध जैव विविधता चक्र",
        source: "BSI एवं पर्यावरण प्रभाग"
      }
    ]
  },
  11: {
    title: "भारत का प्राणी संसार: कशेरुकी एवं अकशेरुकी जीव",
    websites: [
      {
        name: "Zoological Survey of India (ZSI Kolkata)",
        url: "https://zsi.gov.in",
        desc: "भारतीय प्राणी विज्ञान सर्वेक्षण — 1,00,000+ जंतु प्रजातियों का संग्रह, शोध व वर्गीकरण।",
        tag: "प्राणी सर्वेक्षण"
      },
      {
        name: "eBird India - Bird Count India",
        url: "https://ebird.org/india",
        desc: "भारत में पाए जाने वाले 1,350+ पक्षियों के वितरण, प्रवासी मार्गों और नागरिक गणना का पोर्टल।",
        tag: "पक्षी गणना"
      }
    ],
    youtube: [
      {
        channel: "NCERT Official",
        title: "Animal Kingdom: Classification & Diversity - Class 11 Biology",
        url: "https://www.youtube.com/@NCERTOFFICIAL",
        desc: "कक्षा 11 — जंतु जगत का वैज्ञानिक वर्गीकरण (स्तनधारी, पक्षी, सरीसृप, उभयचर व मत्स्य)।"
      },
      {
        channel: "WWF-India",
        title: "Birds of India: Migratory Flyways & Resident Beauties",
        url: "https://www.youtube.com/@WWFIndia",
        desc: "साइबेरिया और मध्य एशिया से भारत आने वाले प्रवासी पक्षियों की यात्रा।"
      }
    ],
    images: [
      {
        url: "assets/crops/up_map_wildlife.jpg",
        caption: "चित्र 11.1: भारतीय वन्यजीव — बाघ, हाथी, सारस क्रेन और बारहसिंगा",
        source: "ZSI अभिलेख"
      }
    ]
  },
  12: {
    title: "सूक्ष्मजीव एवं कीट जगत की विविधता तथा परागण तंत्र",
    websites: [
      {
        name: "National Bureau of Agriculturally Important Microorganisms (NBAIM Mau, UP)",
        url: "https://nbaim.icar.gov.in",
        desc: "कृषि उपयोग के सूक्ष्मजीवों का राष्ट्रीय ब्यूरो — मऊ, उत्तर प्रदेश। मिट्टी व फसलों के सूक्ष्मजीव।",
        tag: "ICAR संस्थान"
      },
      {
        name: "National Bureau of Agricultural Insect Resources (ICAR-NBAIR)",
        url: "https://nbair.res.in",
        desc: "परागणकारी कीटों (मधुमक्खी, तितली, भौंरा) और जैविक कीट-नियंत्रकों का राष्ट्रीय केंद्र।",
        tag: "कीट संसाधन"
      }
    ],
    youtube: [
      {
        channel: "Sansad TV",
        title: "Secret Life of Pollinators: Bees, Butterflies & Our Food",
        url: "https://www.youtube.com/@SansadTV",
        desc: "मधुमक्खियाँ और तितलियाँ हमारे 75% खाद्य उत्पादन के लिए कैसे जिम्मेदार हैं।"
      },
      {
        channel: "Down To Earth",
        title: "Insect Apocalypse: Why the Smallest Creatures Matter Most",
        url: "https://www.youtube.com/@DownToEarthIndia",
        desc: "कीटनाशकों के प्रभाव से कीटों की घटती संख्या और कृषि पर आने वाला संकट।"
      }
    ],
    images: [
      {
        url: "assets/crops/sapling_hands.jpg",
        caption: "चित्र 12.1: सूक्ष्मजीवों और केंचुओं से समृद्ध सजीव मृदा (Living Soil)",
        source: "मृदा विज्ञान ब्यूरो"
      }
    ]
  },
  13: {
    title: "कृषि-जैव विविधता, देशी बीज भंडार एवं पशुधन संपदा",
    websites: [
      {
        name: "National Bureau of Plant Genetic Resources (ICAR-NBPGR)",
        url: "http://www.nbpgr.ernet.in",
        desc: "राष्ट्रीय पादप आनुवंशिक संसाधन ब्यूरो — नई दिल्ली। भारत का राष्ट्रीय जीन बैंक (4.5 लाख+ बीज नमूने)।",
        tag: "राष्ट्रीय जीन बैंक"
      },
      {
        name: "National Bureau of Animal Genetic Resources (ICAR-NBAGR)",
        url: "https://nbagr.icar.gov.in",
        desc: "देशी गाय, भैंस, बकरी और मुर्गियों की 200+ पंजीकृत देशी नस्लों का डेटाबेस।",
        tag: "पशुधन ब्यूरो"
      }
    ],
    youtube: [
      {
        channel: "Sansad TV",
        title: "Desi Seeds: Guardians of India's Traditional Agriculture",
        url: "https://www.youtube.com/@SansadTV",
        desc: "भारत के देशी बीज संरक्षकों (बीज माता राहीबाई पोपेरे व किसान वैज्ञानिकों) की कहानी।"
      },
      {
        channel: "Down To Earth",
        title: "Why India's Indigenous Cattle Breeds (Gir, Sahiwal) are Climate Resilient",
        url: "https://www.youtube.com/@DownToEarthIndia",
        desc: "देशी गोवंश की गर्मी-सहनशीलता और A2 दूध की वैज्ञानिक विशेषता।"
      }
    ],
    images: [
      {
        url: "assets/crops/levels_3_icons.jpg",
        caption: "चित्र 13.1: आनुवंशिक विविधता — देशी धान (काला नमक) एवं आम (दशहरी) की किस्में",
        source: "NBPGR दिल्ली"
      }
    ]
  },
  14: {
    title: "पारिस्थितिक संतुलन एवं खाद्य जाल (Food Webs & Trophic Levels)",
    websites: [
      {
        name: "NCERT Environmental Education Portal",
        url: "https://ncert.nic.in",
        desc: "पारिस्थितिकी, खाद्य शृंखला और ऊर्जा पिरामिड के विद्यालयी पाठ्यक्रम व मॉडल।",
        tag: "NCERT पाठ्यचर्या"
      },
      {
        name: "Centre for Ecological Sciences (IISc Bangalore)",
        url: "https://ces.iisc.ac.in",
        desc: "भारतीय विज्ञान संस्थान — पारिस्थितिक तंत्र की गतिशीलता व खाद्य जालों पर उच्च स्तरीय शोध।",
        tag: "IISc शोध"
      }
    ],
    youtube: [
      {
        channel: "NCERT Official",
        title: "Ecosystem: Energy Flow, Food Chains & Trophic Levels - Class 12",
        url: "https://www.youtube.com/@NCERTOFFICIAL",
        desc: "कक्षा 12 — 10% ऊर्जा नियम (Lindeman Rule), प्राथमिक उत्पादक और शीर्ष उपभोक्ता।"
      },
      {
        channel: "WWF-India",
        title: "How Keystone Species Hold Ecosystems Together",
        url: "https://www.youtube.com/@WWFIndia",
        desc: "यदि बाघ, हाथी या गिद्ध हट जाएं तो पूरा खाद्य जाल कैसे ढह जाता है।"
      }
    ],
    images: [
      {
        url: "assets/crops/flora_fauna_6_circles.jpg",
        caption: "आरेख 14.1: खाद्य जाल (Food Web) — उत्पादक, शाकाहारी, मांसाहारी एवं अपघटक",
        source: "NCERT विज्ञान"
      }
    ]
  },
  15: {
    title: "संकटग्रस्त प्रजातियाँ एवं विलुप्ति का संकट (IUCN रेड लिस्ट)",
    websites: [
      {
        name: "IUCN Red List Categories & Criteria",
        url: "https://www.iucnredlist.org",
        desc: "विलुप्त (EX), घोर संकटग्रस्त (CR), संकटग्रस्त (EN) और संवेदनशील (VU) की आधिकारिक परिभाषाएँ।",
        tag: "IUCN मानक"
      },
      {
        name: "EDGE of Existence Programme (ZSL)",
        url: "https://www.edgeofexistence.org",
        desc: "विकासवादी दृष्टि से विशिष्ट और वैश्विक रूप से संकटग्रस्त प्रजातियों का संरक्षण।",
        tag: "वैश्विक संकट"
      }
    ],
    youtube: [
      {
        channel: "Sansad TV",
        title: "Vanishing Wonders: Critically Endangered Wildlife of India",
        url: "https://www.youtube.com/@SansadTV",
        desc: "घड़ियाल, ग्रेट इंडियन बस्टर्ड, कश्मीरी हंगुल और नामदफा उड़न गिलहरी पर विशेष रिपोर्ट।"
      },
      {
        channel: "Wildlife Trust of India",
        title: "Rescuing Vultures: The Fight Against Diclofenac",
        url: "https://www.youtube.com/@wildlifetrustofindia",
        desc: "डाइक्लोफेनाक दवा से गिद्धों की 99% आबादी घटने और गिद्ध प्रजनन केंद्रों की सफलता।"
      }
    ],
    images: [
      {
        url: "assets/crops/up_map_wildlife.jpg",
        caption: "चित्र 15.1: संकटग्रस्त प्रजातियाँ — गिद्ध, घड़ियाल एवं बारहसिंगा",
        source: "IUCN / भारत सरकार"
      }
    ]
  },
  16: {
    title: "जैव विविधता संरक्षण रणनीतियाँ एवं विधिक ढाँचा",
    websites: [
      {
        name: "Ministry of Environment, Forest and Climate Change (MoEFCC)",
        url: "https://moef.gov.in",
        desc: "पर्यावरण, वन और जलवायु परिवर्तन मंत्रालय — वन्यजीव संरक्षण अधिनियम 1972 (संशोधन 2022)।",
        tag: "मंत्रालय पोर्टल"
      },
      {
        name: "Wildlife Crime Control Bureau (WCCB)",
        url: "http://wccb.gov.in",
        desc: "अवैध वन्यजीव शिकार और तस्करी रोकने हेतु भारत सरकार का केंद्रीय प्रवर्तन ब्यूरो।",
        tag: "वन्यजीव कानून"
      }
    ],
    youtube: [
      {
        channel: "Sansad TV",
        title: "Wildlife Protection Act Explained: Key Amendments & Schedules",
        url: "https://www.youtube.com/@SansadTV",
        desc: "वन्यजीव संरक्षण अधिनियम 1972 के संशोधित प्रावधान और CITES समझौते की कानूनी व्यवस्था।"
      },
      {
        channel: "WWF-India",
        title: "In-situ vs Ex-situ Conservation: Sanctuaries, Zoos & Seed Banks",
        url: "https://www.youtube.com/@WWFIndia",
        desc: "स्व-स्थाने (In-situ) और पर-स्थाने (Ex-situ) संरक्षण में अंतर और रणनीतियाँ।"
      }
    ],
    images: [
      {
        url: "assets/crops/india_map.jpg",
        caption: "मानचित्र 16.1: भारत के 106 राष्ट्रीय उद्यान एवं 573 वन्यजीव अभयारण्य (PA Network)",
        source: "MoEFCC / WII"
      }
    ]
  },
  17: {
    title: "उत्तर प्रदेश की जैव विविधता: एक व्यापक प्रादेशिक अध्ययन",
    websites: [
      {
        name: "Uttar Pradesh State Biodiversity Board (UPSBB)",
        url: "http://upsbdb.org",
        desc: "उत्तर प्रदेश राज्य जैव विविधता बोर्ड — लखनऊ। जन जैव विविधता पंजिका (PBR) व राज्य जैव विविधता नीतियाँ।",
        tag: "राज्य बोर्ड"
      },
      {
        name: "Dudhwa Tiger Reserve Official Portal",
        url: "https://dudhwatigerreserve.com",
        desc: "दुधवा नेशनल पार्क, कतर्नियाघाट व किशनपुर वन्यजीव प्रभाग का आधिकारिक पोर्टल।",
        tag: "तराई इकोसिस्टम"
      },
      {
        name: "Pilibhit Tiger Reserve Official",
        url: "https://pilibhittigerreserve.in",
        desc: "TX2 अंतरराष्ट्रीय पुरस्कार विजेता पीलीभीत टाइगर रिजर्व — शारदा नदी कछार।",
        tag: "टाइगर रिजर्व"
      }
    ],
    youtube: [
      {
        channel: "Sansad TV",
        title: "Wild Terai: Inside Dudhwa National Park & Katarniaghat",
        url: "https://www.youtube.com/@SansadTV",
        desc: "उत्तर प्रदेश के तराई वन — एक सींग वाला गैंडा, बाघ, हाथी और गेरुआ नदी के घड़ियाल।"
      },
      {
        channel: "Doordarshan National",
        title: "Sarus Crane: The State Bird of Uttar Pradesh",
        url: "https://www.youtube.com/@DoordarshanNational",
        desc: "विश्व के सबसे बड़े उड़ने वाले पक्षी 'सारस' का किसानों के खेतों में संरक्षण।"
      }
    ],
    images: [
      {
        url: "assets/crops/up_map_left.jpg",
        caption: "मानचित्र 17.1: उत्तर प्रदेश के प्रमुख वन्यजीव प्रभाग — दुधवा, पीलीभीत, कतर्नियाघाट व रानीपुर",
        source: "यूपी राज्य जैव विविधता बोर्ड"
      },
      {
        url: "assets/crops/up_wetland.jpg",
        caption: "चित्र 17.2: उत्तर प्रदेश की 10 रामसर आर्द्रभूमियाँ (सरसई नावर, नवाबगंज, सांडी ताल)",
        source: "UPSBB अभिलेख"
      }
    ]
  },
  18: {
    title: "कक्षा 1 से 12 के लिए विद्यालयी गतिविधियाँ, परियोजनाएँ एवं PBR",
    websites: [
      {
        name: "People's Biodiversity Register (PBR) Guidelines - NBA",
        url: "http://nbaindia.org/content/106/29/1/pbr.html",
        desc: "ग्राम पंचायतों और नगरपालिकाओं में पीपुल्स बायोडायवर्सिटी रजिस्टर तैयार करने की आधिकारिक गाइडलाइन।",
        tag: "PBR गाइड"
      },
      {
        name: "NCERT Laboratory & Activity Manuals",
        url: "https://ncert.nic.in/exemplar-problems.php",
        desc: "कक्षा 6 से 12 के विज्ञान प्रयोग, फील्ड सर्वेक्षण और हर्बेरियम शीट निर्माण विधियाँ।",
        tag: "NCERT मैनुअल"
      }
    ],
    youtube: [
      {
        channel: "NCERT Official",
        title: "How to Prepare a School Herbarium & Plant Album",
        url: "https://www.youtube.com/@NCERTOFFICIAL",
        desc: "विद्यालयी विद्यार्थियों के लिए हर्बेरियम शीट बनाने, सुखाने और लेबल करने की संपूर्ण विधि।"
      },
      {
        channel: "Down To Earth",
        title: "School Students Documenting Village Biodiversity: PBR in Action",
        url: "https://www.youtube.com/@DownToEarthIndia",
        desc: "स्कूली बच्चों द्वारा अपने गाँव के औषधीय पौधों, बीजों और लोक-ज्ञान का दस्तावेजीकरण।"
      }
    ],
    images: [
      {
        url: "assets/crops/sapling_hands.jpg",
        caption: "चित्र 18.1: विद्यार्थियों द्वारा इको-क्लब गतिविधि — पौधारोपण एवं हर्बल गार्डन निर्माण",
        source: "विद्यालयी पर्यावरण शिक्षा"
      }
    ]
  },
  19: {
    title: "पारिभाषिक शब्दावली, संदर्भ ग्रंथ सूची एवं डिजिटल संसाधन कोष",
    websites: [
      {
        name: "Ministry of Environment, Forest and Climate Change (MoEFCC)",
        url: "https://moef.gov.in",
        desc: "पर्यावरण नीतियों, राष्ट्रीय योजनाओं और वार्षिक रिपोर्टों का केंद्रीय पोर्टल।",
        tag: "केंद्रीय मंत्रालय"
      },
      {
        name: "Convention on Biological Diversity (CBD)",
        url: "https://www.cbd.int",
        desc: "संयुक्त राष्ट्र जैव विविधता अभिसमय (UN CBD) — कुनमिंग-मॉन्ट्रियल वैश्विक जैव विविधता ढाँचा।",
        tag: "अंतरराष्ट्रीय संधि"
      },
      {
        name: "Wildlife Institute of India (WII) Digital Repository",
        url: "https://wii.gov.in/repository",
        desc: "भारतीय वन्यजीव शोध पत्रिकाओं, तकनीकी रिपोर्टों और जीआईएस मानचित्रों का डिजिटल रिपॉजिटरी।",
        tag: "डिजिटल लाइब्रेरी"
      }
    ],
    youtube: [
      {
        channel: "Sansad TV",
        title: "Virasat Series: Complete Environmental Heritage of India",
        url: "https://www.youtube.com/@SansadTV",
        desc: "संसद टीवी की 'विरासत' शृंखला — भारत के समस्त राष्ट्रीय उद्यानों, वनों और नदियों का प्रामाणिक संग्रह।"
      },
      {
        channel: "NCERT Official",
        title: "NCERT Swayam Prabha Channel 31: Biology & Life Sciences",
        url: "https://www.youtube.com/@NCERTOFFICIAL",
        desc: "पर्यावरण अध्ययन, पारिस्थितिकी और जैव संरक्षण के 24x7 निःशुल्क वीडियो व्याख्यान।"
      }
    ],
    images: [
      {
        url: "assets/crops/header_globe.jpg",
        caption: "चित्र 19.1: डिजिटल ज्ञान कोष — 'वसुधैव कुटुम्बकम्' और समग्र पृथ्वी संरक्षण",
        source: "डिजिटल ज्ञान मिशन"
      }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CHAPTER_MULTIMEDIA };
}
