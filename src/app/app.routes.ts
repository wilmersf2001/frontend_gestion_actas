import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { InicioComponent } from './pages/inicio/inicio.component';
import { AreasComponent } from './pages/mantenimiento/areas/areas.component';
import { UsuariosComponent } from './pages/mantenimiento/usuarios/usuarios.component';
import { ActasComponent } from './pages/gestionar-actas/actas/actas.component';
import { CrearActaComponent } from './pages/gestionar-actas/actas/crear-acta/crear-acta.component';
import { ListarActasComponent } from './pages/gestionar-actas/actas/listar-actas/listar-actas.component';
import { HistorialComponent } from './pages/gestionar-actas/historial/historial.component';
import { RolComponent } from './pages/mantenimiento/rol/rol.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
    children: [
      { path: 'inicio', title: 'Inicio', component: InicioComponent },
      {
        path: 'mantenimiento',
        title: 'Mantenimiento',
        children: [
          {
            path: 'area',
            title: 'Áreas',
            component: AreasComponent,
          },
          {
            path: 'rol',
            title: 'Roles',
            component: RolComponent,
          },
          {
            path: 'usuarios',
            title: 'Usuarios',
            component: UsuariosComponent,
          },
        ],
      },
      {
        path: 'gestionar-actas',
        title: 'Gestionar Actas',
        children: [
          {
            path: 'actas',
            title: 'Actas',
            component: ActasComponent,
            children: [
              {
                path: 'listar-actas',
                title: 'Listar Actas',
                component: ListarActasComponent,
              },
              {
                path: 'crear-acta',
                title: 'Crear Acta',
                component: CrearActaComponent,
              },
              { path: '', pathMatch: 'full', redirectTo: 'listar-actas' },
              { path: '**', pathMatch: 'full', redirectTo: 'listar-actas' },
            ],
          },
          {
            path: 'historial',
            title: 'Historial',
            component: HistorialComponent,
          },
        ],
      },
      { path: '', pathMatch: 'full', redirectTo: 'inicio' },
      { path: '**', pathMatch: 'full', redirectTo: 'inicio' },
    ],
  },
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '**', pathMatch: 'full', redirectTo: 'login' },
];
