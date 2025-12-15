import { Routes } from "@angular/router";
import { Admin } from "./admin";

export const admin_routes: Routes = [
  {
    path: '',
    component: Admin,
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard)
      }
    ]
  }
]
