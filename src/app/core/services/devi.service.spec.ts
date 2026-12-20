import { TestBed } from '@angular/core/testing';
import { DeviService } from './devi.service';

describe('DeviService', () => {
  let service: DeviService;

  beforeEach(() => {
    service = TestBed.inject(DeviService);
  });

  it('returns all nine Devi in Navratri order', () => {
    const all = service.getAll();
    expect(all).toHaveLength(9);
    expect(all.map((d) => d.day)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('finds a Devi by slug, ignoring case', () => {
    expect(service.getBySlug('kalaratri')?.nameEn).toBe('Maa Kalaratri');
    expect(service.getBySlug('KALARATRI')?.day).toBe(7);
  });

  it('returns undefined for an unknown slug', () => {
    expect(service.getBySlug('not-a-devi')).toBeUndefined();
    expect(service.getBySlug('')).toBeUndefined();
  });

  it('finds a Devi by day', () => {
    expect(service.getByDay(9)?.slug).toBe('siddhidatri');
  });

  describe('getNeighbours', () => {
    it('has no previous Devi for the first day', () => {
      const { previous, next } = service.getNeighbours('shailputri');
      expect(previous).toBeNull();
      expect(next?.slug).toBe('brahmacharini');
    });

    it('has both neighbours in the middle', () => {
      const { previous, next } = service.getNeighbours('kushmanda');
      expect(previous?.slug).toBe('chandraghanta');
      expect(next?.slug).toBe('skandamata');
    });

    it('has no next Devi for the last day', () => {
      const { previous, next } = service.getNeighbours('siddhidatri');
      expect(previous?.slug).toBe('mahagauri');
      expect(next).toBeNull();
    });

    it('returns no neighbours for an unknown slug', () => {
      expect(service.getNeighbours('nope')).toEqual({ previous: null, next: null });
    });
  });

  describe('search', () => {
    it('returns everything for an empty query', () => {
      expect(service.search('')).toHaveLength(9);
    });

    it('finds by English name, case-insensitively', () => {
      expect(service.search('MAHAGAURI').map((d) => d.slug)).toEqual(['mahagauri']);
    });

    it('finds by Hindi name', () => {
      expect(service.search('स्कंदमाता').map((d) => d.slug)).toEqual(['skandamata']);
    });

    it('finds by day number', () => {
      expect(service.search('4').map((d) => d.slug)).toEqual(['kushmanda']);
      expect(service.search('day 2').map((d) => d.slug)).toEqual(['brahmacharini']);
    });

    it('returns an empty list when nothing matches', () => {
      expect(service.search('zzzz')).toEqual([]);
    });
  });
});
