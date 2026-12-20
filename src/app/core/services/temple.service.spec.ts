import { TestBed } from '@angular/core/testing';
import { EMPTY_TEMPLE_FILTER, TempleService } from './temple.service';

describe('TempleService', () => {
  let service: TempleService;

  beforeEach(() => {
    service = TestBed.inject(TempleService);
  });

  it('lists the nine required temples', () => {
    const slugs = service.getAll().map((t) => t.slug);
    expect(slugs).toEqual([
      'vaishno-devi',
      'kamakhya',
      'vindhyavasini',
      'jwala-ji',
      'naina-devi',
      'mansa-devi',
      'kalighat',
      'ambaji',
      'meenakshi',
    ]);
  });

  it('finds a temple by slug and returns undefined for an unknown one', () => {
    expect(service.getBySlug('kamakhya')?.state).toBe('Assam');
    expect(service.getBySlug('unknown')).toBeUndefined();
  });

  it('returns a sorted list of distinct states', () => {
    const states = service.getStates();
    expect(states).toEqual([...states].sort((a, b) => a.localeCompare(b)));
    expect(new Set(states).size).toBe(states.length);
    expect(states).toContain('Himachal Pradesh');
  });

  describe('filter', () => {
    it('returns every temple with the empty filter', () => {
      expect(service.filter(EMPTY_TEMPLE_FILTER)).toHaveLength(service.getAll().length);
    });

    it('filters by search text across name, place and state', () => {
      expect(service.filter({ ...EMPTY_TEMPLE_FILTER, query: 'madurai' }).map((t) => t.slug)).toEqual(['meenakshi']);
      expect(service.filter({ ...EMPTY_TEMPLE_FILTER, query: 'kolkata' }).map((t) => t.slug)).toEqual(['kalighat']);
    });

    it('filters by state', () => {
      const result = service.filter({ ...EMPTY_TEMPLE_FILTER, state: 'Himachal Pradesh' });
      expect(result.map((t) => t.slug).sort()).toEqual(['jwala-ji', 'naina-devi']);
    });

    it('filters to Shakti Peeths only', () => {
      const result = service.filter({ ...EMPTY_TEMPLE_FILTER, shaktiPeethOnly: true });
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((t) => t.shaktiPeeth === 'yes')).toBe(true);
      expect(result.map((t) => t.slug)).not.toContain('meenakshi');
    });

    it('combines filters', () => {
      const result = service.filter({ query: 'devi', state: 'Himachal Pradesh', shaktiPeethOnly: true });
      expect(result.map((t) => t.slug).sort()).toEqual(['naina-devi']);
    });

    it('returns an empty list when nothing matches', () => {
      expect(service.filter({ ...EMPTY_TEMPLE_FILTER, query: 'atlantis' })).toEqual([]);
    });
  });

  it('builds an encoded Google Maps directions link', () => {
    const temple = service.getBySlug('vaishno-devi');
    expect(temple).toBeDefined();
    const url = service.getDirectionsUrl(temple!);
    expect(url.startsWith('https://www.google.com/maps/dir/?api=1&destination=')).toBe(true);
    expect(url).toContain(encodeURIComponent('Katra'));
    expect(url).not.toContain(' ');
  });
});
