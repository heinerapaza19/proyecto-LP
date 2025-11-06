import { Routes } from '@angular/router';
import { Inicio } from './layout/inicio/inicio';
import { Ventas } from './pages/ventas/ventas';
import { Productos } from './pages/productos/productos';

export const routes: Routes = [
  {
    path: '',
    component: Inicio,
    children: [
      { path: 'inicio', component: Ventas},
      { path: 'ventas', component: Ventas },
      { path: 'productos', component: Productos },
      { path: '', redirectTo: 'inicio', pathMatch: 'full' }
    ]
  }
];
