import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-gaurd-guard';


export const routes: Routes = [
  { path: '', redirectTo: 'public', pathMatch: 'full' },

  // 1. Rota Eager
  {
    path: 'public',
    loadComponent: () => import('./public/public').then(c => c.PublicComponent)
  },

  // 2. Rota LAZY LOADED e Protegida (com Rotas Filhas)
  {
    path: 'admin',
    canActivate: [authGuard],
    loadChildren: () => import('./admin/admin.routes').then(m => m.admin_routes)

  },

  { path: '**', redirectTo: 'public' },
];
