import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./shared/common/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'cuentas' },
      {
        path: 'cuentas',
        loadChildren: () =>
          import('./features/account/paginas/account.routes').then((m) => m.routes),
      },
    ],
  },
  { path: '**', redirectTo: 'cuentas' },
];
