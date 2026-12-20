import { Temple } from '../models/temple.model';
import { TEMPLE_IMAGES } from './image-assets.data';

/*
 * Only facts that are widely documented are included here. Postal addresses are
 * deliberately left out: instead of a street address, `mapsQuery` carries the
 * temple name, town and state so that Google Maps resolves the live location.
 * `officialLink` points to the shrine board or the state tourism portal's home page,
 * never to a guessed deep link. Check each one before publishing.
 */

const GENERAL_CAUTION =
  'Timings, ropeway or helicopter services, entry rules and festival dates change. Confirm them with the temple trust or the state tourism office before you travel.';

export const TEMPLES: readonly Temple[] = [
  {
    slug: 'vaishno-devi',
    nameEn: 'Vaishno Devi Temple',
    nameHi: 'वैष्णो देवी मंदिर',
    state: 'Jammu and Kashmir',
    district: 'Reasi',
    place: 'Katra (Trikuta hills)',
    locationSummary: 'Cave shrine on the Trikuta hills, reached by a trek of roughly 12 to 13 km from the base town of Katra.',
    mainDeity: 'Mata Vaishno Devi, worshipped as three natural rock formations (pindis)',
    deityNote:
      'The sanctum holds three natural pindis that are identified with Mahakali, Mahalakshmi and Mahasaraswati. It is not a shrine to any single Navadurga form, although Navratri is its busiest season.',
    shaktiPeeth: 'disputed',
    history: [
      'Pilgrimage to the cave is old, and devotional tradition links it with the Devi who took the form of a young girl to help a devotee, Pandit Shridhar. These accounts are traditional and cannot be dated historically.',
      'Today the pilgrimage is managed by the Shri Mata Vaishno Devi Shrine Board, set up under a state law in 1986.',
    ],
    significance:
      'One of the most visited Hindu pilgrimages in India. Many devotees walk from Katra to the Bhawan, the main shrine complex, and continue to the Bhairon Ghati temple.',
    festivals: ['Chaitra Navratri', 'Sharad Navratri', 'Diwali season'],
    navratriNote:
      'Navratri brings the heaviest crowds. The shrine board arranges registration and darshan, so plan well ahead.',
    bestSeason: 'Year-round. Spring (March to May) and autumn (September to November) are generally pleasant; winter is cold with possible snowfall.',
    transport: {
      railway: 'Shri Mata Vaishno Devi Katra railway station',
      airport: 'Jammu Airport (the nearest major airport, roughly 50 km by road)',
      note: 'Registration before the trek is required.',
    },
    officialLink: { label: 'Shri Mata Vaishno Devi Shrine Board', url: 'https://www.maavaishnodevi.org' },
    mapsQuery: 'Mata Vaishno Devi Bhawan, Katra, Jammu and Kashmir',
    verificationNote: GENERAL_CAUTION,
    image: TEMPLE_IMAGES['vaishno-devi'],
  },
  {
    slug: 'kamakhya',
    nameEn: 'Kamakhya Temple',
    nameHi: 'कामाख्या मंदिर',
    state: 'Assam',
    district: 'Kamrup Metropolitan',
    place: 'Nilachal Hill, Guwahati',
    locationSummary: 'On Nilachal Hill in western Guwahati, overlooking the Brahmaputra.',
    mainDeity: 'Goddess Kamakhya',
    deityNote:
      'The sanctum has no sculpted idol; a natural rock cleft kept moist by a spring is worshipped as the Devi. It is a major Shakti Peeth and a centre of Tantric tradition. It is not dedicated to a single Navadurga form.',
    shaktiPeeth: 'yes',
    history: [
      'Tradition holds that this is the place where the yoni of Sati fell, which makes it one of the Shakti Peeths. The Kalika Purana and the Yogini Tantra praise the site.',
      'The present temple structure is generally dated to the 16th century, when the Koch king Nara Narayana is said to have rebuilt it (commonly given as 1565) after earlier damage.',
    ],
    significance:
      'A centre of Shakti worship in eastern India. The complex also houses shrines to the Dasa Mahavidyas, the ten wisdom goddesses.',
    festivals: ['Ambubachi Mela (June)', 'Durga Puja', 'Navratri', 'Manasa Puja'],
    navratriNote:
      'Durga Puja and Navratri are celebrated here with special rituals, and the temple receives many pilgrims in this period.',
    bestSeason: 'October to April is cooler and drier. The monsoon is wet and humid, though June sees large crowds for Ambubachi.',
    transport: {
      railway: 'Kamakhya Junction and Guwahati railway stations',
      airport: 'Lokpriya Gopinath Bordoloi International Airport, Guwahati',
    },
    officialLink: { label: 'Assam Tourism', url: 'https://assamtourism.gov.in' },
    mapsQuery: 'Kamakhya Temple, Nilachal Hill, Guwahati, Assam',
    verificationNote: GENERAL_CAUTION,
    image: TEMPLE_IMAGES['kamakhya'],
  },
  {
    slug: 'vindhyavasini',
    nameEn: 'Vindhyavasini Temple',
    nameHi: 'विंध्यवासिनी मंदिर',
    state: 'Uttar Pradesh',
    district: 'Mirzapur',
    place: 'Vindhyachal',
    locationSummary: 'In the town of Vindhyachal on the banks of the Ganga, near Mirzapur.',
    mainDeity: 'Goddess Vindhyavasini ("she who dwells in the Vindhya hills")',
    deityNote:
      'Vindhyavasini is associated with Yogamaya, the Devi who in the Bhagavata tradition slipped from Kamsa\'s hands at the birth of Krishna. Devotees visit three Devi shrines here (Vindhyavasini, Ashtabhuja and Kali Khoh) in a circuit known as the Trikon parikrama.',
    shaktiPeeth: 'disputed',
    history: [
      'The Devi is praised in Puranic literature as a dweller of the Vindhya range. Her status as a Shakti Peeth is accepted by many devotees but is not uniform across the lists that survive.',
      'The shrine has been a pilgrimage centre for centuries and is still a place of daily worship.',
    ],
    significance:
      'A major Devi pilgrimage of eastern Uttar Pradesh, close to Varanasi, and a popular stop for those following the Navratri tradition.',
    festivals: ['Chaitra Navratri fair', 'Sharad Navratri fair'],
    navratriNote:
      'Large fairs are held during both Navratris, and devotees queue from early morning for darshan.',
    bestSeason: 'October to March is the most comfortable. Navratri weeks are crowded.',
    transport: {
      railway: 'Vindhyachal railway station',
      airport: 'Lal Bahadur Shastri Airport, Varanasi (roughly 70 km by road)',
    },
    officialLink: { label: 'Uttar Pradesh Tourism', url: 'https://uptourism.gov.in' },
    mapsQuery: 'Vindhyavasini Temple, Vindhyachal, Mirzapur, Uttar Pradesh',
    verificationNote: GENERAL_CAUTION,
    image: TEMPLE_IMAGES['vindhyavasini'],
  },
  {
    slug: 'jwala-ji',
    nameEn: 'Jwala Ji Temple',
    nameHi: 'ज्वाला जी मंदिर',
    state: 'Himachal Pradesh',
    district: 'Kangra',
    place: 'Jwalamukhi',
    locationSummary: 'In the town of Jwalamukhi in the Kangra valley, in the foothills of the Dhauladhar range.',
    mainDeity: 'Goddess Jwalamukhi, worshipped as natural flames',
    deityNote:
      'No idol is worshipped. Several natural flames burning from fissures in the rock are revered as forms of the Devi. It is a Shakti Peeth (tradition says Sati\'s tongue fell here) and is not tied to one Navadurga form.',
    shaktiPeeth: 'yes',
    history: [
      'The flames are the centre of the shrine, and devotees regard them as eternal. Legend says the Mughal emperor Akbar tried to extinguish them and later offered a gold canopy; the story is part of local tradition and its details vary.',
      'The Pandavas are also said in local tradition to have visited the shrine.',
    ],
    significance:
      'One of the best-known Shakti Peeths of the north, notable because the Devi is worshipped as a living flame rather than as a statue.',
    festivals: ['Chaitra Navratri fair', 'Sharad Navratri fair'],
    navratriNote:
      'Two major fairs are held during Navratri, bringing pilgrims from across Himachal, Punjab and Haryana.',
    bestSeason: 'March to June and September to November. Summer afternoons can be hot in the valley.',
    transport: {
      railway: 'Jawalamukhi Road (Ranital) on the narrow-gauge line; Pathankot is the nearest major broad-gauge railhead',
      airport: 'Kangra (Gaggal) Airport, roughly 45 km away',
    },
    officialLink: { label: 'Himachal Pradesh Tourism', url: 'https://himachaltourism.gov.in' },
    mapsQuery: 'Jwala Ji Temple, Jwalamukhi, Kangra, Himachal Pradesh',
    verificationNote: GENERAL_CAUTION,
    image: TEMPLE_IMAGES['jwala-ji'],
  },
  {
    slug: 'naina-devi',
    nameEn: 'Naina Devi Temple',
    nameHi: 'नैना देवी मंदिर',
    state: 'Himachal Pradesh',
    district: 'Bilaspur',
    place: 'Naina Devi',
    locationSummary: 'On a hilltop in the Shivalik range, with views over the Gobind Sagar reservoir.',
    mainDeity: 'Goddess Naina Devi',
    deityNote:
      'Tradition says Sati\'s eyes fell here, which makes this a Shakti Peeth. Do not confuse it with the Naina Devi Temple in Nainital, Uttarakhand, which is a different shrine.',
    shaktiPeeth: 'yes',
    history: [
      'The hill shrine is an old Shakti pilgrimage. Local accounts connect its name to the "eyes" of the Devi. The exact age of the present structure is not firmly documented here.',
    ],
    significance:
      'A popular Shakti Peeth for devotees from Punjab, Haryana and Himachal Pradesh.',
    festivals: ['Sharad Navratri fair', 'Chaitra Navratri', 'Shravan Ashtami fair'],
    navratriNote:
      'The Navratri fairs draw very large crowds, and the approach roads and ropeway can be busy.',
    bestSeason: 'March to June and September to November.',
    transport: {
      railway: 'Anandpur Sahib railway station (Punjab) is the nearest major station',
      airport: 'Chandigarh International Airport',
    },
    officialLink: { label: 'Himachal Pradesh Tourism', url: 'https://himachaltourism.gov.in' },
    mapsQuery: 'Naina Devi Temple, Bilaspur, Himachal Pradesh',
    verificationNote: GENERAL_CAUTION,
    image: TEMPLE_IMAGES['naina-devi'],
  },
  {
    slug: 'mansa-devi',
    nameEn: 'Mansa Devi Temple',
    nameHi: 'मनसा देवी मंदिर',
    state: 'Uttarakhand',
    district: 'Haridwar',
    place: 'Bilwa Parvat, Haridwar',
    locationSummary: 'On Bilwa Parvat, a hill overlooking Haridwar and the Ganga.',
    mainDeity: 'Goddess Mansa Devi',
    deityNote:
      'Mansa Devi is a Shakti form who is believed to fulfil wishes ("manasa" means desire or intention). It is counted among the three Siddha Peeths of Haridwar, together with Chandi Devi and Maya Devi. It is not a Shakti Peeth in the strict sense and is not tied to one Navadurga form. A different Mansa Devi Temple stands in Panchkula, Haryana.',
    shaktiPeeth: 'no',
    history: [
      'Devotees tie sacred threads on the trees near the shrine as a symbol of a wish, and return to untie them when it is fulfilled.',
      'The exact age of the present temple is not firmly documented here.',
    ],
    significance:
      'A hill shrine that devotees reach on foot or by ropeway, often combined with a visit to the Ganga ghats and Chandi Devi.',
    festivals: ['Chaitra Navratri', 'Sharad Navratri', 'Kumbh and Ardh Kumbh periods'],
    navratriNote:
      'Navratri brings a large number of pilgrims, and the ropeway queues can be long.',
    bestSeason: 'October to March is pleasant. Summers are hot and the monsoon makes the climb slippery.',
    transport: {
      railway: 'Haridwar Junction',
      airport: 'Jolly Grant Airport, Dehradun (roughly 35 km by road)',
      note: 'A ropeway runs to the hilltop; check its current timings.',
    },
    officialLink: { label: 'Uttarakhand Tourism', url: 'https://uttarakhandtourism.gov.in' },
    mapsQuery: 'Mansa Devi Temple, Haridwar, Uttarakhand',
    verificationNote: GENERAL_CAUTION,
    image: TEMPLE_IMAGES['mansa-devi'],
  },
  {
    slug: 'kalighat',
    nameEn: 'Kalighat Kali Temple',
    nameHi: 'कालीघाट काली मंदिर',
    state: 'West Bengal',
    district: 'Kolkata',
    place: 'Kalighat, Kolkata',
    locationSummary: 'In the Kalighat area of south Kolkata, close to the old course of the Adi Ganga.',
    mainDeity: 'Goddess Kali (Dakshina Kali)',
    deityNote:
      'The main deity is Kali, not one of the Navadurga forms. It is a Shakti Peeth (tradition says Sati\'s toes fell here) and is closely tied to Bengal\'s Durga Puja and Kali Puja.',
    shaktiPeeth: 'yes',
    history: [
      'The site is regarded as very old in devotional tradition. The present temple building is generally dated to the early 19th century (commonly given as 1809).',
      'It remains an active temple where many families worship daily.',
    ],
    significance:
      'One of the most important Shakti shrines of eastern India and a prominent part of the religious life of Kolkata.',
    festivals: ['Durga Puja', 'Kali Puja (Diwali)', 'Navratri'],
    navratriNote:
      'The temple is busy during Durga Puja and Navratri. In Bengal the nine days are celebrated mainly as Durga Puja from Shashthi to Dashami.',
    bestSeason: 'November to February is the most comfortable time in Kolkata.',
    transport: {
      railway: 'Kalighat railway station (Kolkata Suburban Railway) and Kalighat metro station',
      airport: 'Netaji Subhas Chandra Bose International Airport, Kolkata',
    },
    officialLink: { label: 'West Bengal Tourism', url: 'https://wbtourism.gov.in' },
    mapsQuery: 'Kalighat Kali Temple, Kolkata, West Bengal',
    verificationNote: GENERAL_CAUTION,
    image: TEMPLE_IMAGES['kalighat'],
  },
  {
    slug: 'ambaji',
    nameEn: 'Ambaji Temple',
    nameHi: 'अंबाजी मंदिर',
    state: 'Gujarat',
    district: 'Banaskantha',
    place: 'Ambaji',
    locationSummary: 'In the town of Ambaji in the Aravalli hills, near the Gujarat-Rajasthan border.',
    mainDeity: 'Goddess Amba (Ambaji), worshipped through the Visa Yantra',
    deityNote:
      'The main shrine has no sculpted image; a sacred yantra (Visa Yantra) is the focus of worship. Ambaji is counted as a Shakti Peeth in tradition, although accounts differ on which part of Sati is associated with it. It is not tied to one Navadurga form.',
    shaktiPeeth: 'yes',
    history: [
      'The shrine is very old and is connected with the Shakti Peeth tradition. Details of its founding are traditional rather than firmly documented.',
      'It is managed by a temple trust.',
    ],
    significance:
      'The most important Devi shrine of Gujarat and a major pilgrimage on the route to and from Rajasthan.',
    festivals: ['Bhadarvi Poonam fair', 'Navratri', 'Garba celebrations'],
    navratriNote:
      'Gujarat\'s Navratri garba tradition is closely tied to the worship of Amba, and the shrine sees many visitors during the nine nights.',
    bestSeason: 'October to March.',
    transport: {
      railway: 'Abu Road railway station (about 20 km)',
      airport: 'Ahmedabad (roughly 180 km) or Udaipur are the nearest major airports',
    },
    officialLink: { label: 'Gujarat Tourism', url: 'https://www.gujarattourism.com' },
    mapsQuery: 'Ambaji Temple, Ambaji, Banaskantha, Gujarat',
    verificationNote: GENERAL_CAUTION,
    image: TEMPLE_IMAGES['ambaji'],
  },
  {
    slug: 'meenakshi',
    nameEn: 'Meenakshi Amman Temple',
    nameHi: 'मीनाक्षी अम्मन मंदिर',
    state: 'Tamil Nadu',
    district: 'Madurai',
    place: 'Madurai',
    locationSummary: 'In the old city of Madurai, on the south bank of the Vaigai river.',
    mainDeity: 'Goddess Meenakshi (a form of Parvati) with Sundareshwarar (Shiva)',
    deityNote:
      'This is a temple of Meenakshi, consort of Sundareshwarar. It is not one of the Navadurga shrines. Some regional lists include it among Shakti Peeths; others do not.',
    shaktiPeeth: 'disputed',
    history: [
      'Madurai has been a temple city for a very long time, and the temple appears in Tamil literary tradition. The present complex, with its tall gopurams, is largely from the Nayak period (16th to 17th centuries CE), with later additions and renovation.',
    ],
    significance:
      'A great example of Dravidian temple architecture, famous for its gopurams, the Hall of Thousand Pillars and its role in the life of the city.',
    festivals: ['Chithirai Festival (April to May)', 'Navaratri Golu', 'Thai and Aavani festivals'],
    navratriNote:
      'During Navaratri, many South Indian homes and the temple display Golu, a tiered arrangement of dolls. The temple also holds special alankarams.',
    bestSeason: 'October to March, when the weather is cooler.',
    transport: {
      railway: 'Madurai Junction',
      airport: 'Madurai Airport',
    },
    officialLink: { label: 'Tamil Nadu Tourism', url: 'https://www.tamilnadutourism.tn.gov.in' },
    mapsQuery: 'Meenakshi Amman Temple, Madurai, Tamil Nadu',
    verificationNote: GENERAL_CAUTION,
    image: TEMPLE_IMAGES['meenakshi'],
  },
];
