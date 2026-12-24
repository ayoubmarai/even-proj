import { Routes } from '@angular/router';

import { Evenements } from './pages/evenements/evenements';
import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'evenements',
    pathMatch: 'full'
  },
  {
    path: 'evenements',
    component: Evenements
  },
  {
    path: 'evenements/:id',
    loadComponent: () =>
      import('./pages/evenement-detail/evenement-detail').then(m => m.EvenementDetail)
  },
  {
    path: 'evenements/:id/reserver',
    loadComponent: () =>
      import('./pages/evenement-reserver/evenement-reserver').then(m => m.EvenementReserver),
    canActivate: [authGuard]
  },
  {
    path: 'mes-reservations',
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations').then(m => m.MesReservations),
    canActivate: [authGuard]
  },
  {
    path: 'organisateur/nouveau',
    loadComponent: () =>
      import('./pages/organisateur-nouveau/organisateur-nouveau').then(m => m.OrganisateurNouveau),
    canActivate: [organisateurGuard]
  },
  {
    path: 'organisateur/:id/modifier',
    loadComponent: () =>
      import('./pages/organisateur-modifier/organisateur-modifier').then(m => m.OrganisateurModifier),
    canActivate: [organisateurGuard]
  },
  {
    path: 'connexion',
    loadComponent: () =>
      import('./pages/connexion/connexion').then(m => m.Connexion)
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/introuvable/introuvable').then(m => m.Introuvable)
  }
];