import { ImageAsset } from './image.model';

export type ShaktiPeethStatus = 'yes' | 'disputed' | 'no';

export interface TempleLink {
  label: string;
  url: string;
}

export interface TempleTransport {
  railway: string;
  airport: string;
  note?: string;
}

export interface Temple {
  slug: string;
  nameEn: string;
  nameHi: string;
  state: string;
  district: string;
  /** Town or hill the shrine stands on. */
  place: string;
  /** Only what is reliably known. A full postal address is deliberately not stored. */
  locationSummary: string;
  mainDeity: string;
  /** How this shrine relates to Navratri and Shakti worship, without claiming it belongs to one Navadurga form. */
  deityNote: string;
  shaktiPeeth: ShaktiPeethStatus;
  history: string[];
  significance: string;
  festivals: string[];
  navratriNote: string;
  bestSeason: string;
  transport: TempleTransport;
  /** Official or state-tourism page. Always check it is still live before you rely on it. */
  officialLink?: TempleLink;
  /** Text handed to Google Maps as the destination (name + town + state). */
  mapsQuery: string;
  /** Short caution shown on the detail page. */
  verificationNote: string;
  image: ImageAsset;
}
