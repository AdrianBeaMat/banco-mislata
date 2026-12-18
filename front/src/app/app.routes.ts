import { Routes } from '@angular/router';
import { cuentaRoutes } from './features/cuenta/paginas/cuenta.routes';
import { Inicio } from './features/inicio/paginas/inicio/inicio';
import { MainLayout } from './shared/common/main-layout/main-layout';

// Carga normal (eager): los componentes se importan arriba y se asignan con `component`.
export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'inicio' },
      { path: 'inicio', component: Inicio, title: 'Inicio | Banco Mislata' },
      { path: 'cuentas', children: cuentaRoutes },
      { path: '**', redirectTo: 'inicio' },
    ],
  },
];
