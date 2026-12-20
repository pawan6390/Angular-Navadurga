import { Routes } from '@angular/router';
import { deviResolver } from './core/resolvers/devi.resolver';
import { templeResolver } from './core/resolvers/temple.resolver';

const SITE = 'Navadurga';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: `${SITE} | Nine forms of Maa Durga`,
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'devi',
    title: `All nine Devi | ${SITE}`,
    loadComponent: () => import('./pages/devi-list/devi-list').then((m) => m.DeviList),
  },
  {
    path: 'devi/:slug',
    resolve: { devi: deviResolver },
    loadComponent: () => import('./pages/devi-detail/devi-detail').then((m) => m.DeviDetail),
  },
  {
    path: 'temples',
    title: `Temples and Shakti Peeths | ${SITE}`,
    loadComponent: () => import('./pages/temples/temples').then((m) => m.Temples),
  },
  {
    path: 'temples/:slug',
    resolve: { temple: templeResolver },
    loadComponent: () => import('./pages/temple-detail/temple-detail').then((m) => m.TempleDetail),
  },
  {
    path: 'about-navratri',
    title: `About Navratri | ${SITE}`,
    loadComponent: () => import('./pages/about-navratri/about-navratri').then((m) => m.AboutNavratri),
  },
  {
    path: 'gallery',
    title: `Gallery | ${SITE}`,
    loadComponent: () => import('./pages/gallery/gallery').then((m) => m.Gallery),
  },
  {
    path: 'contact',
    title: `Feedback | ${SITE}`,
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'not-found',
    title: `Page not found | ${SITE}`,
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
  { path: '**', redirectTo: 'not-found' },
];
