import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./account-listado/account-listado').then((m) => m.AccountListado),
  },
  // Antes que :id, que si no se quedaría con /cuentas/nueva
  {
    path: 'nueva',
    loadComponent: () =>
      import('./account-formulario/account-formulario').then((m) => m.AccountFormulario),
  },
  {
    path: ':id',
    loadComponent: () => import('./account-detalle/account-detalle').then((m) => m.AccountDetalle),
  },
  {
    path: ':id/editar',
    loadComponent: () =>
      import('./account-formulario/account-formulario').then((m) => m.AccountFormulario),
  },
];
