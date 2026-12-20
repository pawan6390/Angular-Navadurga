import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Devi } from '../../models/devi.model';
import { DeviService } from '../services/devi.service';

/** Looks up the Devi named in the `:slug` route parameter, or sends the visitor to the not-found page. */
export const deviResolver: ResolveFn<Devi> = (route) => {
  const devi = inject(DeviService).getBySlug(route.paramMap.get('slug') ?? '');
  return devi ?? new RedirectCommand(inject(Router).parseUrl('/not-found'), { skipLocationChange: true });
};
