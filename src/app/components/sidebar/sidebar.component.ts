import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FlatTreeControl } from '@angular/cdk/tree';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import {
  MatTreeFlatDataSource,
  MatTreeFlattener,
  MatTreeModule,
} from '@angular/material/tree';
import { AuthService } from '../../services/auth.service';

interface PageNode {
  name: string;
  icon: string;
  path: string;
  children?: PageNode[];
}

const TREE_DATA: PageNode[] = [
  {
    name: 'Inicio',
    path: 'inicio',
    icon: 'home',
  },
  {
    name: 'Mantenimiento',
    path: '',
    icon: 'manage_accounts',
    children: [
      {
        name: 'Áreas',
        path: 'mantenimiento/area',
        icon: 'apartment',
      },
      {
        name: 'Rol',
        path: 'mantenimiento/rol',
        icon: 'apartment',
      },
      {
        name: 'Usuarios',
        path: 'mantenimiento/usuarios',
        icon: 'people',
      },
    ],
  },
  {
    name: 'Gestionar Actas',
    path: '',
    icon: 'description',
    children: [
      {
        name: 'Actas',
        path: 'gestionar-actas/actas',
        icon: 'description',
      },
      {
        name: 'Historial',
        path: 'gestionar-actas/historial',
        icon: 'history',
      },
    ],
  },
];

interface FlatNode {
  expandable: boolean;
  name: string;
  icon: string;
  path: string;
  level: number;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    MatTreeModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    RouterModule,
    MatButtonModule,
    MatTooltipModule,
  ],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  userLogged: any = JSON.parse(localStorage.getItem('user') || '{}');

  private _transformer = (node: PageNode, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.name,
      icon: node.icon,
      path: node.path,
      level: level,
    };
  };

  treeControl = new FlatTreeControl<FlatNode>(
    (node) => node.level,
    (node) => node.expandable
  );

  treeFlattener = new MatTreeFlattener(
    this._transformer,
    (node) => node.level,
    (node) => node.expandable,
    (node) => node.children
  );

  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

  constructor(private authService: AuthService) {
    this.dataSource.data = TREE_DATA;
  }

  logout() {
    this.authService.logout();
  }

  hasChild = (_: number, node: FlatNode) => node.expandable;
}
