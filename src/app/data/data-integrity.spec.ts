import { NAVADURGA } from './navadurga.data';
import { TEMPLES } from './temples.data';

describe('static data', () => {
  it('has unique, complete records for all nine Devi', () => {
    expect(NAVADURGA).toHaveLength(9);
    expect(new Set(NAVADURGA.map((d) => d.slug)).size).toBe(9);
    expect(new Set(NAVADURGA.map((d) => d.day)).size).toBe(9);

    for (const devi of NAVADURGA) {
      expect(devi.nameHi.length, devi.slug).toBeGreaterThan(0);
      expect(devi.introEn.length, devi.slug).toBeGreaterThan(80);
      expect(devi.story.length, devi.slug).toBeGreaterThan(0);
      expect(devi.mantra.devanagari, devi.slug).toMatch(/[\u0900-\u097F]/);
      expect(devi.temples.length, devi.slug).toBeGreaterThan(0);
      expect(devi.image.alt.length, devi.slug).toBeGreaterThan(10);
    }
  });

  it('gives every Devi a different image path', () => {
    const paths = NAVADURGA.map((d) => d.image.src);
    expect(new Set(paths).size).toBe(9);
  });

  it('has unique temples with maps queries, alt text and https links only', () => {
    expect(new Set(TEMPLES.map((t) => t.slug)).size).toBe(TEMPLES.length);
    expect(new Set(TEMPLES.map((t) => t.image.src)).size).toBe(TEMPLES.length);

    for (const temple of TEMPLES) {
      expect(temple.mapsQuery.length, temple.slug).toBeGreaterThan(5);
      expect(temple.image.alt.length, temple.slug).toBeGreaterThan(10);
      if (temple.officialLink) {
        expect(temple.officialLink.url, temple.slug).toMatch(/^https:\/\//);
      }
    }
  });

  it('provides source metadata for each remote image', () => {
    const images = [...NAVADURGA.map((d) => d.image), ...TEMPLES.map((t) => t.image)];
    for (const image of images) {
      expect(image.src).toMatch(/^https:\/\/commons\.wikimedia\.org\//);
      expect(image.credit?.url).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(image.credit?.source).toBe('Wikimedia Commons');
    }
  });
});
