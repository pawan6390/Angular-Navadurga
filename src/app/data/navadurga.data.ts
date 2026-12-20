import { Devi, DayColour } from '../models/devi.model';
import { DEVI_IMAGES } from './image-assets.data';

/*
 * Day colours follow the 2025 Sharad Navratri sequence. Most calendars choose each
 * day's colour from the weekday it falls on, so the sequence shifts every year and
 * differs between regions. The UI says so wherever a colour is shown.
 */
const white: DayColour = { name: 'White', hex: '#F4F0E6', onColour: '#2B1A14' };
const red: DayColour = { name: 'Red', hex: '#B3261E', onColour: '#FFFFFF' };
const royalBlue: DayColour = { name: 'Royal blue', hex: '#274690', onColour: '#FFFFFF' };
const yellow: DayColour = { name: 'Yellow', hex: '#F2B705', onColour: '#2B1A14' };
const green: DayColour = { name: 'Green', hex: '#2E7D4F', onColour: '#FFFFFF' };
const grey: DayColour = { name: 'Grey', hex: '#6F6A66', onColour: '#FFFFFF' };
const orange: DayColour = { name: 'Orange', hex: '#E8710A', onColour: '#2B1A14' };
const peacockGreen: DayColour = { name: 'Peacock green', hex: '#0F6B6B', onColour: '#FFFFFF' };
const pink: DayColour = { name: 'Pink', hex: '#D6457F', onColour: '#FFFFFF' };

export const NAVADURGA: readonly Devi[] = [
  {
    slug: 'shailputri',
    day: 1,
    nameHi: 'शैलपुत्री',
    nameEn: 'Maa Shailputri',
    tagline: 'Daughter of the mountain, first light of Navratri',
    meaningEn: '"Shaila" means mountain and "putri" means daughter: the daughter of Himavan, the Himalaya.',
    meaningHi: 'शैल का अर्थ पर्वत और पुत्री का अर्थ बेटी है, यानी पर्वतराज हिमालय की पुत्री।',
    dayColour: white,
    summary: 'The mountain-born Devi who opens the nine nights. Worship begins with the installation of the kalash.',
    introEn:
      'Shailputri is the first of the nine forms. She is the Devi in her simplest and steadiest aspect: unshaken like a mountain, patient like the earth. Devotees begin Navratri with her because every journey of devotion needs a firm footing first.',
    introHi:
      'शैलपुत्री नवदुर्गा का पहला स्वरूप हैं। वे पर्वत की तरह अडिग और धरती की तरह धैर्यवान मानी जाती हैं। इसीलिए नवरात्रि की शुरुआत उन्हीं की पूजा से होती है।',
    significance: [
      'Shailputri stands for stability, determination and a firm start. Many families treat the first day as the moment to take a vow (sankalp) for the nine days ahead.',
      'She is also remembered as the form in which Shakti returned to the world as Parvati, so she links the story of Sati with the later story of Shiva and Parvati.',
    ],
    story: [
      'In the Puranic tradition, the Devi was first born as Sati, daughter of Prajapati Daksha. When Daksha insulted Shiva at a great sacrifice, Sati could not bear it and gave up her body in the sacrificial fire.',
      'She was born again as the daughter of the mountain king Himavan and his queen Mena, and was named Parvati, Haimavati or Shailputri. In the Kena Upanishad, Uma Haimavati appears before the gods and explains to Indra that it is Brahman, not the gods themselves, who won their victory.',
      'These accounts come from scripture and tradition, not from historical records.',
    ],
    appearance:
      'Shailputri is shown with a calm, golden-toned face and a crescent moon on her forehead. She wears red or saffron garments and sits on the bull Nandi, which is why she is also called Vrisharudha, "the one who rides the bull".',
    arms: 'Two arms',
    weapons: ['Trident (trishula) in the right hand'],
    symbols: ['Lotus in the left hand', 'Crescent moon on the forehead'],
    vehicle: 'Bull (Nandi)',
    mantra: {
      devanagari:
        'वन्दे वाञ्छितलाभाय चन्द्रार्धकृतशेखराम् ।\nवृषारूढां शूलधरां शैलपुत्रीं यशस्विनीम् ॥',
      transliteration:
        'Vande vānchhita-lābhāya chandrārdha-kṛta-shekharām |\nVṛṣārūḍhāṁ shūladharāṁ Shailaputrīṁ yashasvinīm ||',
      meaningEn:
        'I bow to glorious Shailputri, who grants what we sincerely wish for, wears a half-moon on her crest, rides the bull and carries the trident.',
      meaningHi:
        'मैं यशस्विनी शैलपुत्री को प्रणाम करता हूँ, जो मनोवांछित फल देती हैं, मस्तक पर अर्धचंद्र धारण करती हैं, बैल पर सवार हैं और हाथ में त्रिशूल लिए हैं।',
    },
    offerings: ['Pure cow ghee', 'White flowers', 'White sweets such as kheer or burfi'],
    worship: [
      'Ghatasthapana: install the kalash and sow barley (jawara) in the puja space.',
      'Light an akhand jyot or a daily lamp with ghee.',
      'Begin reading the Durga Saptashati or a shorter Devi stotra.',
    ],
    daySignificance:
      'Pratipada, the first lunar day, marks the start of Navratri. It is the day of resolve and of setting up the sacred space for the whole festival.',
    temples: [
      {
        name: 'Shailputri Temple, Alaipura',
        location: 'Varanasi, Uttar Pradesh',
        note: 'Visited by devotees on the first day of the Kashi Nava Durga darshan.',
      },
      {
        name: 'Shailputri Devi Temple, Hedavde',
        location: 'Vasai, Maharashtra',
        note: 'A local shrine to Shailputri; confirm details with local sources before travel.',
      },
    ],
    image: DEVI_IMAGES.shailputri,
  },
  {
    slug: 'brahmacharini',
    day: 2,
    nameHi: 'ब्रह्मचारिणी',
    nameEn: 'Maa Brahmacharini',
    tagline: 'The Devi of austerity and patient effort',
    meaningEn: '"Brahma" here means tapas, or spiritual discipline, and "charini" means one who practises it: she who walks the path of austerity.',
    meaningHi: 'यहाँ ब्रह्म का अर्थ तप है और चारिणी का अर्थ आचरण करने वाली, यानी तप का आचरण करने वाली देवी।',
    dayColour: red,
    summary: 'Parvati as an ascetic. She teaches that steady effort, not haste, wins what matters.',
    introEn:
      'Brahmacharini is Parvati in the years of her penance. She walks barefoot, wears simple white and carries only a rosary and a water pot. She is the Devi people think of when they need patience, discipline or the strength to keep going.',
    introHi:
      'ब्रह्मचारिणी देवी पार्वती का तपस्विनी रूप हैं। वे सफेद वस्त्र पहने, हाथ में माला और कमंडल लिए नंगे पाँव चलती हैं। संयम और धैर्य के लिए उनकी उपासना की जाती है।',
    significance: [
      'She represents perseverance and self-restraint. Students and anyone preparing for a long task often pray to her for focus.',
      'Her story shows that devotion is shown by sustained effort over time, not by a single dramatic act.',
    ],
    story: [
      'According to tradition, the sage Narada told Parvati that she could win Shiva only through severe austerity. She went to the forest and practised tapasya for thousands of years.',
      'First she lived on fruit and flowers, then only on leaves, and finally gave up even leaves. For this she is also called Aparna, "the one who took not even a leaf". Her body grew thin, yet her resolve did not weaken.',
      'The gods and sages praised her penance and assured her that her wish would be fulfilled. This is a devotional narrative from the Puranas rather than a historical account.',
    ],
    appearance:
      'Brahmacharini is shown as a serene young woman in white, with bare feet and a calm, inward expression. She has no vehicle because the story places her on foot in the forest.',
    arms: 'Two arms',
    weapons: [],
    symbols: ['Rosary (akshamala) in the right hand', 'Water pot (kamandalu) in the left hand'],
    vehicle: 'None; she walks barefoot',
    mantra: {
      devanagari:
        'दधाना करपद्माभ्यामक्षमालाकमण्डलू ।\nदेवी प्रसीदतु मयि ब्रह्मचारिण्यनुत्तमा ॥',
      transliteration:
        'Dadhānā kara-padmābhyām akṣa-mālā-kamaṇḍalū |\nDevī prasīdatu mayi Brahmachāriṇy-anuttamā ||',
      meaningEn:
        'May the supreme Devi Brahmacharini, who holds a rosary and a water pot in her lotus-like hands, be gracious to me.',
      meaningHi:
        'अपने कमल जैसे हाथों में माला और कमंडल धारण करने वाली सर्वश्रेष्ठ देवी ब्रह्मचारिणी मुझ पर प्रसन्न हों।',
    },
    offerings: ['Sugar or mishri', 'Panchamrit', 'Seasonal fruit'],
    worship: [
      'Offer sugar or mishri and ask for patience and a long, healthy life.',
      'Chant her mantra with a rosary, 11 or 108 times.',
      'Many devotees keep a simple, sattvic day of fasting.',
    ],
    daySignificance:
      'Dwitiya is a day for discipline. Many devotees use it to renew the commitment made on the first day.',
    temples: [
      {
        name: 'Brahmacharini Temple',
        location: 'Brahma Ghat area, Varanasi, Uttar Pradesh',
        note: 'Part of the Kashi Nava Durga circuit on the second day.',
      },
    ],
    image: DEVI_IMAGES.brahmacharini,
  },
  {
    slug: 'chandraghanta',
    day: 3,
    nameHi: 'चंद्रघंटा',
    nameEn: 'Maa Chandraghanta',
    tagline: 'The bell-crowned Devi who drives away fear',
    meaningEn: '"Chandra" is the moon and "ghanta" is a bell: the Devi whose forehead carries a crescent moon shaped like a bell.',
    meaningHi: 'चंद्र का अर्थ चंद्रमा और घंटा का अर्थ घंटी है। जिनके मस्तक पर घंटी के आकार का अर्धचंद्र है।',
    dayColour: royalBlue,
    summary: 'Parvati after her marriage, wearing a bell-shaped crescent. Gentle to devotees, fierce to evil.',
    introEn:
      'Chandraghanta is the form Parvati took after her marriage to Shiva, when she began to wear a half-moon on her forehead. She is peaceful toward those who worship her and ready for battle against what threatens them.',
    introHi:
      'चंद्रघंटा देवी पार्वती का वह रूप हैं जो शिव से विवाह के बाद माथे पर अर्धचंद्र धारण करने लगीं। भक्तों के लिए वे शांत और बुराई के लिए उग्र हैं।',
    significance: [
      'Devotees pray to her for courage and relief from fear. The sound of the bell is believed to keep negative influences away.',
      'She shows that gentleness and strength can live in the same person.',
    ],
    story: [
      'A popular story from the Shiva-Parvati wedding tradition says that Shiva arrived with a strange procession of ganas, spirits and creatures. Parvati\'s mother Mena was alarmed. To calm the family, Parvati took a composed, majestic form, and Shiva appeared in a gentler guise.',
      'In the tradition the Devi in this form is also armed and ready to fight demons. This is a devotional story handed down in folk and Puranic retellings, not a recorded historical event.',
    ],
    appearance:
      'Chandraghanta has a golden complexion and a crescent moon on her forehead. She is shown on a tiger, with a look that is calm but watchful.',
    arms: 'Ten arms',
    weapons: ['Trident', 'Mace', 'Sword', 'Bow and arrow'],
    symbols: ['Lotus', 'Water pot (kamandalu)', 'Rosary', 'Hand raised in abhaya mudra (fearlessness)'],
    vehicle: 'Tiger',
    mantra: {
      devanagari:
        'पिण्डजप्रवरारूढा चण्डकोपास्त्रकैर्युता ।\nप्रसादं तनुते मह्यं चन्द्रघण्टेति विश्रुता ॥',
      transliteration:
        'Piṇḍaja-pravarārūḍhā chaṇḍakopāstrakair-yutā |\nPrasādaṁ tanute mahyaṁ Chandraghaṇṭeti viśrutā ||',
      meaningEn:
        'Mounted on her excellent steed and equipped with fierce weapons, the Devi known as Chandraghanta grants me her grace.',
      meaningHi:
        'श्रेष्ठ वाहन पर सवार और प्रचंड अस्त्रों से युक्त, चंद्रघंटा नाम से प्रसिद्ध देवी मुझ पर कृपा करें।',
    },
    offerings: ['Milk', 'Kheer and other milk sweets', 'Flowers'],
    worship: [
      'Ring a bell during the aarti and keep the puja space calm and well lit.',
      'Offer milk-based sweets, which are traditionally shared as prasad.',
      'Recite her dhyana verse in the morning.',
    ],
    daySignificance:
      'Tritiya is observed as a day to ask for fearlessness. In some regions the bell and conch are sounded with extra emphasis.',
    temples: [
      {
        name: 'Chandraghanta (Chitraghanta) Temple',
        location: 'Chaukhamba area, Varanasi, Uttar Pradesh',
        note: 'Visited on the third day of the Kashi Nava Durga darshan.',
      },
    ],
    image: DEVI_IMAGES.chandraghanta,
  },
  {
    slug: 'kushmanda',
    day: 4,
    nameHi: 'कूष्माण्डा',
    nameEn: 'Maa Kushmanda',
    tagline: 'The smiling creator of the cosmic egg',
    meaningEn: '"Ku" means little, "ushma" means warmth and "anda" means egg. The name is taken to mean the one who brought the universe into being with a gentle smile. "Kushmanda" is also the word for pumpkin.',
    meaningHi: 'कु का अर्थ थोड़ा, ऊष्मा का अर्थ गर्मी और अंड का अर्थ अंडा है। मान्यता है कि उन्होंने अपनी मंद मुस्कान से ब्रह्मांड रचा। कूष्माण्ड का अर्थ कुम्हड़ा भी है।',
    dayColour: yellow,
    summary: 'The Devi whose smile is said to have started creation, shown with eight arms and a radiant face.',
    introEn:
      'Kushmanda is the form linked with the creation of the universe. Tradition says that when there was only darkness, her soft smile released the first warmth and light. She is often described as living within the orb of the sun.',
    introHi:
      'कूष्माण्डा को सृष्टि की रचना से जोड़ा जाता है। मान्यता है कि जब चारों ओर अंधकार था, तब उनकी मुस्कान से पहली ऊष्मा और प्रकाश फैला। उनका निवास सूर्यमंडल में माना जाता है।',
    significance: [
      'She is prayed to for good health, energy and a bright outlook. The sun and its warmth are her symbols.',
      'The pumpkin is linked with her name, and in some traditions a pumpkin is offered as a symbolic sacrifice in place of an animal.',
    ],
    story: [
      'In the devotional account, the universe did not yet exist and darkness filled everything. The Devi smiled gently and the cosmic egg appeared, bringing light with it. This is why she is called the original power (Adi Shakti) of creation.',
      'The tradition says her seat is inside the sun, and that no one else can bear that heat. Like all Puranic accounts, this describes belief rather than a historical event.',
    ],
    appearance:
      'Kushmanda is shown with a bright, smiling face, eight arms and a lion beneath her. Her eight arms hold items that are linked with health, prosperity and spiritual power.',
    arms: 'Eight arms (Ashtabhuja)',
    weapons: ['Bow', 'Arrow', 'Discus (chakra)', 'Mace'],
    symbols: ['Lotus', 'Water pot (kamandalu)', 'Pot of nectar (amrita kalash)', 'Rosary that grants siddhis and nidhis'],
    vehicle: 'Lion',
    mantra: {
      devanagari:
        'सुरासम्पूर्णकलशं रुधिराप्लुतमेव च ।\nदधाना हस्तपद्माभ्यां कूष्माण्डा शुभदास्तु मे ॥',
      transliteration:
        'Surā-sampūrṇa-kalaśaṁ rudhirāplutam eva cha |\nDadhānā hasta-padmābhyāṁ Kūṣmāṇḍā shubhadāstu me ||',
      meaningEn:
        'Holding a brimming pot in her lotus hands, may Kushmanda bring me auspiciousness.',
      meaningHi:
        'अपने कमल जैसे हाथों में परिपूर्ण कलश धारण करने वाली कूष्माण्डा देवी मेरा कल्याण करें।',
    },
    offerings: ['Malpua', 'Pumpkin (kushmanda)', 'Yellow flowers'],
    worship: [
      'Offer malpua or another sweet as prasad.',
      'Face east in the morning, when the sun is rising, while praying to her.',
      'Chant her mantra and keep a lamp lit near the kalash.',
    ],
    daySignificance:
      'Chaturthi is the day of light and creative energy. It marks the middle point of the first half of Navratri.',
    temples: [
      {
        name: 'Kushmanda Devi Temple, Ghatampur',
        location: 'Kanpur Nagar district, Uttar Pradesh',
        note: 'A well-known shrine of Kushmanda that draws crowds during Navratri.',
      },
      {
        name: 'Durga Kund Temple',
        location: 'Varanasi, Uttar Pradesh',
        note: 'Visited on the fourth day of the Kashi Nava Durga darshan.',
      },
    ],
    image: DEVI_IMAGES.kushmanda,
  },
  {
    slug: 'skandamata',
    day: 5,
    nameHi: 'स्कंदमाता',
    nameEn: 'Maa Skandamata',
    tagline: 'The mother of Skanda, who holds her child in her lap',
    meaningEn: '"Skanda" is another name of Kartikeya and "mata" means mother: the mother of Skanda.',
    meaningHi: 'स्कंद कार्तिकेय का दूसरा नाम है और माता का अर्थ माँ है, यानी स्कंद की माता।',
    dayColour: green,
    summary: 'Parvati as the mother of Kartikeya, shown seated on a lotus with the child in her lap.',
    introEn:
      'Skandamata is the motherly form of the Devi. She is shown with the infant Skanda in her lap, and devotees see in her the love that protects and raises a child.',
    introHi:
      'स्कंदमाता देवी का मातृ रूप हैं। वे गोद में बालक स्कंद को लिए दिखाई जाती हैं। भक्त उनमें संतान की रक्षा करने वाला माँ का प्रेम देखते हैं।',
    significance: [
      'She is worshipped for the wellbeing of children and for a loving home. Mothers often take special care to pray to her on this day.',
      'Because Skanda led the gods\' army, she is also seen as the mother of a protector.',
    ],
    story: [
      'The demon Tarakasura had received a boon that only a son of Shiva could defeat him. After Shiva and Parvati were united, Kartikeya (Skanda) was born and was made commander of the gods\' army, and he defeated Tarakasura.',
      'The form of the Devi who nurses and guides this child is called Skandamata. The story is told in the Puranas, including the Skanda Purana, as sacred narrative rather than recorded history.',
    ],
    appearance:
      'Skandamata is seated on a lotus (so she is also called Padmasana Devi) and holds infant Skanda in one arm. Her complexion is fair and luminous. A lion is shown with her as her vehicle.',
    arms: 'Four arms',
    weapons: [],
    symbols: ['Infant Skanda in the lap', 'Two lotuses', 'Hand raised in abhaya mudra'],
    vehicle: 'Lion (she is seated on a lotus)',
    mantra: {
      devanagari:
        'सिंहासनगता नित्यं पद्माश्रितकरद्वया ।\nशुभदास्तु सदा देवी स्कन्दमाता यशस्विनी ॥',
      transliteration:
        'Siṁhāsana-gatā nityaṁ padmāshrita-kara-dvayā |\nShubhadāstu sadā devī Skandamātā yashasvinī ||',
      meaningEn:
        'Seated always on a lion throne, with two hands holding lotuses, may glorious Skandamata always bless us.',
      meaningHi:
        'सदा सिंहासन पर विराजमान, दो हाथों में कमल धारण करने वाली यशस्विनी स्कंदमाता सदा हमारा कल्याण करें।',
    },
    offerings: ['Bananas', 'Fruit', 'Kheer'],
    worship: [
      'Offer bananas, a fruit that is traditionally linked with this day.',
      'Pray for the health and happiness of children and the family.',
      'Recite her mantra with a lotus or any fresh flower.',
    ],
    daySignificance:
      'Panchami is a day of family and care. In some places it is also associated with the beginning of the second half of the festival.',
    temples: [
      {
        name: 'Skandamata (Bageshwari Devi) Temple, Jaitpura',
        location: 'Varanasi, Uttar Pradesh',
        note: 'Visited on the fifth day of the Kashi Nava Durga darshan.',
      },
    ],
    image: DEVI_IMAGES.skandamata,
  },
  {
    slug: 'katyayani',
    day: 6,
    nameHi: 'कात्यायनी',
    nameEn: 'Maa Katyayani',
    tagline: 'The warrior Devi, born in the hermitage of Sage Katyayana',
    meaningEn: 'The name means "of the Katyayana lineage". She is named after the sage Katyayana, who prayed to have the Devi as his daughter.',
    meaningHi: 'नाम का अर्थ है कात्यायन ऋषि से जुड़ी। ऋषि कात्यायन ने उन्हें पुत्री रूप में पाने के लिए तप किया था।',
    dayColour: grey,
    summary: 'The fierce form who slew Mahishasura. Girls pray to her for a good marriage and for strength.',
    introEn:
      'Katyayani is the warrior form of the Devi and one of the best-known names of Durga. She is the slayer of the buffalo-demon Mahishasura, and she is also the Devi to whom the gopis of Vrindavan prayed in the Bhagavata Purana.',
    introHi:
      'कात्यायनी देवी का योद्धा स्वरूप हैं और दुर्गा के प्रसिद्ध नामों में से एक हैं। वे महिषासुर का वध करने वाली हैं। भागवत पुराण में वृंदावन की गोपियों ने उन्हीं की उपासना की थी।',
    significance: [
      'She is prayed to for courage and for victory over inner and outer obstacles. Unmarried women have traditionally prayed to her for a suitable partner.',
      'She is the form most closely tied to the fight against Mahishasura, which is the heart of the Durga Puja story.',
    ],
    story: [
      'The sage Katyayana performed long penance wishing that the Devi would be born as his daughter. When Mahishasura terrorised the gods, their combined energy took shape at his hermitage as a radiant goddess, who was therefore called Katyayani.',
      'She received weapons from the gods and defeated Mahishasura. In the Bhagavata Purana (10.22), the gopis of Vraja observe a month-long vow to Katyayani to have Krishna as their husband.',
      'These are traditional accounts. The story of Mahishasura appears in the Devi Mahatmya, a part of the Markandeya Purana, and is a scriptural narrative, not a historical record.',
    ],
    appearance:
      'Katyayani has a brilliant, golden-bright look. She rides a lion and is shown in a fierce but graceful pose, usually with one hand in abhaya mudra and one in varada mudra.',
    arms: 'Four arms (some traditions show up to eighteen)',
    weapons: ['Sword (chandrahasa) in the left hand'],
    symbols: ['Lotus in the left hand', 'Abhaya mudra', 'Varada mudra (granting blessings)'],
    vehicle: 'Lion',
    mantra: {
      devanagari:
        'चन्द्रहासोज्ज्वलकरा शार्दूलवरवाहना ।\nकात्यायनी शुभं दद्याद्देवी दानवघातिनी ॥',
      transliteration:
        'Chandrahāsojjvala-karā shārdūla-vara-vāhanā |\nKātyāyanī shubhaṁ dadyād devī dānava-ghātinī ||',
      meaningEn:
        'With a shining sword in her hand and a splendid lion as her mount, may Katyayani, destroyer of demons, grant us good.',
      meaningHi:
        'हाथ में चमकती तलवार लिए और श्रेष्ठ सिंह पर सवार, दानवों का नाश करने वाली कात्यायनी देवी हमें शुभ फल दें।',
    },
    offerings: ['Honey', 'Red flowers', 'Sweets made with honey'],
    worship: [
      'Offer honey, which is traditionally associated with this day.',
      'Chant the Katyayani mantra from the Bhagavata Purana if it is part of your family tradition.',
      'Wear red or the colour of the day.',
    ],
    daySignificance:
      'Shashthi is the day when, in Bengal, Durga Puja begins with the unveiling of the Devi\'s face (Bodhon). In other regions it is a day of the warrior form.',
    temples: [
      {
        name: 'Katyayani Peeth',
        location: 'Vrindavan, Mathura district, Uttar Pradesh',
        note: 'Regarded as a Shakti Peeth in tradition; Vrindavan is linked with the gopis\' worship of Katyayani.',
      },
      {
        name: 'Katyayani Temple, Sindhia Ghat area',
        location: 'Varanasi, Uttar Pradesh',
        note: 'Visited on the sixth day of the Kashi Nava Durga darshan.',
      },
    ],
    image: DEVI_IMAGES.katyayani,
  },
  {
    slug: 'kalaratri',
    day: 7,
    nameHi: 'कालरात्रि',
    nameEn: 'Maa Kalaratri',
    tagline: 'The dark night that removes fear, and bestows blessings',
    meaningEn: '"Kala" means time, death or darkness, and "ratri" means night. The name is taken to mean the night that ends darkness itself.',
    meaningHi: 'काल का अर्थ समय, मृत्यु या अंधकार और रात्रि का अर्थ रात है। नाम का भाव है वह रात जो स्वयं अंधकार का अंत करती है।',
    dayColour: orange,
    summary: 'The fiercest form, dark as night. Though terrifying to evil, she is called Shubhankari, the one who does good.',
    introEn:
      'Kalaratri looks the most frightening of the nine, with a dark body and wild hair. Yet tradition calls her Shubhankari, "she who does good", because she destroys fear and ignorance. Her name already appears in the Devi Mahatmya, where the Devi is praised as Kalaratri and Maharatri.',
    introHi:
      'कालरात्रि नौ स्वरूपों में सबसे भयंकर दिखती हैं, पर उन्हें शुभंकरी कहा जाता है क्योंकि वे भय और अज्ञान का नाश करती हैं। देवी माहात्म्य में भी उन्हें कालरात्रि और महारात्रि कहकर स्तुति की गई है।',
    significance: [
      'She is worshipped for protection from fear, harmful influences and sudden danger. Devotees see her fierce look as the power that turns on evil, not on them.',
      'Her day is the one on which, in several traditions, the most intense night worship is done.',
    ],
    story: [
      'In the Devi Mahatmya, the demon Raktabija had a boon that every drop of his blood that fell would produce another Raktabija. As the Devi and her forces fought him, new demons filled the battlefield. The fierce Kali (Chamunda) drank his blood before it could touch the ground, and he was finally defeated.',
      'Kalaratri is often identified with this fearsome aspect of the Devi. Texts differ on how Kalaratri and Kali relate, and different traditions tell it differently.',
    ],
    appearance:
      'Kalaratri has a dark complexion, loose flowing hair and three round eyes. She wears a necklace that shines like lightning. She rides a donkey, which is a reminder that she is not about outward show.',
    arms: 'Four arms',
    weapons: ['Sword or iron hook (left hand)', 'Iron thorn (lohalata) in the other left hand'],
    symbols: ['Abhaya mudra (right hand)', 'Varada mudra (right hand)', 'Lightning-like necklace'],
    vehicle: 'Donkey (gardabha)',
    mantra: {
      devanagari:
        'करालरूपा कालाब्जसमानाकृतिविग्रहा ।\nकालरात्रिः शुभं दद्याद् देवी चण्डाट्टहासिनी ॥',
      transliteration:
        'Karāla-rūpā kālābja-samānākṛti-vigrahā |\nKālarātriḥ shubhaṁ dadyād devī chaṇḍāṭṭahāsinī ||',
      meaningEn:
        'Fierce in form and dark like a black lotus, with a thunderous laugh, may Devi Kalaratri grant us good.',
      meaningHi:
        'भयंकर रूप वाली, काले कमल जैसी आकृति और प्रचंड अट्टहास वाली कालरात्रि देवी हमें शुभ फल दें।',
    },
    offerings: ['Jaggery (gur)', 'Sweets made with jaggery', 'Red hibiscus flowers'],
    worship: [
      'Offer jaggery and keep a lamp burning through the evening.',
      'Recite the Devi Mahatmya or Durga Chalisa if you follow that practice.',
      'In several traditions the main puja is done after dark.',
    ],
    daySignificance:
      'Saptami is a pivotal day. In Bengal, Maha Saptami is the first full day of Durga Puja and begins with the Nabapatrika ritual.',
    temples: [
      {
        name: 'Kalaratri (Kalika) Temple, Kalika Gali',
        location: 'Varanasi, Uttar Pradesh',
        note: 'Visited on the seventh day of the Kashi Nava Durga darshan.',
      },
    ],
    image: DEVI_IMAGES.kalaratri,
  },
  {
    slug: 'mahagauri',
    day: 8,
    nameHi: 'महागौरी',
    nameEn: 'Maa Mahagauri',
    tagline: 'The radiant white Devi, pure after her penance',
    meaningEn: '"Maha" means great and "Gauri" means fair or radiant: the one whose complexion is pure and luminous.',
    meaningHi: 'महा का अर्थ महान और गौरी का अर्थ गौर वर्ण वाली है, यानी अत्यंत उज्ज्वल और निर्मल रूप वाली।',
    dayColour: peacockGreen,
    summary: 'The serene white Devi who rides a bull. Ashtami is the day of Kanya Puja in many homes.',
    introEn:
      'Mahagauri is the calm, luminous form. She wears white, rides a white bull and carries a trident and a damaru. Where Kalaratri frightens, Mahagauri soothes. Ashtami, her day, is one of the most important days of Navratri.',
    introHi:
      'महागौरी शांत और उज्ज्वल स्वरूप हैं। वे श्वेत वस्त्र पहने श्वेत वृषभ पर सवार हैं और हाथों में त्रिशूल और डमरू लिए हैं। अष्टमी नवरात्रि के प्रमुख दिनों में से एक है।',
    significance: [
      'She is worshipped for purity of mind, peace and the removal of past mistakes. Her white colour stands for cleanliness of heart.',
      'Ashtami is when many families hold Kanya Puja, honouring young girls as forms of the Devi.',
    ],
    story: [
      'After Parvati\'s long penance as Brahmacharini, her body was covered with dust and grew dark. Shiva, pleased with her devotion, bathed her with the water of the Ganga, and she became bright and fair like the moon, a conch and jasmine. She is called Mahagauri for this.',
      'A folk story adds that a hungry lion who had been waiting for the Devi to finish her penance became her mount. These are popular devotional accounts and vary from region to region.',
    ],
    appearance:
      'Mahagauri is shown in white garments with a gentle face. Tradition describes her as eight years old in this form. She rides a white bull and is adorned with simple white ornaments.',
    arms: 'Four arms',
    weapons: ['Trident in the right hand'],
    symbols: ['Damaru (small drum) in the left hand', 'Abhaya mudra', 'Varada mudra'],
    vehicle: 'White bull',
    mantra: {
      devanagari:
        'श्वेते वृषे समारूढा श्वेताम्बरधरा शुचिः ।\nमहागौरी शुभं दद्यान्महादेवप्रमोददा ॥',
      transliteration:
        'Shvete vṛṣe samārūḍhā shvetāmbara-dharā shuchiḥ |\nMahāgaurī shubhaṁ dadyān mahādeva-pramodadā ||',
      meaningEn:
        'Seated on a white bull, dressed in white and pure, may Mahagauri, who delights Mahadeva, grant us good.',
      meaningHi:
        'श्वेत वृषभ पर सवार, श्वेत वस्त्र धारण करने वाली पवित्र महागौरी, जो महादेव को प्रसन्न करती हैं, हमें शुभ फल दें।',
    },
    offerings: ['Coconut', 'Halwa, puri and black chana (Kanjak prasad)', 'White flowers such as jasmine'],
    worship: [
      'Perform Kanya Puja: wash the feet of young girls, offer them a meal and a small gift.',
      'Offer coconut and white flowers.',
      'In Bengal, Sandhi Puja is held at the junction of Ashtami and Navami.',
    ],
    daySignificance:
      'Ashtami (Durga Ashtami) is among the most important days. Fasts are often broken with Kanya Puja, and in Bengal the Sandhi Puja is performed at the exact moment the lunar day changes.',
    temples: [
      {
        name: 'Mahagauri Temple (Annapurna Devi Temple), Vishwanath Gali',
        location: 'Varanasi, Uttar Pradesh',
        note: 'Visited on the eighth day of the Kashi Nava Durga darshan.',
      },
      {
        name: 'Mahagauri Temple, Kankhal',
        location: 'Haridwar, Uttarakhand',
        note: 'A local shrine to Mahagauri; confirm details with local sources before travel.',
      },
    ],
    image: DEVI_IMAGES.mahagauri,
  },
  {
    slug: 'siddhidatri',
    day: 9,
    nameHi: 'सिद्धिदात्री',
    nameEn: 'Maa Siddhidatri',
    tagline: 'The giver of perfection and spiritual attainment',
    meaningEn: '"Siddhi" means perfection or spiritual power and "datri" means giver: the one who grants siddhis.',
    meaningHi: 'सिद्धि का अर्थ पूर्णता या आध्यात्मिक शक्ति और दात्री का अर्थ देने वाली है, यानी सिद्धियाँ देने वाली देवी।',
    dayColour: pink,
    summary: 'The final form, who grants the eight siddhis. Navami closes the nine nights with havan and Kanya Puja.',
    introEn:
      'Siddhidatri is the ninth and final form. She is seated on a lotus and holds the conch, discus, mace and lotus. She grants spiritual attainment (siddhi) to devotees, sages, gods and others who worship her sincerely.',
    introHi:
      'सिद्धिदात्री नवदुर्गा का नौवाँ और अंतिम स्वरूप हैं। वे कमल पर विराजमान हैं और हाथों में शंख, चक्र, गदा और कमल धारण करती हैं। वे सच्चे उपासकों को सिद्धि देती हैं।',
    significance: [
      'She is worshipped for knowledge, success and fulfilment of effort. The tradition lists eight siddhis: anima, mahima, garima, laghima, prapti, prakamya, ishitva and vashitva.',
      'Her day completes the cycle: after the strength, patience and fear-removing forms before her, she grants the result of the worship.',
    ],
    story: [
      'The Devi Purana says that Shiva gained all the siddhis through the grace of the Devi, and that in this form half of his body became that of the Devi. This is the origin of Ardhanarishvara, the half-male, half-female form.',
      'This is a devotional account from the Puranas and not a historical record. Different texts count and name the siddhis differently.',
    ],
    appearance:
      'Siddhidatri is shown seated on a lotus, sometimes with a lion near her. She has a gentle expression and a bright halo. In art she holds the same four items that are commonly shown with Vishnu.',
    arms: 'Four arms',
    weapons: ['Discus (chakra)', 'Mace (gada)'],
    symbols: ['Conch (shankha)', 'Lotus', 'Eight siddhis'],
    vehicle: 'Seated on a lotus; a lion is shown with her in some depictions',
    mantra: {
      devanagari:
        'सिद्धगन्धर्वयक्षाद्यैरसुरैरमरैरपि ।\nसेव्यमाना सदा भूयात् सिद्धिदा सिद्धिदायिनी ॥',
      transliteration:
        'Siddha-gandharva-yakṣādyair-asurair-amarair-api |\nSevyamānā sadā bhūyāt Siddhidā Siddhidāyinī ||',
      meaningEn:
        'Worshipped by siddhas, gandharvas, yakshas, asuras and gods alike, may Siddhidatri always grant us success.',
      meaningHi:
        'सिद्ध, गंधर्व, यक्ष, असुर और देवता भी जिनकी सेवा करते हैं, वे सिद्धिदायिनी देवी सदा हमें सिद्धि प्रदान करें।',
    },
    offerings: ['Sesame (til)', 'Halwa, puri and chana', 'Kheer and seasonal fruit'],
    worship: [
      'Perform havan and thank the Devi for the nine days of worship.',
      'Hold Kanya Puja if it was not done on Ashtami.',
      'Distribute prasad to family and neighbours.',
    ],
    daySignificance:
      'Navami completes Navratri. In Sharad Navratri it is called Maha Navami and is followed by Vijayadashami. In Chaitra Navratri the ninth day is Ram Navami.',
    temples: [
      {
        name: 'Siddhidatri (Siddhmata) Temple, Siddhmata Gali',
        location: 'Varanasi, Uttar Pradesh',
        note: 'Visited on the ninth day of the Kashi Nava Durga darshan.',
      },
      {
        name: 'Siddhidatri Temple',
        location: 'Satna, Madhya Pradesh',
        note: 'A local shrine to Siddhidatri; confirm details with local sources before travel.',
      },
    ],
    image: DEVI_IMAGES.siddhidatri,
  },
];
