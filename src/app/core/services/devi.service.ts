import { Injectable } from '@angular/core';
import { NAVADURGA } from '../../data/navadurga.data';
import { Devi, NavratriDay } from '../../models/devi.model';
import { matchesQuery, parseDayQuery } from '../utils/search';

export interface DeviNeighbours {
  previous: Devi | null;
  next: Devi | null;
}

@Injectable({ providedIn: 'root' })
export class DeviService {
  private readonly deviList: readonly Devi[] = [...NAVADURGA].sort((a, b) => a.day - b.day);

  getAll(): readonly Devi[] {
    return this.deviList;
  }

  getBySlug(slug: string): Devi | undefined {
    return this.deviList.find((devi) => devi.slug === slug.toLowerCase());
  }

  getByDay(day: NavratriDay): Devi | undefined {
    return this.deviList.find((devi) => devi.day === day);
  }

  /** The first Devi has no previous and the ninth has no next, so the pages do not loop around. */
  getNeighbours(slug: string): DeviNeighbours {
    const index = this.deviList.findIndex((devi) => devi.slug === slug);
    if (index === -1) {
      return { previous: null, next: null };
    }
    return {
      previous: this.deviList[index - 1] ?? null,
      next: this.deviList[index + 1] ?? null,
    };
  }

  /** Searches names (English and Hindi), taglines and name meanings, or a day such as "4" or "day 4". */
  search(query: string): readonly Devi[] {
    const day = parseDayQuery(query);
    if (day !== null) {
      return this.deviList.filter((devi) => devi.day === day);
    }
    return this.deviList.filter((devi) =>
      matchesQuery(query, [devi.nameEn, devi.nameHi, devi.slug, devi.tagline, devi.meaningEn, devi.dayColour.name]),
    );
  }
}
