// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./pages/home/home-module').then((m) => m.HomeModule),
  },
  {
    path: 'destinos',
    loadChildren: () =>
      import('./pages/destinos/destinos-module').then((m) => m.DestinosModule),
  },
  {
    path: 'about',
    loadChildren: () =>
      import('./pages/about/about-module').then((m) => m.AboutModule),
  },
  {
    path: 'faropass',
    loadChildren: () =>
      import('./pages/faropass/faropass-module').then((m) => m.FaropassModule),
  },
  {
    path: 'aliados',
    loadChildren: () =>
      import('./pages/aliados/aliados-module').then((m) => m.AliadosModule),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
