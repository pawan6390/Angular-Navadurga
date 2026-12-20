import { Injectable } from '@angular/core';
import { TEMPLES } from '../../data/temples.data';
import { Temple } from '../../models/temple.model';
import { matchesQuery } from '../utils/search';

export interface TempleFilter {
  query: string;
  /** Empty string means all states. */
  state: string;
  shaktiPeethOnly: boolean;
}

export const EMPTY_TEMPLE_FILTER: TempleFilter = { query: '', state: '', shaktiPeethOnly: false };

@Injectable({ providedIn: 'root' })
export class TempleService {
  private readonly templeList: readonly Temple[] = TEMPLES;

  getAll(): readonly Temple[] {
    return this.templeList;
  }

  getBySlug(slug: string): Temple | undefined {
    return this.templeList.find((temple) => temple.slug === slug.toLowerCase());
  }

  getFeatured(count = 4): readonly Temple[] {
    return this.templeList.slice(0, count);
  }

  getStates(): string[] {
    return [...new Set(this.templeList.map((temple) => temple.state))].sort((a, b) => a.localeCompare(b));
  }

  filter(criteria: TempleFilter): readonly Temple[] {
    return this.templeList.filter((temple) => {
      if (criteria.state && temple.state !== criteria.state) {
        return false;
      }
      if (criteria.shaktiPeethOnly && temple.shaktiPeeth !== 'yes') {
        return false;
      }
      return matchesQuery(criteria.query, [
        temple.nameEn,
        temple.nameHi,
        temple.place,
        temple.district,
        temple.state,
        temple.mainDeity,
      ]);
    });
  }

  /** Opens Google Maps directions to the place named in `mapsQuery`. No API key is needed for this URL form. */
  getDirectionsUrl(temple: Temple): string {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(temple.mapsQuery)}`;
  }
}
