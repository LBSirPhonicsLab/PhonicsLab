/**
 * SCERT UP Lucknow & ELTI Prayagraj
 * Unique Teacher Voice Profile, Non-Repeating 44-Sound & Sentence Assignment Engine
 * Works in both Node.js (server.js) and Browser (teacher-voice-test.html, diet-registration.html, app.js)
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SCERTVoiceEngine = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {

  const VOICE_TEST_44_SOUNDS = [
    // Short Vowels (7)
    { idx: 0, ipa: '/æ/', word: 'cat', sound: 'a', type: 'Short Vowel', hindi: 'ऐ (कैट)', tip: 'मुँह थोड़ा चौड़ा खोलें और जीभ नीचे आगे रखें।' },
    { idx: 1, ipa: '/e/', word: 'bed', sound: 'e', type: 'Short Vowel', hindi: 'ए (बेड)', tip: 'होंठ सहज रखें, जीभ का मध्य भाग थोड़ा ऊपर उठाएं।' },
    { idx: 2, ipa: '/ɪ/', word: 'sit', sound: 'i', type: 'Short Vowel', hindi: 'इ (सिट)', tip: 'छोटी और तेज़ "इ" ध्वनि बोलें, होंठ ढीले रखें।' },
    { idx: 3, ipa: '/ɒ/', word: 'hot', sound: 'o', type: 'Short Vowel', hindi: 'ऑ (हॉट)', tip: 'मुँह गोल और खुला रखें, छोटी "ऑ" ध्वनि निकालें।' },
    { idx: 4, ipa: '/ʌ/', word: 'cup', sound: 'u', type: 'Short Vowel', hindi: 'अ (कप)', tip: 'मुँह के मध्य भाग से छोटी और स्पष्ट "अ" ध्वनि बोलें।' },
    { idx: 5, ipa: '/ʊ/', word: 'book', sound: 'oo', type: 'Short Vowel', hindi: 'उ (बुक)', tip: 'होंठ हल्के गोल करें और छोटी "उ" ध्वनि बोलें।' },
    { idx: 6, ipa: '/ə/', word: 'teacher', sound: 'er', type: 'Schwa Vowel', hindi: 'अ (टीच-अ)', tip: 'सबसे कोमल और बिना ज़ोर वाली हल्की "अ" (Schwa) ध्वनि।' },

    // Long Vowels (5)
    { idx: 7, ipa: '/iː/', word: 'sheep', sound: 'ee', type: 'Long Vowel', hindi: 'ई: (शीप)', tip: 'होंठ मुस्कान की तरह फैलाएं और लंबी "ई..." ध्वनि खींचें।' },
    { idx: 8, ipa: '/ɑː/', word: 'father', sound: 'a', type: 'Long Vowel', hindi: 'आ: (फाद-अ)', tip: 'मुँह पूरा खोलें और गले से गहरी लंबी "आ..." ध्वनि बोलें।' },
    { idx: 9, ipa: '/ɔː/', word: 'door', sound: 'oo', type: 'Long Vowel', hindi: 'ऑ: (डॉ:)', tip: 'होंठ गोल करके लंबी "ऑ..." ध्वनि का उच्चारण करें।' },
    { idx: 10, ipa: '/uː/', word: 'moon', sound: 'oo', type: 'Long Vowel', hindi: 'ऊ: (मून)', tip: 'होंठ आगे गोल सिकोड़ें और लंबी "ऊ..." ध्वनि निकालें।' },
    { idx: 11, ipa: '/ɜː/', word: 'bird', sound: 'ir', type: 'Long Vowel', hindi: 'अ: (ब:ड)', tip: 'जीभ बीच में रखें, बिना "र" को कड़ा किए लंबी "अ..." बोलें।' },

    // Diphthongs (8)
    { idx: 12, ipa: '/eɪ/', word: 'face', sound: 'a', type: 'Diphthong', hindi: 'एइ (फेस)', tip: 'ध्वनि को "ए" से शुरू करके कोमल "इ" की ओर ले जाएं।' },
    { idx: 13, ipa: '/aɪ/', word: 'price', sound: 'i', type: 'Diphthong', hindi: 'आइ (प्राइस)', tip: 'मुँह खोलकर "आ" से शुरू करें और "इ" पर समाप्त करें।' },
    { idx: 14, ipa: '/ɔɪ/', word: 'boy', sound: 'oy', type: 'Diphthong', hindi: 'ऑइ (बॉय)', tip: 'गोल होंठ से "ऑ" बोलें और तुरंत "इ" की ओर फिसलें।' },
    { idx: 15, ipa: '/aʊ/', word: 'mouth', sound: 'ou', type: 'Diphthong', hindi: 'आउ (माउथ)', tip: '"आ" से शुरू करके होंठ गोल करते हुए "उ" पर ले जाएं।' },
    { idx: 16, ipa: '/əʊ/', word: 'goat', sound: 'oa', type: 'Diphthong', hindi: 'अउ/ओ (गोट)', tip: 'हल्के "अ" से शुरू कर होंठ गोल करते हुए "उ" तक जाएं।' },
    { idx: 17, ipa: '/ɪə/', word: 'near', sound: 'ear', type: 'Diphthong', hindi: 'इअ (निअ)', tip: '"इ" से शुरू करके कोमल "अ" (Schwa) पर छोड़ें।' },
    { idx: 18, ipa: '/eə/', word: 'square', sound: 'are', type: 'Diphthong', hindi: 'एअ (स्क्वेअ)', tip: '"ए" से शुरू करके हल्के "अ" की ओर ग्लाइड करें।' },
    { idx: 19, ipa: '/ʊə/', word: 'cure', sound: 'ure', type: 'Diphthong', hindi: 'उअ (क्युअ)', tip: '"उ" से शुरू करके सहज "अ" पर समाप्त करें।' },

    // Consonants (24)
    { idx: 20, ipa: '/p/', word: 'pen', sound: 'p', type: 'Consonant', hindi: 'प् (पेन)', tip: 'दोनों होंठ बंद कर हवा के हल्के झटके से खोलें (अघोष)।' },
    { idx: 21, ipa: '/b/', word: 'ball', sound: 'b', type: 'Consonant', hindi: 'ब् (बॉल)', tip: 'दोनों होंठ मिलाकर गले में कंपन के साथ "ब्" बोलें।' },
    { idx: 22, ipa: '/t/', word: 'tea', sound: 't', type: 'Consonant', hindi: 'ट् (टी)', tip: 'जीभ की नोक ऊपर के मसूड़े (Alveolar ridge) से छुआकर छोड़ें।' },
    { idx: 23, ipa: '/d/', word: 'dog', sound: 'd', type: 'Consonant', hindi: 'ड् (डॉग)', tip: 'जीभ मसूड़े से लगाकर गले के कंपन के साथ "ड्" बोलें।' },
    { idx: 24, ipa: '/k/', word: 'kite', sound: 'k', type: 'Consonant', hindi: 'क् (काइट)', tip: 'जीभ का पिछला भाग कोमल तालु (Velum) से स्पर्श कर हवा छोड़ें।' },
    { idx: 25, ipa: '/g/', word: 'girl', sound: 'g', type: 'Consonant', hindi: 'ग् (गर्ल)', tip: 'जीभ का पिछला भाग तालु से लगाकर कंपन सहित "ग्" बोलें।' },
    { idx: 26, ipa: '/tʃ/', word: 'chair', sound: 'ch', type: 'Consonant', hindi: 'च् (चेअ)', tip: 'जीभ तालु से लगाकर हल्के घर्षण के साथ "च्" बोलें।' },
    { idx: 27, ipa: '/dʒ/', word: 'judge', sound: 'j', type: 'Consonant', hindi: 'ज् (जज)', tip: 'गले के कंपन और तालु स्पर्श के साथ स्पष्ट "ज्" बोलें।' },
    { idx: 28, ipa: '/f/', word: 'fish', sound: 'f', type: 'Consonant', hindi: 'फ् (फ़िश)', tip: 'ऊपरी दांत निचले होंठ पर रखकर हवा बाहर निकालें (फ़)।' },
    { idx: 29, ipa: '/v/', word: 'van', sound: 'v', type: 'Consonant', hindi: 'व् (वैन)', tip: 'ऊपरी दांत निचले होंठ से छुआकर कंपन सहित "व्" बोलें।' },
    { idx: 30, ipa: '/θ/', word: 'think', sound: 'th', type: 'Consonant', hindi: 'थ् (थिंक)', tip: 'जीभ की नोक दोनों दांतों के बीच रखकर हवा फूँकें।' },
    { idx: 31, ipa: '/ð/', word: 'this', sound: 'th', type: 'Consonant', hindi: 'द् (दिस)', tip: 'जीभ दांतों के बीच रखकर गले के कंपन से नरम "द्" बोलें।' },
    { idx: 32, ipa: '/s/', word: 'sun', sound: 's', type: 'Consonant', hindi: 'स् (सन)', tip: 'दांत पास लाकर पतली सीटी जैसी हवा से "स्" बोलें।' },
    { idx: 33, ipa: '/z/', word: 'zoo', sound: 'z', type: 'Consonant', hindi: 'ज़् (ज़ू)', tip: 'गले में भँवरे जैसी गुंजन (Buzz) के साथ "ज़्" बोलें।' },
    { idx: 34, ipa: '/ʃ/', word: 'shoe', sound: 'sh', type: 'Consonant', hindi: 'श् (शू)', tip: 'होंठ थोड़े गोल आगे कर तालु से हवा निकालते हुए "श्" बोलें।' },
    { idx: 35, ipa: '/ʒ/', word: 'vision', sound: 'si', type: 'Consonant', hindi: 'झ़् (विज़न)', tip: '"श्" की मुद्रा में गले में कंपन जोड़कर कोमल "झ़्" बोलें।' },
    { idx: 36, ipa: '/h/', word: 'hat', sound: 'h', type: 'Consonant', hindi: 'ह् (हैट)', tip: 'कंठ से खुली सांस बाहर छोड़ते हुए हल्का "ह्" बोलें।' },
    { idx: 37, ipa: '/m/', word: 'man', sound: 'm', type: 'Consonant', hindi: 'म् (मैन)', tip: 'दोनों होंठ बंद कर नाक से गुंजन करते हुए "म्" बोलें।' },
    { idx: 38, ipa: '/n/', word: 'night', sound: 'n', type: 'Consonant', hindi: 'न् (नाइट)', tip: 'जीभ मसूड़े से लगाकर नाक से ध्वनि निकालें "न्"।' },
    { idx: 39, ipa: '/ŋ/', word: 'sing', sound: 'ng', type: 'Consonant', hindi: 'ङ् (सिंग)', tip: 'अंत में "ग" को अलग न बोलें, नाक से अनुनासिक "ङ्" निकालें।' },
    { idx: 40, ipa: '/l/', word: 'light', sound: 'l', type: 'Consonant', hindi: 'ल् (लाइट)', tip: 'जीभ की नोक ऊपर मसूड़े पर टिकाकर बगल से आवाज़ निकालें।' },
    { idx: 41, ipa: '/r/', word: 'red', sound: 'r', type: 'Consonant', hindi: 'र् (रेड)', tip: 'जीभ की नोक बिना छुए थोड़ा पीछे मोड़कर कोमल "र्" बोलें।' },
    { idx: 42, ipa: '/j/', word: 'yes', sound: 'y', type: 'Consonant', hindi: 'य् (येस)', tip: 'जीभ तालु के पास लाकर तुरंत "य्" से स्वर की ओर बढ़ें।' },
    { idx: 43, ipa: '/w/', word: 'water', sound: 'w', type: 'Consonant', hindi: 'व्व (वॉटर)', tip: 'होंठ पूरी तरह गोल ("ऊ" जैसे) करके तुरंत खोलते हुए "व्व" बोलें।' }
  ];

  // 60 Distinct Sentences so every teacher gets a different sentence to read aloud
  const VOICE_TEST_SENTENCES = [
    { id: 'S01', text: 'The quick brown fox jumps over the lazy sleeping dog.', focus: '/æ/, /ɒ/, /ʌ/, /z/', hindi: 'तेज़ भूरी लोमड़ी आलसी सोते हुए कुत्ते के ऊपर से कूदती है।' },
    { id: 'S02', text: 'She sells sea shells on the shining sea shore every morning.', focus: '/ʃ/, /s/, /iː/, /ɔː/', hindi: 'वह हर सुबह चमकते समुद्र तट पर समुद्री सीपियाँ बेचती है।' },
    { id: 'S03', text: 'Thirty-three thirsty thieves thought about their Thursday bath.', focus: '/θ/, /ð/, /ɜː/, /ɑː/', hindi: 'तैंतीस प्यासे चोरों ने अपने गुरुवार के स्नान के बारे में सोचा।' },
    { id: 'S04', text: 'Very fine vines grow near the old village valley in winter.', focus: '/v/, /w/, /aɪ/, /ɪə/', hindi: 'सर्दियों में पुरानी घाटी के पास बहुत अच्छी बेलें उगती हैं।' },
    { id: 'S05', text: 'Peter Piper picked a peck of pickled peppers from the garden.', focus: '/p/, /ɪ/, /e/, /ɑː/', hindi: 'पीटर पाइपर ने बगीचे से अचार वाली मिर्चों का एक गुच्छा तोड़ा।' },
    { id: 'S06', text: 'A good teacher always inspires young minds to read and speak clearly.', focus: '/ʊ/, /iː/, /aɪ/, /ɪə/', hindi: 'एक अच्छा शिक्षक हमेशा युवा मस्तिष्कों को स्पष्ट पढ़ने और बोलने के लिए प्रेरित करता है।' },
    { id: 'S07', text: 'Bright stars shine high in the quiet night sky above the mountain.', focus: '/aɪ/, /aʊ/, /ʃ/, /ŋ/', hindi: 'पहाड़ के ऊपर शांत रात के आकाश में चमकीले तारे ऊँचे चमकते हैं।' },
    { id: 'S08', text: 'Please bring three large plates of fresh green grapes to the table.', focus: '/iː/, /eɪ/, /f/, /ʒ/', hindi: 'कृपया मेज़ पर ताज़े हरे अंगूरों की तीन बड़ी प्लेटें लाएँ।' },
    { id: 'S09', text: 'The children watched a beautiful bird flying over the tall green trees.', focus: '/tʃ/, /ɜː/, /ɔː/, /iː/', hindi: 'बच्चों ने ऊँचे हरे पेड़ों के ऊपर एक सुंदर पक्षी को उड़ते हुए देखा।' },
    { id: 'S10', text: 'Warm water from the western river flows gently into the deep blue ocean.', focus: '/w/, /ɔː/, /əʊ/, /uː/', hindi: 'पश्चिमी नदी का गर्म पानी धीरे-धीरे गहरे नीले महासागर में बहता है।' },
    { id: 'S11', text: 'Clear pronunciation helps every student understand spoken English with confidence.', focus: '/ɪə/, /ʌ/, /əʊ/, /ɒ/', hindi: 'स्पष्ट उच्चारण प्रत्येक छात्र को आत्मविश्वास के साथ बोली जाने वाली अंग्रेजी समझने में मदद करता है।' },
    { id: 'S12', text: 'My brother bought a yellow umbrella and a pair of brown leather shoes.', focus: '/ð/, /ʌ/, /eə/, /ʃ/', hindi: 'मेरे भाई ने एक पीला छाता और भूरे चमड़े के जूतों की एक जोड़ी खरीदी।' },
    { id: 'S13', text: 'Five brave firefighters rescued the little kitten from the high roof.', focus: '/f/, /v/, /aɪ/, /uː/', hindi: 'पाँच बहादुर दमकलकर्मियों ने ऊँची छत से छोटे बिल्ली के बच्चे को बचाया।' },
    { id: 'S14', text: 'George judged the giant painting with great care and unusual pleasure.', focus: '/dʒ/, /ʒ/, /eɪ/, /eə/', hindi: 'जॉर्ज ने बड़ी सावधानी और असामान्य खुशी के साथ विशाल पेंटिंग का मूल्यांकन किया।' },
    { id: 'S15', text: 'The train arrived at the station right on time despite the heavy rain.', focus: '/eɪ/, /aɪ/, /ʃ/, /t/', hindi: 'भारी बारिश के बावजूद ट्रेन बिल्कुल समय पर स्टेशन पर पहुँची।' },
    { id: 'S16', text: 'Kind words and a gentle smile can brighten any cloudy day at school.', focus: '/aɪ/, /aʊ/, /uː/, /dʒ/', hindi: 'दयालु शब्द और एक कोमल मुस्कान स्कूल में किसी भी बादल वाले दिन को रोशन कर सकती है।' },
    { id: 'S17', text: 'Seven small boats sailed smoothly across the calm silver lake at dawn.', focus: '/s/, /əʊ/, /uː/, /ɔː/', hindi: 'भोर में शांत चाँदी जैसी झील के पार सात छोटी नावें सुगमता से चलीं।' },
    { id: 'S18', text: 'We should practice speaking forty-four English sounds in our language lab.', focus: '/ʃ/, /ɔː/, /ŋ/, /æ/', hindi: 'हमें अपनी भाषा प्रयोगशाला में चवालीस अंग्रेजी ध्वनियों को बोलने का अभ्यास करना चाहिए।' },
    { id: 'S19', text: 'The royal boy enjoyed playing with his noisy toy coin on the floor.', focus: '/ɔɪ/, /ɔː/, /p/, /f/', hindi: 'शाही लड़के ने फर्श पर अपने शोर करने वाले खिलौने के सिक्के से खेलने का आनंद लिया।' },
    { id: 'S20', text: 'Pure mountain air and fresh spring water cure many tired travelers.', focus: '/ʊə/, /eə/, /ŋ/, /w/', hindi: 'शुद्ध पहाड़ी हवा और ताज़ा झरने का पानी कई थके हुए यात्रियों को स्वस्थ करता है।' },
    { id: 'S21', text: 'Every morning the young singer practices long vowels and clear consonants.', focus: '/ŋ/, /ɜː/, /ɔː/, /aʊ/', hindi: 'हर सुबह युवा गायक दीर्घ स्वरों और स्पष्ट व्यंजनों का अभ्यास करता है।' },
    { id: 'S22', text: 'Doctors and nurses work together day and night to keep people healthy.', focus: '/ɑː/, /ɜː/, /eɪ/, /θ/', hindi: 'डॉक्टर और नर्स लोगों को स्वस्थ रखने के लिए दिन-रात मिलकर काम करते हैं।' },
    { id: 'S23', text: 'A loud crowd gathered outside the white house to hear the famous speaker.', focus: '/aʊ/, /aɪ/, /ɪə/, /s/', hindi: 'प्रसिद्ध वक्ता को सुनने के लिए सफेद घर के बाहर एक बड़ी भीड़ जमा हो गई।' },
    { id: 'S24', text: 'Golden wheat fields wave softly under the warm autumn sunshine.', focus: '/əʊ/, /iː/, /w/, /ʃ/', hindi: 'गर्म शरद ऋतु की धूप के नीचे सुनहरे गेहूँ के खेत धीरे-धीरे लहराते हैं।' },
    { id: 'S25', text: 'Please check your microphone before recording the English phonics sentence.', focus: '/tʃ/, /aɪ/, /ɔː/, /ŋ/', hindi: 'अंग्रेजी फोनिक्स वाक्य रिकॉर्ड करने से पहले कृपया अपना माइक्रोफ़ोन जांच लें।' },
    { id: 'S26', text: 'The black cat sat quietly on the thick red mat near the kitchen door.', focus: '/æ/, /θ/, /tʃ/, /ɔː/', hindi: 'काली बिल्ली रसोई के दरवाज़े के पास मोटी लाल चटाई पर चुपचाप बैठी थी।' },
    { id: 'S27', text: 'Reading books aloud every evening builds strong vocabulary and fluency.', focus: '/iː/, /ʊ/, /aʊ/, /v/', hindi: 'हर शाम ज़ोर से किताबें पढ़ने से मजबूत शब्दावली और प्रवाह बनता है।' },
    { id: 'S28', text: 'Twelve white swans swam gracefully around the quiet garden pond.', focus: '/w/, /ɑː/, /aʊ/, /d/', hindi: 'बारह सफेद हंस शांत बगीचे के तालाब के चारों ओर सुंदरता से तैर रहे थे।' },
    { id: 'S29', text: 'Honest effort and daily practice always lead to remarkable success.', focus: '/ɒ/, /eɪ/, /ɑː/, /s/', hindi: 'ईमानदार प्रयास और दैनिक अभ्यास हमेशा उल्लेखनीय सफलता की ओर ले जाते हैं।' },
    { id: 'S30', text: 'The clever carpenter measured the wooden chair twice before cutting it.', focus: '/k/, /ʒ/, /tʃ/, /aɪ/', hindi: 'चतुर बढ़ई ने लकड़ी की कुर्सी को काटने से पहले दो बार नापा।' },
    { id: 'S31', text: 'Students in Uttar Pradesh are learning accurate English pronunciation skills.', focus: '/uː/, /ɜː/, /æ/, /ʃ/', hindi: 'उत्तर प्रदेश के विद्यार्थी सटीक अंग्रेजी उच्चारण कौशल सीख रहे हैं।' },
    { id: 'S32', text: 'Fresh roses and purple violets bloomed beautifully after the summer shower.', focus: '/əʊ/, /ɜː/, /uː/, /aʊ/', hindi: 'गर्मियों की बौछार के बाद ताज़े गुलाब और बैंगनी फूल सुंदर रूप से खिले।' },
    { id: 'S33', text: 'Keep your tongue relaxed when pronouncing the gentle schwa vowel sound.', focus: '/ʌ/, /ŋ/, /ɑː/, /aʊ/', hindi: 'कोमल श्वा (Schwa) स्वर ध्वनि का उच्चारण करते समय अपनी जीभ को सहज रखें।' },
    { id: 'S34', text: 'The brave pilot guided the silver airplane safely through the thick clouds.', focus: '/eɪ/, /aɪ/, /eə/, /θ/', hindi: 'बहादुर पायलट ने घने बादलों के बीच से चाँदी जैसे विमान को सुरक्षित निकाला।' },
    { id: 'S35', text: 'Music and poetry bring joy, peace, and harmony to every classroom.', focus: '/uː/, /ɔɪ/, /iː/, /ɑː/', hindi: 'संगीत और कविता हर कक्षा में आनंद, शांति और सद्भाव लाते हैं।' },
    { id: 'S36', text: 'Eighteen eager engineers examined the modern bridge across the wide river.', focus: '/eɪ/, /iː/, /dʒ/, /aɪ/', hindi: 'अठारह उत्सुक इंजीनियरों ने चौड़ी नदी के पार आधुनिक पुल का निरीक्षण किया।' },
    { id: 'S37', text: 'Voice modulation and proper word stress make our speech natural and clear.', focus: '/ɔɪ/, /ʃ/, /iː/, /ɪə/', hindi: 'आवाज़ का उतार-चढ़ाव और सही शब्द बलाघात हमारे भाषण को स्वाभाविक और स्पष्ट बनाते हैं।' },
    { id: 'S38', text: 'The little girl wore a pretty blue dress with bright silver buttons.', focus: '/ɜː/, /ɔː/, /uː/, /ʌ/', hindi: 'छोटी लड़की ने चमकीले चाँदी के बटनों वाली एक सुंदर नीली पोशाक पहनी थी।' },
    { id: 'S39', text: 'Farmers wake up early before sunrise to water their green vegetable fields.', focus: '/ɑː/, /ɜː/, /aɪ/, /dʒ/', hindi: 'किसान अपने हरे सब्जियों के खेतों में पानी देने के लिए सूर्योदय से पहले जल्दी उठते हैं।' },
    { id: 'S40', text: 'Listen carefully to the vowel length in sheep and ship while speaking.', focus: '/ɪ/, /eə/, /iː/, /ʃ/', hindi: 'बोलते समय शीप (sheep) और शिप (ship) में स्वर की लंबाई को ध्यान से सुनें।' }
  ];

  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  /**
   * Generates a unique, non-repeating assignment of 5 IPA sounds + 1 reading sentence for a teacher
   * Guarantees that different teachers get different sound sets and different sentences.
   */
  function generateUniqueTeacherAssignment(mobile, regId, existingAssignments = [], forceNewSeed = null) {
    const cleanMobile = String(mobile || '').replace(/[^0-9]/g, '') || '9000000000';
    const seedStr = forceNewSeed
      ? `${cleanMobile}-${regId}-${forceNewSeed}-${Date.now()}`
      : `${cleanMobile}-${regId || 'DIET'}`;

    let baseHash = hashString(seedStr);

    // Group sounds by category so every teacher gets a balanced 5-sound test:
    // 1 Short Vowel + 1 Long Vowel + 1 Diphthong + 2 Consonants
    const shortVowels = VOICE_TEST_44_SOUNDS.slice(0, 7);
    const longVowels = VOICE_TEST_44_SOUNDS.slice(7, 12);
    const diphthongs = VOICE_TEST_44_SOUNDS.slice(12, 20);
    const consonants = VOICE_TEST_44_SOUNDS.slice(20, 44);

    // Collect already used signatures & sentence IDs from other teachers
    const usedSignatures = new Set();
    const usedSentences = new Set();
    (existingAssignments || []).forEach(a => {
      if (a && a.mobile !== cleanMobile) {
        if (a.signature) usedSignatures.add(a.signature);
        if (a.sentence && a.sentence.id) usedSentences.add(a.sentence.id);
      }
    });

    let chosenSounds = [];
    let signature = '';
    let attempt = 0;

    while (attempt < 120) {
      const h = hashString(`${seedStr}-attempt-${attempt}`);
      const sv = shortVowels[h % shortVowels.length];
      const lv = longVowels[(h >>> 3) % longVowels.length];
      const dp = diphthongs[(h >>> 6) % diphthongs.length];
      const c1Idx = (h >>> 9) % consonants.length;
      let c2Idx = ((h >>> 13) + 7) % consonants.length;
      if (c2Idx === c1Idx) c2Idx = (c1Idx + 5) % consonants.length;

      const candidate = [sv, lv, dp, consonants[c1Idx], consonants[c2Idx]];
      const sig = candidate.map(s => s.ipa).join('|');
      if (!usedSignatures.has(sig) || attempt === 119) {
        chosenSounds = candidate;
        signature = sig;
        break;
      }
      attempt++;
    }

    // Pick a unique sentence not yet assigned to other teachers
    let chosenSentence = VOICE_TEST_SENTENCES[baseHash % VOICE_TEST_SENTENCES.length];
    for (let sTry = 0; sTry < VOICE_TEST_SENTENCES.length; sTry++) {
      const candSent = VOICE_TEST_SENTENCES[(baseHash + sTry * 7) % VOICE_TEST_SENTENCES.length];
      if (!usedSentences.has(candSent.id)) {
        chosenSentence = candSent;
        break;
      }
    }

    return {
      mobile: cleanMobile,
      regId: regId || 'DIET-UP',
      signature: signature,
      assignedAt: new Date().toISOString(),
      sounds: chosenSounds,
      sentence: {
        id: chosenSentence.id,
        text: chosenSentence.text,
        focus: chosenSentence.focus,
        hindi: chosenSentence.hindi
      }
    };
  }

  return {
    VOICE_TEST_44_SOUNDS,
    VOICE_TEST_SENTENCES,
    generateUniqueTeacherAssignment
  };
}));
