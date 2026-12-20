import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Temple } from '../../models/temple.model';
import { TempleService } from '../services/temple.service';

export const templeResolver: ResolveFn<Temple> = (route) => {
  const temple = inject(TempleService).getBySlug(route.paramMap.get('slug') ?? '');
  return temple ?? new RedirectCommand(inject(Router).parseUrl('/not-found'), { skipLocationChange: true });
};
