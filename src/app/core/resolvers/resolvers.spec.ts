import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RedirectCommand, RouterStateSnapshot, convertToParamMap, provideRouter } from '@angular/router';
import { Devi } from '../../models/devi.model';
import { Temple } from '../../models/temple.model';
import { deviResolver } from './devi.resolver';
import { templeResolver } from './temple.resolver';

function routeWith(slug: string | null): ActivatedRouteSnapshot {
  const params = slug === null ? {} : { slug };
  return { paramMap: convertToParamMap(params) } as unknown as ActivatedRouteSnapshot;
}

const state = {} as RouterStateSnapshot;

describe('route-based lookups', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('resolves the Devi named in the route', () => {
    const result = TestBed.runInInjectionContext(() => deviResolver(routeWith('chandraghanta'), state)) as Devi;
    expect(result.nameEn).toBe('Maa Chandraghanta');
  });

  it('redirects to not-found for an invalid Devi slug', () => {
    const result = TestBed.runInInjectionContext(() => deviResolver(routeWith('durga-ji'), state));
    expect(result).toBeInstanceOf(RedirectCommand);
    expect((result as RedirectCommand).redirectTo.toString()).toBe('/not-found');
  });

  it('redirects to not-found when the slug parameter is missing', () => {
    const result = TestBed.runInInjectionContext(() => deviResolver(routeWith(null), state));
    expect(result).toBeInstanceOf(RedirectCommand);
  });

  it('resolves a temple and redirects for an unknown one', () => {
    const found = TestBed.runInInjectionContext(() => templeResolver(routeWith('ambaji'), state)) as Temple;
    expect(found.state).toBe('Gujarat');

    const missing = TestBed.runInInjectionContext(() => templeResolver(routeWith('nowhere'), state));
    expect(missing).toBeInstanceOf(RedirectCommand);
  });
});
