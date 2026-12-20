import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { NAVADURGA } from './data/navadurga.data';
import { TEMPLES } from './data/temples.data';

describe('routes', () => {
  let harness: RouterTestingHarness;
  let router: Router;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes, withComponentInputBinding())] });
    harness = await RouterTestingHarness.create();
    router = TestBed.inject(Router);
  });

  const textAfter = async (url: string): Promise<string> => {
    await harness.navigateByUrl(url);
    return (harness.routeNativeElement as HTMLElement).textContent ?? '';
  };

  it('renders the home page', async () => {
    expect(await textAfter('/')).toContain('Explore Devi');
  });

  it('renders every static page', async () => {
    expect(await textAfter('/devi')).toContain('The Nine Devi');
    expect(await textAfter('/temples')).toContain('Temples and Shakti Peeths');
    expect(await textAfter('/about-navratri')).toContain('What Navratri means');
    expect(await textAfter('/gallery')).toContain('Gallery');
    expect(await textAfter('/contact')).toContain('Feedback');
  });

  it('renders a detail page for each of the nine Devi', async () => {
    for (const devi of NAVADURGA) {
      const text = await textAfter(`/devi/${devi.slug}`);
      expect(text, devi.slug).toContain(devi.nameEn);
      expect(text, devi.slug).toContain('Back to All Devi');
    }
  });

  it('renders a detail page for each temple', async () => {
    for (const temple of TEMPLES) {
      const text = await textAfter(`/temples/${temple.slug}`);
      expect(text, temple.slug).toContain(temple.nameEn);
      expect(text, temple.slug).toContain('Get directions');
    }
  });

  it('shows previous and next links in the middle, but not a previous link on day 1', async () => {
    expect(await textAfter('/devi/katyayani')).toMatch(/Previous: Maa Skandamata[\s\S]*Next: Maa Kalaratri/);
    const first = await textAfter('/devi/shailputri');
    expect(first).not.toContain('Previous:');
    expect(first).toContain('Next: Maa Brahmacharini');
  });

  it('sends an unknown Devi, temple or path to the not-found page', async () => {
    expect(await textAfter('/devi/not-a-devi')).toContain('could not be found');
    expect(await textAfter('/temples/not-a-temple')).toContain('could not be found');
    expect(await textAfter('/some/random/path')).toContain('could not be found');
    expect(router.url).toContain('not-found');
  });
});
