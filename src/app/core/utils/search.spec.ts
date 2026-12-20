import { matchesQuery, normaliseText, parseDayQuery } from './search';

describe('search utils', () => {
  it('normalises case and surrounding spaces', () => {
    expect(normaliseText('  KaLaRatri ')).toBe('kalaratri');
  });

  it('matches everything for an empty query', () => {
    expect(matchesQuery('   ', ['anything'])).toBe(true);
  });

  it('requires every word of the query to be present', () => {
    expect(matchesQuery('kali temple', ['Kalighat Kali Temple', 'Kolkata'])).toBe(true);
    expect(matchesQuery('kali madurai', ['Kalighat Kali Temple', 'Kolkata'])).toBe(false);
  });

  it('ignores undefined fields', () => {
    expect(matchesQuery('abc', [undefined, 'abc'])).toBe(true);
  });

  it('matches Devanagari text', () => {
    expect(matchesQuery('कात्यायनी', ['कात्यायनी'])).toBe(true);
  });

  it('parses day queries', () => {
    expect(parseDayQuery('4')).toBe(4);
    expect(parseDayQuery('Day 7')).toBe(7);
    expect(parseDayQuery('day9')).toBe(9);
    expect(parseDayQuery('10')).toBeNull();
    expect(parseDayQuery('kushmanda')).toBeNull();
  });
});
