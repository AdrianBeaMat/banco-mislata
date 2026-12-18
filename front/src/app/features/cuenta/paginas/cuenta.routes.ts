import { Routes } from '@angular/router';
import { CuentaDetalle } from './cuenta-detalle/cuenta-detalle';

// Carga normal (eager): el componente se importa arriba y se asigna con `component`.
// Pendiente: `cuenta-listado` aún no existe; la redirección demo `''` -> `'1'` se
// mantiene hasta que se implemente el listado de cuentas.
export const cuentaRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: '1' },
  { path: ':id', component: CuentaDetalle, title: 'Detalle de cuenta | Banco Mislata' },
];
