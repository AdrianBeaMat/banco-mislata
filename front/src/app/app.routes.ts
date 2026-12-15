import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./shared/common/main-layout/main-layout').then((modulo) => modulo.MainLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'inicio' },
      {
        path: 'inicio',
        loadComponent: () =>
          import('./features/inicio/paginas/inicio/inicio').then((modulo) => modulo.Inicio),
      },
      {
        path: 'cuentas',
        loadChildren: () =>
          import('./features/cuenta/paginas/cuenta.routes').then((modulo) => modulo.cuentaRoutes),
      },
      { path: '**', redirectTo: 'inicio' },
    ],
  },
];
