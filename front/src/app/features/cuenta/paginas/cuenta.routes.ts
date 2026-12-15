import { Routes } from '@angular/router';

export const cuentaRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: '1' },
  {
    path: ':id',
    loadComponent: () =>
      import('./cuenta-detalle/cuenta-detalle').then((modulo) => modulo.CuentaDetalle),
  },
];
