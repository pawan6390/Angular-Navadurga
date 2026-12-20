import { ImageAsset } from './image.model';

export type DeviSlug =
  | 'shailputri'
  | 'brahmacharini'
  | 'chandraghanta'
  | 'kushmanda'
  | 'skandamata'
  | 'katyayani'
  | 'kalaratri'
  | 'mahagauri'
  | 'siddhidatri';

export type NavratriDay = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface DayColour {
  name: string;
  hex: string;
  /** Readable text colour when written on top of `hex`. */
  onColour: string;
}

export interface Mantra {
  devanagari: string;
  transliteration: string;
  meaningEn: string;
  meaningHi: string;
}

export interface DeviTempleRef {
  name: string;
  location: string;
  note: string;
}

export interface Devi {
  slug: DeviSlug;
  day: NavratriDay;
  nameHi: string;
  nameEn: string;
  tagline: string;
  meaningEn: string;
  meaningHi: string;
  dayColour: DayColour;
  /** One or two lines for cards. */
  summary: string;
  introEn: string;
  introHi: string;
  significance: string[];
  story: string[];
  appearance: string;
  arms: string;
  weapons: string[];
  symbols: string[];
  vehicle: string;
  mantra: Mantra;
  offerings: string[];
  worship: string[];
  daySignificance: string;
  temples: DeviTempleRef[];
  image: ImageAsset;
}
