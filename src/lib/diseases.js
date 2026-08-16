export const DISEASES = {
  healthy: {
    id: "healthy",
    latin: "Mangifera indica",
    icon: "leaf",
    color: "#22c55e",
    severity: "none",
    en: {
      name: "Healthy Leaf",
      cause: "No pathogen detected. Leaf shows strong chlorophyll levels and balanced spectral reflectance.",
      symptoms: [
        "Uniform green color with high green-band reflectance",
        "Smooth surface with no lesions or powdery coating",
        "Normal vein structure and consistent texture",
      ],
      treatment: [
        "Maintain a preventive copper-based fungicide spray schedule",
        "Continue balanced fertilization — nitrogen for foliage, potassium for fruit",
        "Keep watering at the base — avoid overhead irrigation",
      ],
      prevention: [
        "Inspect trees weekly during humid, rainy seasons",
        "Prune crowded branches for airflow and sunlight",
        "Remove fallen leaves and debris from the orchard floor",
      ],
    },
    hi: {
      name: "स्वस्थ पत्ती",
      cause: "कोई रोगज़नक नहीं मिला। पत्ती में मजबूत क्लोरोफिल स्तर और संतुलित स्पेक्ट्रल रिफ्लेक्टेंस है।",
      symptoms: [
        "उच्च हरे बैंड रिफ्लेक्टेंस के साथ एकसमान हरा रंग",
        "बिना घाव या सफेद परत के चिकनी सतह",
        "सामान्य शिरा संरचना और एकसमान बनावट",
      ],
      treatment: [
        "निवारक कॉपर-आधारित फफूंदनाशक स्प्रे जारी रखें",
        "संतुलित खाद दें — पत्तियों के लिए नाइट्रोजन, फल के लिए पोटाश",
        "पानी जड़ में दें — ऊपर से सिंचाई से बचें",
      ],
      prevention: [
        "आर्द्र, बरसाती मौसम में साप्ताहिक निरीक्षण करें",
        "हवा व धूप के लिए घनी शाखाएँ काटें",
        "बगीचे से गिरी पत्तियाँ व मलबा हटाएँ",
      ],
    },
    te: {
      name: "ఆరోగ్యకరమైన ఆకు",
      cause: "ఏ వ్యాధికారకం కనుగొనబడలేదు. ఆకులో బలమైన క్లోరోఫిల్ స్థాయి, సమతుల్య స్పెక్ట్రల్ రిఫ్లెక్టెన్స్ ఉన్నాయి.",
      symptoms: [
        "అధిక ఆకుపచ్చ బ్యాండ్ రిఫ్లెక్టెన్స్తో ఏకరీతి ఆకుపచ్చ రంగు",
        "గాయాలు, తెల్ల పూత లేకుండా మృదువైన ఉపరితలం",
        "సాధారణ నాళ నిర్మాణం, స్థిరమైన ఆకృతి",
      ],
      treatment: [
        "నివారణ రాగి ఆధారిత ఫంగిసైడ్ స్ప్రే కొనసాగించండి",
        "సమతుల్య ఎరువులు — ఆకులకు నైట్రోజన్, పండ్లకు పొటాష్",
        "నీరు వేరు వద్దనే ఇవ్వండి — పై నుంచి తడపకండి",
      ],
      prevention: [
        "తేమ, వర్షాకాలంలో వారానికోసారి తనిఖీ చేయండి",
        "గాలి, ఎండ కోసం దట్టమైన కొమ్మలు కత్తిరించండి",
        "తోటలో రాలిన ఆకులు, చెత్త తొలగించండి",
      ],
    },
    bn: {
      name: "সুস্থ পাতা",
      cause: "কোনো রোগজীবাণু পাওয়া যায়নি। পাতায় শক্তিশালী ক্লোরোফিল স্তর ও ভারসাম্যপূর্ণ স্পেকট্রাল রিফ্লেক্টেন্স আছে।",
      symptoms: [
        "উচ্চ সবুজ ব্যান্ড রিফ্লেক্টেন্সসহ সমান সবুজ রং",
        "ক্ষত বা সাদা আস্তরণ ছাড়া মসৃণ পৃষ্ঠ",
        "স্বাভাবিক শিরা গঠন ও সমান টেক্সচার",
      ],
      treatment: [
        "প্রতিরোধমূলক কপার-ভিত্তিক ফাঙ্গিসাইড স্প্রে চালিয়ে যান",
        "সুষম সার দিন — পাতার জন্য নাইট্রোজেন, ফলের জন্য পটাশ",
        "গোড়ায় পানি দিন — উপর থেকে সেচ এড়িয়ে চলুন",
      ],
      prevention: [
        "আর্দ্র, বর্ষাকালে সাপ্তাহিক পরিদর্শন করুন",
        "বাতাস ও রোদের জন্য ঘন ডাল ছাঁটাই করুন",
        "বাগান থেকে ঝরে পড়া পাতা ও আবর্জনা সরান",
      ],
    },
  },
  anthracnose: {
    id: "anthracnose",
    latin: "Colletotrichum gloeosporioides",
    icon: "dot",
    color: "#8b5e3c",
    severity: "high",
    en: {
      name: "Anthracnose",
      cause: "Fungal pathogen Colletotrichum gloeosporioides. Spreads through rain splash and wind-borne spores, thriving in humid weather.",
      symptoms: [
        "Dark brown to black sunken, irregular lesions on leaves",
        "Small necrotic spots that merge into larger blotches",
        "Young leaves curl, wither and drop prematurely",
      ],
      treatment: [
        "Spray Copper Oxychloride 0.3% or Carbendazim 0.1% at 10–14 day intervals",
        "Prune and destroy infected twigs and fallen leaves",
        "Apply before rains — protect new flush and panicles",
      ],
      prevention: [
        "Avoid overhead irrigation; use drip lines at the base",
        "Prune for canopy airflow and remove infected debris",
        "Space trees well to reduce humidity pockets",
      ],
    },
    hi: {
      name: "एन्थ्रैक्नोज़",
      cause: "कवक रोगज़नक कोलेटोट्राइकम ग्लोओस्पोरियोइड्स। बारिश के छींटे व हवा से फैलता है, आर्द्र मौसम में पनपता है।",
      symptoms: [
        "पत्तियों पर गहरे भूरे से काले, धँसे हुए अनियमित घाव",
        "छोटे नेक्रोटिक धब्बे जो बड़े धब्बों में मिल जाते हैं",
        "नई पत्तियाँ मुड़कर सूख जाती हैं और समय से पहले गिर जाती हैं",
      ],
      treatment: [
        "10–14 दिन के अंतराल पर कॉपर ऑक्सीक्लोराइड 0.3% या कार्बेन्डाजिम 0.1% का छिड़काव करें",
        "संक्रमित टहनियाँ व गिरी पत्तियाँ काटकर नष्ट करें",
        "बारिश से पहले स्प्रे करें — नई कोपलों व मंजर की रक्षा करें",
      ],
      prevention: [
        "ऊपर से सिंचाई से बचें; जड़ में ड्रिप लाइन का उपयोग करें",
        "छाँटाई कर हवा का प्रवाह बढ़ाएँ और संक्रमित मलबा हटाएँ",
        "पेड़ों की दूरी रखें ताकि नमी के क्षेत्र न बनें",
      ],
    },
    te: {
      name: "ఆంత్రాక్నోజ్",
      cause: "శిలీంధ్ర వ్యాధికారకం కొల్లెటోట్రికమ్ గ్లోయోస్పోరియోయిడ్స్. వర్షపు తుంపరలు, గాలి ద్వారా వ్యాపిస్తుంది; తేమ వాతావరణంలో వృద్ధి చెందుతుంది.",
      symptoms: [
        "ఆకులపై ముదురు గోధుమ-నలుపు, లోతైన అసమాన గాయాలు",
        "చిన్న నెక్రోటిక్ మచ్చలు కలిసి పెద్ద మచ్చలవుతాయి",
        "లేత ఆకులు వంగి, ఎండి, ముందుగానే రాలిపోతాయి",
      ],
      treatment: [
        "10–14 రోజుల వ్యవధిలో కాపర్ ఆక్సిక్లోరైడ్ 0.3% లేదా కార్బెండాజిమ్ 0.1% పిచికారీ చేయండి",
        "సోకిన కొమ్మలు, రాలిన ఆకులు కత్తిరించి నాశనం చేయండి",
        "వర్షాల ముందు స్ప్రే చేయండి — కొత్త చిగుళ్లు, పూతను రక్షించండి",
      ],
      prevention: [
        "పై నుంచి నీటి సించనం మానుకోండి; వేరు వద్ద డ్రిప్ వాడండి",
        "కొమ్మలు కత్తిరించి గాలి ప్రసరణ పెంచండి, చెత్త తొలగించండి",
        "తేమ చేరకుండా చెట్ల మధ్య దూరం ఉంచండి",
      ],
    },
    bn: {
      name: "অ্যানথ্রাকনোজ",
      cause: "ছত্রাকজনিত রোগজীবাণু কলেটোট্রিকাম গ্লোয়োস্পোরিওয়েডস। বৃষ্টির ছাঁট ও বাতাসে ছড়ায়; আর্দ্র আবহাওয়ায় বেড়ে ওঠে।",
      symptoms: [
        "পাতায় গাঢ় বাদামি-কালো, বসানো অনিয়মিত ক্ষত",
        "ছোট নেক্রোটিক দাগ মিলে বড় দাগে পরিণত হয়",
        "কচি পাতা কুঁচকে শুকিয়ে অকালে ঝরে যায়",
      ],
      treatment: [
        "১০–১৪ দিন অন্তর কপার অক্সিক্লোরাইড ০.৩% বা কার্বেন্ডাজিম ০.১% স্প্রে করুন",
        "আক্রান্ত ডাল ও ঝরা পাতা কেটে ধ্বংস করুন",
        "বৃষ্টির আগে স্প্রে করুন — নতুন কুশি ও মুকুল রক্ষা করুন",
      ],
      prevention: [
        "উপর থেকে সেচ এড়ান; গোড়ায় ড্রিপ লাইন ব্যবহার করুন",
        "ছাঁটাই করে বাতাস চলাচল বাড়ান ও আক্রান্ত আবর্জনা সরান",
        "আর্দ্রতা জমা ঠেকাতে গাছের দূরত্ব রাখুন",
      ],
    },
  },
  powderyMildew: {
    id: "powderyMildew",
    latin: "Oidium mangiferae",
    icon: "cloud",
    color: "#cbd5e1",
    severity: "medium",
    en: {
      name: "Powdery Mildew",
      cause: "Fungal pathogen Oidium mangiferae. Favoured by cool, dry nights with high humidity; spores spread easily by wind.",
      symptoms: [
        "White to grayish powdery coating on young leaves and shoots",
        "Leaves curl, deform and show chlorotic yellowing",
        "Severe infection causes defoliation and flower/fruit drop",
      ],
      treatment: [
        "Spray Wettable Sulfur 2 g/L or Hexaconazole 0.05% at 10 day intervals",
        "Repeat after rains — wash-off reduces effectiveness",
        "Apply sulfur-based sprays preventively at panicle emergence",
      ],
      prevention: [
        "Plant in sunny spots — shade increases disease pressure",
        "Prune for airflow; avoid dense canopies",
        "Monitor young flushes closely during spring",
      ],
    },
    hi: {
      name: "पाउडरी मिल्ड्यू",
      cause: "कवक रोगज़नक ओडियम मैंगिफेराई। ठंडी, शुष्क रातें व उच्च आर्द्रता पसंद करता है; बीजाणु हवा से फैलते हैं।",
      symptoms: [
        "नई पत्तियों व टहनियों पर सफेद से भूरी पाउडर जैसी परत",
        "पत्तियाँ मुड़ती, विकृत होती और पीली पड़ती हैं",
        "गंभीर संक्रमण से पत्ती झड़ना व फूल/फल गिरना",
      ],
      treatment: [
        "10 दिन के अंतराल पर वेटेबल सल्फर 2 ग्राम/लीटर या हेक्साकोनाज़ोल 0.05% छिड़कें",
        "बारिश के बाद दोहराएँ — धुलने से असर घट जाता है",
        "मंजर निकलते समय सल्फर स्प्रे निवारक रूप से करें",
      ],
      prevention: [
        "धूप वाले स्थानों पर लगाएँ — छाया से रोग बढ़ता है",
        "हवा के लिए छँटाई करें; घनी छतरी से बचें",
        "वसंत में नई कोपलों पर नज़र रखें",
      ],
    },
    te: {
      name: "పౌడరీ మిల్డ్యూ",
      cause: "శిలీంధ్ర వ్యాధికారకం ఓడియం మాంగిఫెరే. చల్లని, పొడి రాత్రులు, అధిక తేమ ఇష్టం; బీజాలు గాలితో వ్యాపిస్తాయి.",
      symptoms: [
        "లేత ఆకులు, రెమ్మలపై తెలుపు-బూడిద పొడి పూత",
        "ఆకులు వంగి, వికృతమై, పసుపు రంగులోకి మారతాయి",
        "తీవ్రమైనప్పుడు ఆకు రాలడం, పూలు/పండ్లు రాలడం",
      ],
      treatment: [
        "10 రోజుల వ్యవధిలో వెట్టబుల్ సల్ఫర్ 2 గ్రా/లీ లేదా హెక్సాకోనజోల్ 0.05% పిచికారీ చేయండి",
        "వర్షం తర్వాత మళ్లీ చేయండి — కొట్టుకుపోతే ప్రభావం తగ్గుతుంది",
        "పూత వచ్చే సమయంలో నివారణగా సల్ఫర్ స్ప్రే చేయండి",
      ],
      prevention: [
        "ఎండ ప్రదేశాల్లో నాటండి — నీడ వ్యాధిని పెంచుతుంది",
        "గాలి కోసం కత్తిరించండి; దట్టమైన పందిరి వద్దు",
        "వసంతంలో కొత్త చిగుళ్లను గమనిస్తూ ఉండండి",
      ],
    },
    bn: {
      name: "পাউডারি মিলডিউ",
      cause: "ছত্রাকজনিত রোগজীবাণু ওডিয়াম ম্যাঙ্গিফেরাই। ঠান্ডা, শুষ্ক রাত ও আর্দ্রতা পছন্দ করে; বীজ বাতাসে ছড়ায়।",
      symptoms: [
        "কচি পাতা ও ডালে সাদা-ধূসর গুঁড়ো আস্তরণ",
        "পাতা কুঁচকে, বিকৃত হয়ে হলদে হয়ে যায়",
        "তীব্র সংক্রমণে পাতা ঝরা ও ফুল/ফল ঝরে যাওয়া",
      ],
      treatment: [
        "১০ দিন অন্তর ওয়েটেবল সালফার ২ গ্রাম/লিটার বা হেক্সাকোনাজল ০.০৫% স্প্রে করুন",
        "বৃষ্টির পর আবার করুন — ধুয়ে গেলে কার্যকারিতা কমে",
        "মুকুল বের হওয়ার সময় প্রতিরোধমূলক সালফার স্প্রে করুন",
      ],
      prevention: [
        "রোদেলা জায়গায় লাগান — ছায়ায় রোগ বাড়ে",
        "বাতাসের জন্য ছাঁটাই করুন; ঘন ডালপালা এড়ান",
        "বসন্তে নতুন কুশি পর্যবেক্ষণ করুন",
      ],
    },
  },
  bacterialCanker: {
    id: "bacterialCanker",
    latin: "Xanthomonas campestris pv. mangiferaeindicae",
    icon: "dot",
    color: "#78350f",
    severity: "medium",
    en: {
      name: "Bacterial Canker",
      cause: "Bacterium Xanthomonas campestris pv. mangiferaeindicae. Enters through wounds and stomata; spreads rapidly in wet, windy weather.",
      symptoms: [
        "Small water-soaked spots that turn dark, raised cankers",
        "Pale yellow halo around necrotic lesions",
        "Lesions may crack open and ooze bacterial slime",
      ],
      treatment: [
        "Spray Copper Oxychloride 0.3% + Streptocycline 0.01% at 10 day intervals",
        "Prune infected branches 15 cm below visible cankers; disinfect tools",
        "Apply Bordeaux mixture 1% during heavy infection",
      ],
      prevention: [
        "Use disease-free nursery plants for new orchards",
        "Avoid wounding trees during windy, wet periods",
        "Control insect pests that create entry wounds",
      ],
    },
    hi: {
      name: "बैक्टीरियल कैंकर",
      cause: "जीवाणु जैंथोमोनास कैम्पेस्ट्रिस। घावों व रंध्रों से प्रवेश करता है; गीले, हवादार मौसम में तेज़ी से फैलता है।",
      symptoms: [
        "छोटे जल-युक्त धब्बे जो गहरे, उभरे कैंकर बन जाते हैं",
        "नेक्रोटिक घावों के चारों ओर हल्का पीला घेरा",
        "घाव फटकर बैक्टीरियल चिपचिपा स्राव छोड़ते हैं",
      ],
      treatment: [
        "10 दिन के अंतराल पर कॉपर ऑक्सीक्लोराइड 0.3% + स्ट्रेप्टोसाइक्लिन 0.01% छिड़कें",
        "संक्रमित शाखाएँ दिखे कैंकर से 15 सेमी नीचे काटें; औज़ार कीटाणुरहित करें",
        "गंभीर संक्रमण में बोर्डो मिश्रण 1% लगाएँ",
      ],
      prevention: [
        "नए बगीचे के लिए रोग-मुक्त नर्सरी पौधे उपयोग करें",
        "हवादार, गीले समय में पेड़ को चोट पहुँचाने से बचें",
        "घाव बनाने वाले कीटों को नियंत्रित करें",
      ],
    },
    te: {
      name: "బాక్టీరియల్ క్యాన్సర్",
      cause: "బ్యాక్టీరియా జాంతోమోనాస్ కాంపెస్ట్రిస్. గాయాలు, రంధ్రాల ద్వారా ప్రవేశిస్తుంది; తడి, గాలి వాతావరణంలో వేగంగా వ్యాపిస్తుంది.",
      symptoms: [
        "చిన్న నీటి-తడి మచ్చలు ముదురు, ఉబ్బిన క్యాన్సర్లుగా మారతాయి",
        "నెక్రోటిక్ గాయాల చుట్టూ లేత పసుపు వలయం",
        "గాయాలు పగిలి బ్యాక్టీరియా జిగట ద్రవం కారుతుంది",
      ],
      treatment: [
        "10 రోజుల వ్యవధిలో కాపర్ ఆక్సిక్లోరైడ్ 0.3% + స్ట్రెప్టోసైక్లిన్ 0.01% పిచికారీ చేయండి",
        "సోకిన కొమ్మలను కనిపించే క్యాన్సర్ కంటే 15 సెం.మీ దిగువన కత్తిరించండి; పనిముట్లు క్రిమిరహితం చేయండి",
        "తీవ్ర సమయంలో బోర్డో మిశ్రమం 1% వాడండి",
      ],
      prevention: [
        "కొత్త తోటకు వ్యాధి-రహిత నర్సరీ మొక్కలు వాడండి",
        "గాలి, తడి కాలంలో చెట్టుకు గాయాలు కలిగించకండి",
        "గాయాలు చేసే పురుగులను నియంత్రించండి",
      ],
    },
    bn: {
      name: "ব্যাকটেরিয়াল ক্যানকার",
      cause: "ব্যাকটেরিয়া জ্যান্থোমোনাস ক্যাম্পেস্ট্রিস। ক্ষত ও পত্ররন্ধ্র দিয়ে প্রবেশ করে; ভেজা, বাতাসযুক্ত আবহাওয়ায় দ্রুত ছড়ায়।",
      symptoms: [
        "ছোট জল-ভেজা দাগ যা গাঢ়, উঁচু ক্যানকারে পরিণত হয়",
        "নেক্রোটিক ক্ষতের চারপাশে ফ্যাকাশে হলুদ বলয়",
        "ক্ষত ফেটে ব্যাকটেরিয়ার চিকন রস বের হয়",
      ],
      treatment: [
        "১০ দিন অন্তর কপার অক্সিক্লোরাইড ০.৩% + স্ট্রেপ্টোসাইক্লিন ০.০১% স্প্রে করুন",
        "আক্রান্ত ডাল দৃশ্যমান ক্যানকারের ১৫ সেমি নিচে কেটে দিন; যন্ত্র জীবাণুমুক্ত করুন",
        "তীব্র সংক্রমণে বোর্দো মিশ্রণ ১% ব্যবহার করুন",
      ],
      prevention: [
        "নতুন বাগানে রোগমুক্ত নার্সারি চারা ব্যবহার করুন",
        "বাতাস, ভেজা সময়ে গাছে আঘাত এড়ান",
        "ক্ষত তৈরি করে এমন পোকা নিয়ন্ত্রণ করুন",
      ],
    },
  },
  sootyMold: {
    id: "sootyMold",
    latin: "Capnodium spp.",
    icon: "smoke",
    color: "#1c1917",
    severity: "medium",
    en: {
      name: "Sooty Mold",
      cause: "Black fungus Capnodium spp. growing on honeydew secreted by scale insects, mealybugs and aphids on leaves.",
      symptoms: [
        "Black, sooty, powdery coating on upper leaf surfaces",
        "Coating wipes off but blocks photosynthesis severely",
        "Heavy growth on shoots and fruits reduces fruit quality",
      ],
      treatment: [
        "Control honeydew-producing insects — spray Imidacloprid 0.03% or neem oil 2%",
        "Wash foliage with mild soap solution (5 g/L) to remove mold",
        "Apply horticultural oil sprays to smother remaining mold",
      ],
      prevention: [
        "Monitor for scale, mealybug and aphid colonies regularly",
        "Encourage natural predators — ladybugs, lacewings",
        "Avoid nitrogen over-fertilization that attracts sucking pests",
      ],
    },
    hi: {
      name: "सूटी मोल्ड",
      cause: "काला कवक कैप्नोडियम जो स्केल कीट, मीलीबग व एफिड्स द्वारा छोड़े गए मीठे स्राव (हनीड्यू) पर उगता है।",
      symptoms: [
        "पत्तियों की ऊपरी सतह पर काली, कालिख जैसी परत",
        "परत पोंछने से हटती है पर प्रकाश संश्लेषण गंभीर रूप से रुकता है",
        "टहनियों व फलों पर भारी वृद्धि से फल की गुणवत्ता घटती है",
      ],
      treatment: [
        "हनीड्यू बनाने वाले कीट नियंत्रित करें — इमिडाक्लोप्रिड 0.03% या नीम तेल 2% छिड़कें",
        "पत्तियों को हल्के साबुन घोल (5 ग्राम/लीटर) से धोएँ",
        "बची मोल्ड को खत्म करने के लिए हॉर्टिकल्चरल ऑयल छिड़कें",
      ],
      prevention: [
        "स्केल, मीलीबग व एफिड कॉलोनी की नियमित निगरानी करें",
        "प्राकृतिक शत्रु — गुबरैला, लेसविंग को प्रोत्साहित करें",
        "अत्यधिक नाइट्रोजन खाद से बचें जो चूसने वाले कीटों को आकर्षित करती है",
      ],
    },
    te: {
      name: "సూటీ మోల్డ్",
      cause: "నల్ల శిలీంధ్రం కాప్నోడియం — స్కేల్, మీలీబగ్, అఫిడ్లు వదిలే తీపి స్రావం (హనీడ్యూ) పై పెరుగుతుంది.",
      symptoms: [
        "ఆకు పై ఉపరితలంపై నల్లని, నల్లమసి పొడి పూత",
        "పూత తుడిచినా తొలగుతుంది కానీ కిరణజన్య సంయోగక్రియను తీవ్రంగా అడ్డుకుంటుంది",
        "కొమ్మలు, పండ్లపై బాగా పెరిగితే పండ్ల నాణ్యత తగ్గుతుంది",
      ],
      treatment: [
        "హనీడ్యూ ఉత్పత్తి చేసే పురుగులను అదుపు చేయండి — ఇమిడాక్లోప్రిడ్ 0.03% లేదా వేప నూనె 2%",
        "ఆకులను తేలికపాటి సబ్బు ద్రావణం (5 గ్రా/లీ)తో కడగండి",
        "మిగిలిన మోల్డ్కు హార్టికల్చరల్ ఆయిల్ పిచికారీ చేయండి",
      ],
      prevention: [
        "స్కేల్, మీలీబగ్, అఫిడ్ సమూహాలను క్రమం తప్పకుండా గమనించండి",
        "సహజ శత్రువులను ప్రోత్సహించండి — లేడీబగ్, లేస్వింగ్",
        "పీల్చే పురుగులను ఆకర్షించే అధిక నైట్రోజన్ ఎరువులు మానండి",
      ],
    },
    bn: {
      name: "সুটি মোল্ড",
      cause: "কালো ছত্রাক ক্যাপনোডিয়াম — স্কেল, মিলিবাগ ও এফিডের নিঃসৃত মিষ্টি রসে (হানিডিউ) জন্মে।",
      symptoms: [
        "পাতার উপরের পৃষ্ঠে কালো, কাঁচ-মতো গুঁড়ো আস্তরণ",
        "আস্তরণ মুছলে যায় কিন্তু সালোকসংশ্লেষণ মারাত্মকভাবে বন্ধ হয়",
        "ডাল ও ফলে বেশি বাড়লে ফলের মান কমে যায়",
      ],
      treatment: [
        "হানিডিউ সৃষ্টিকারী পোকা নিয়ন্ত্রণ করুন — ইমিডাক্লোপ্রিড ০.০৩% বা নিম তেল ২% স্প্রে",
        "হালকা সাবান দ্রবণ (৫ গ্রাম/লিটার) দিয়ে পাতা ধুয়ে ফেলুন",
        "অবশিষ্ট মোল্ড মেরে ফেলতে হর্টিকালচারাল অয়েল স্প্রে করুন",
      ],
      prevention: [
        "স্কেল, মিলিবাগ ও এফিডের উপস্থিতি নিয়মিত দেখুন",
        "প্রাকৃতিক শত্রু — লেডিবাগ, লেসউইং বাড়ান",
        "চোষা পোকা আকর্ষণ করে এমন অতিরিক্ত নাইট্রোজেন সার এড়ান",
      ],
    },
  },
  redRust: {
    id: "redRust",
    latin: "Cephaleuros virescens",
    icon: "leaf",
    color: "#b45309",
    severity: "low",
    en: {
      name: "Red Rust / Algal Leaf Spot",
      cause: "Algal pathogen Cephaleuros virescens. Common in humid, wet orchards; spores spread by rain splash.",
      symptoms: [
        "Circular greenish-gray spots that turn rust-red with age",
        "Velvety tufts on leaf undersides",
        "Heavy infection may cause leaf drop and twig dieback",
      ],
      treatment: [
        "Spray Copper Oxychloride 0.3% or Bordeaux mixture 1% at 15 day intervals",
        "Apply during rainy season before algal growth spreads",
        "Improve drainage and open the canopy for faster drying",
      ],
      prevention: [
        "Keep orchard floor clean and well-drained",
        "Prune dense canopies to reduce humidity",
        "Thin out overlapping branches for light penetration",
      ],
    },
    hi: {
      name: "रेड रस्ट / एल्गल लीफ स्पॉट",
      cause: "शैवाल रोगज़नक सेफेल्यूरोस वायरेसेंस। आर्द्र, गीले बगीचों में आम; बीजाणु बारिश के छींटों से फैलते हैं।",
      symptoms: [
        "गोल हरे-भूरे धब्बे जो उम्र के साथ जंग-लाल हो जाते हैं",
        "पत्तियों की निचली सतह पर मखमली गुच्छे",
        "गंभीर संक्रमण से पत्ती गिरना और टहनी सूखना",
      ],
      treatment: [
        "15 दिन के अंतराल पर कॉपर ऑक्सीक्लोराइड 0.3% या बोर्डो मिश्रण 1% छिड़कें",
        "बरसात के मौसम में शैवाल फैलने से पहले लगाएँ",
        "जल निकासी सुधारें और छतरी खोलें ताकि जल्दी सूखे",
      ],
      prevention: [
        "बगीचे की सतह साफ और जल-निकासी वाली रखें",
        "घनी छतरी काटें ताकि नमी कम रहे",
        "रोशनी के लिए ओवरलैपिंग शाखाएँ पतली करें",
      ],
    },
    te: {
      name: "రెడ్ రస్ట్ / ఆల్గల్ లీఫ్ స్పాట్",
      cause: "ఆల్గల్ వ్యాధికారకం సెఫాల్యూరోస్ విరేసెన్స్. తేమ, తడి తోటల్లో సాధారణం; బీజాలు వర్షపు తుంపరలతో వ్యాపిస్తాయి.",
      symptoms: [
        "గుండ్రని ఆకుపచ్చ-బూడిద మచ్చలు పెరిగేకొద్దీ తుప్పు-ఎరుపుగా మారతాయి",
        "ఆకు దిగువ భాగంలో వెల్వెట్ మెత్తని గుత్తులు",
        "తీవ్ర సోకితే ఆకు రాలడం, కొమ్మ ఎండిపోవడం",
      ],
      treatment: [
        "15 రోజుల వ్యవధిలో కాపర్ ఆక్సిక్లోరైడ్ 0.3% లేదా బోర్డో మిశ్రమం 1% పిచికారీ చేయండి",
        "వర్షాకాలంలో పాచి వ్యాపించక ముందే వేయండి",
        "నీటి పారుదల మెరుగుపరచండి, పందిరి తెరిచి త్వరగా ఆరేలా చేయండి",
      ],
      prevention: [
        "తోట నేల శుభ్రంగా, బాగా పారేలా ఉంచండి",
        "తేమ తగ్గించడానికి దట్టమైన పందిరి కత్తిరించండి",
        "వెలుతురు కోసం అతివ్యాప్తి చెందే కొమ్మలు సన్నగా చేయండి",
      ],
    },
    bn: {
      name: "রেড রাস্ট / অ্যালগাল লিফ স্পট",
      cause: "শৈবাল রোগজীবাণু সেফালিউরোস ভাইরেসেন্স। আর্দ্র, ভেজা বাগানে সাধারণ; বীজ বৃষ্টির ছাঁটে ছড়ায়।",
      symptoms: [
        "গোলাকার সবুজ-ধূসর দাগ যা বয়সের সাথে মরিচা-লাল হয়",
        "পাতার নিচের পৃষ্ঠে মখমলের মতো গুচ্ছ",
        "তীব্র সংক্রমণে পাতা ঝরা ও ডাল শুকিয়ে যাওয়া",
      ],
      treatment: [
        "১৫ দিন অন্তর কপার অক্সিক্লোরাইড ০.৩% বা বোর্দো মিশ্রণ ১% স্প্রে করুন",
        "বর্ষায় শৈবাল ছড়ানোর আগে প্রয়োগ করুন",
        "জল নিষ্কাশন বাড়ান এবং দ্রুত শুকানোর জন্য ডালপালা খুলুন",
      ],
      prevention: [
        "বাগানের মাটি পরিষ্কার ও নিষ্কাশনসম্পন্ন রাখুন",
        "আর্দ্রতা কমাতে ঘন ডালপালা ছাঁটাই করুন",
        "আলো প্রবেশের জন্য ওভারল্যাপিং ডাল পাতলা করুন",
      ],
    },
  },
  mangoScab: {
    id: "mangoScab",
    latin: "Elsinoë mangiferae",
    icon: "dot",
    color: "#a16207",
    severity: "low",
    en: {
      name: "Mango Scab",
      cause: "Fungal pathogen Elsinoë mangiferae. Prefers wet conditions; young leaves and fruit most susceptible.",
      symptoms: [
        "Brown corky scab lesions on leaves, veins and young fruit",
        "Leaves become distorted and crinkled",
        "Fruit develops corky patches reducing market quality",
      ],
      treatment: [
        "Usually controlled by the anthracnose spray program",
        "Spray Copper Oxychloride 0.3% on young flush and fruit set",
        "Remove heavily infected leaves and twigs",
      ],
      prevention: [
        "Start protective sprays before rainy season begins",
        "Maintain open canopy for rapid leaf drying",
        "Use resistant cultivars where available",
      ],
    },
    hi: {
      name: "मैंगो स्कैब",
      cause: "कवक रोगज़नक एल्सिनो मैंगिफेरे। गीली स्थितियाँ पसंद करता है; नई पत्तियाँ व फल सबसे संवेदनशील।",
      symptoms: [
        "पत्तियों, शिराओं व नए फलों पर भूरे कॉर्क जैसे घाव",
        "पत्तियाँ विकृत और सिकुड़ी हुई हो जाती हैं",
        "फल पर कॉर्की धब्बे बनते हैं जिससे बाज़ार गुणवत्ता घटती है",
      ],
      treatment: [
        "आमतौर पर एन्थ्रैक्नोज़ स्प्रे कार्यक्रम से नियंत्रित होता है",
        "नई कोपलों व फल लगने पर कॉर्पर ऑक्सीक्लोराइड 0.3% छिड़कें",
        "गंभीर रूप से संक्रमित पत्तियाँ व टहनियाँ हटाएँ",
      ],
      prevention: [
        "बरसात शुरू होने से पहले सुरक्षात्मक स्प्रे शुरू करें",
        "पत्तियाँ जल्दी सूखें इसके लिए छतरी खुली रखें",
        "जहाँ उपलब्ध हों वहाँ प्रतिरोधी किस्में उपयोग करें",
      ],
    },
    te: {
      name: "మామిడి స్కాబ్",
      cause: "శిలీంధ్ర వ్యాధికారకం ఎల్సినో మాంగిఫెరే. తడి పరిస్థితులు ఇష్టం; లేత ఆకులు, పండ్లు ఎక్కువ సున్నితం.",
      symptoms: [
        "ఆకులు, నాళాలు, లేత పండ్లపై గోధుమ చెక్కలాంటి స్కాబ్ గాయాలు",
        "ఆకులు వికృతమై, ముడతలు పడతాయి",
        "పండ్లపై చెక్కమచ్చలు — మార్కెట్ నాణ్యత తగ్గుతుంది",
      ],
      treatment: [
        "సాధారణంగా ఆంత్రాక్నోజ్ స్ప్రే కార్యక్రమంతో అదుపులోకి వస్తుంది",
        "కొత్త చిగుళ్లు, కాయలు కాసేప్పుడు కాపర్ ఆక్సిక్లోరైడ్ 0.3% పిచికారీ చేయండి",
        "తీవ్రంగా సోకిన ఆకులు, కొమ్మలు తొలగించండి",
      ],
      prevention: [
        "వర్షాకాలం రాకముందే రక్షణ స్ప్రేలు ప్రారంభించండి",
        "ఆకులు త్వరగా ఆరేలా పందిరి తెరిచి ఉంచండి",
        "అందుబాటులో ఉంటే నిరోధక రకాలు వాడండి",
      ],
    },
    bn: {
      name: "ম্যাঙ্গো স্ক্যাব",
      cause: "ছত্রাকজনিত রোগজীবাণু এলসিনো ম্যাঙ্গিফেরাই। ভেজা অবস্থা পছন্দ করে; কচি পাতা ও ফল বেশি সংবেদনশীল।",
      symptoms: [
        "পাতা, শিরা ও কচি ফলে বাদামি কর্কের মতো স্ক্যাব ক্ষত",
        "পাতা বিকৃত ও কুঁচকে যায়",
        "ফলে কর্কি দাগ পড়ে বাজার মান কমে যায়",
      ],
      treatment: [
        "সাধারণত অ্যানথ্রাকনোজ স্প্রে প্রোগ্রামেই নিয়ন্ত্রণ হয়",
        "নতুন কুশি ও ফল ধরার সময় কপার অক্সিক্লোরাইড ০.৩% স্প্রে করুন",
        "মারাত্মক আক্রান্ত পাতা ও ডাল সরিয়ে ফেলুন",
      ],
      prevention: [
        "বর্ষা শুরুর আগেই প্রতিরোধমূলক স্প্রে শুরু করুন",
        "পাতা দ্রুত শুকাতে ডালপালা খোলা রাখুন",
        "প্রাপ্তবয়স্ক হলে রোগ প্রতিরোধী জাত ব্যবহার করুন",
      ],
    },
  },
};

export function diseaseInfo(lang, id) {
  const d = DISEASES[id] || DISEASES.healthy;
  const text = d[lang] || d.en;
  return { ...d, text };
}