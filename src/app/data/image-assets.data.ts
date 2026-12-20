import { ImageAsset } from '../models/image.model';
import { DeviSlug } from '../models/devi.model';

/**
 * Image references for the Navratri site.
 * These are Wikimedia Commons file redirects, so the browser needs an internet
 * connection to load them. Source pages are listed in IMAGE-SOURCES.md.
 * To make the project work offline, download each image under its listed
 * filename in public/images/ and change `src` to the local path.
 */
const commonsImage = (fileName: string): string =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=1000`;

const commonsCredit = (fileName: string) => ({
  author: 'See Wikimedia Commons file page',
  source: 'Wikimedia Commons',
  license: 'Check the linked file page for the applicable licence and attribution terms.',
  url: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileName).replace(/%20/g, '_')}`,
});

export const HERO_IMAGE: ImageAsset = {
  src: commonsImage('Maa durgaa.jpg'),
  alt: 'Devotional image of Maa Durga',
  credit: commonsCredit('Maa durgaa.jpg'),
};

export const DEVI_IMAGES: Record<DeviSlug, ImageAsset> = {
  shailputri: {
    src: commonsImage('Shailaputri Sanghasri 2010 Arnab Dutta.JPG'),
    alt: 'Maa Shailputri, the first form of Navadurga',
    credit: commonsCredit('Shailaputri Sanghasri 2010 Arnab Dutta.JPG'),
  },
  brahmacharini: {
    src: commonsImage('Brahmacharini.jpg'),
    alt: 'Maa Brahmacharini, the second form of Navadurga',
    credit: commonsCredit('Brahmacharini.jpg'),
  },
  chandraghanta: {
    src: commonsImage('Chandraghanta.PNG'),
    alt: 'Maa Chandraghanta, the third form of Navadurga',
    credit: commonsCredit('Chandraghanta.PNG'),
  },
  kushmanda: {
    src: commonsImage('Kushmanda Sanghasri 2010 Arnab Dutta.JPG'),
    alt: 'Maa Kushmanda, the fourth form of Navadurga',
    credit: commonsCredit('Kushmanda Sanghasri 2010 Arnab Dutta.JPG'),
  },
  skandamata: {
    src: commonsImage('Skandamata Sanghasri 2010 Arnab Dutta.JPG'),
    alt: 'Maa Skandamata, the fifth form of Navadurga',
    credit: commonsCredit('Skandamata Sanghasri 2010 Arnab Dutta.JPG'),
  },
  katyayani: {
    src: commonsImage('Katyayani Sanghasri 2010 Arnab Dutta.JPG'),
    alt: 'Maa Katyayani, the sixth form of Navadurga',
    credit: commonsCredit('Katyayani Sanghasri 2010 Arnab Dutta.JPG'),
  },
  kalaratri: {
    src: commonsImage('Kalratri Sanghasri 2010 Arnab Dutta.JPG'),
    alt: 'Maa Kalaratri, the seventh form of Navadurga',
    credit: commonsCredit('Kalratri Sanghasri 2010 Arnab Dutta.JPG'),
  },
  mahagauri: {
    src: commonsImage('Mahagauri Sanghasri 2010 Arnab Dutta.JPG'),
    alt: 'Maa Mahagauri, the eighth form of Navadurga',
    credit: commonsCredit('Mahagauri Sanghasri 2010 Arnab Dutta.JPG'),
  },
  siddhidatri: {
    src: commonsImage('Siddhidatri Sanghasri 2010 Arnab Dutta.JPG'),
    alt: 'Maa Siddhidatri, the ninth form of Navadurga',
    credit: commonsCredit('Siddhidatri Sanghasri 2010 Arnab Dutta.JPG'),
  },
};

export const TEMPLE_IMAGES: Record<string, ImageAsset> = {
  'vaishno-devi': {
    src: commonsImage('Vaishno Devi temple in katra.jpg'),
    alt: 'Photograph of Vaishno Devi Temple near Katra',
    credit: commonsCredit('Vaishno Devi temple in katra.jpg'),
  },
  kamakhya: {
    src: commonsImage('Kamakhya Temple Guwahati.jpg'),
    alt: 'Photograph of Kamakhya Temple in Guwahati, Assam',
    credit: commonsCredit('Kamakhya Temple Guwahati.jpg'),
  },
  vindhyavasini: {
    src: commonsImage('Maa Vindhyavasini temple, Vindhyachal.jpg'),
    alt: 'Photograph of Maa Vindhyavasini Temple at Vindhyachal',
    credit: commonsCredit('Maa Vindhyavasini temple, Vindhyachal.jpg'),
  },
  'jwala-ji': {
    src: commonsImage("Photograph of the Jwala Ji Mandir in Kangra district, taken by Dhanna Singh Chahal 'Patialvi', 1933.jpg"),
    alt: 'Historical photograph of Jwala Ji Mandir in Kangra district',
    credit: commonsCredit("Photograph of the Jwala Ji Mandir in Kangra district, taken by Dhanna Singh Chahal 'Patialvi', 1933.jpg"),
  },
  'naina-devi': {
    src: commonsImage("Photograph of the Naina Devi temple of Bilaspur, taken by Dhanna Singh Chahal 'Patialvi', 1934.jpg"),
    alt: 'Historical photograph of Naina Devi Temple in Bilaspur district',
    credit: commonsCredit("Photograph of the Naina Devi temple of Bilaspur, taken by Dhanna Singh Chahal 'Patialvi', 1934.jpg"),
  },
  'mansa-devi': {
    src: commonsImage('Mansa Devi Temple, Haridwar.JPG'),
    alt: 'Photograph of Mansa Devi Temple and the ropeway in Haridwar',
    credit: commonsCredit('Mansa Devi Temple, Haridwar.JPG'),
  },
  kalighat: {
    src: commonsImage('Kalighat Kali Temple @kolkata.jpg'),
    alt: 'Photograph of Kalighat Kali Temple in Kolkata',
    credit: commonsCredit('Kalighat Kali Temple @kolkata.jpg'),
  },
  ambaji: {
    src: commonsImage('Ambaji temple.jpg'),
    alt: 'Photograph of Ambaji Temple in Gujarat',
    credit: commonsCredit('Ambaji temple.jpg'),
  },
  meenakshi: {
    src: commonsImage('Meenakshi Amman Temple, Madurai.jpg'),
    alt: 'Photograph of Meenakshi Amman Temple in Madurai',
    credit: commonsCredit('Meenakshi Amman Temple, Madurai.jpg'),
  },
};
