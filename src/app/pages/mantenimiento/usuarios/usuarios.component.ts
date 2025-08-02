import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { HandleUsuarioComponent } from './handle-usuario/handle-usuario.component';
import { SnackBarComponent } from '../../../components/snack-bar/snack-bar.component';

//Interface
import { DatumUser, UserResponse } from '../../../interfaces/usuario';

// Angular Material
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';

//Service
import { UserService } from '../../../services/user.service';
import { RefreshDataService } from '../../../services/refresh-data.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatMenuModule,
  ],
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css',
})
export class UsuariosComponent {
  displayedColumns: string[] = [
    'id',
    'nombres',
    'email',
    'telefono',
    'rol_id',
    'area_id',
    'subarea_id',
    'estado',
    'acciones',
  ];

  dataSource = new MatTableDataSource<DatumUser>();
  loading: boolean = true;
  total = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  constructor(
    public dialog: MatDialog,
    private userServices: UserService,
    private snackBar: MatSnackBar,
    private refreshDataService: RefreshDataService
  ) {
    this.refreshDataService.getRefreshData().subscribe(() => {
      this.getUser();
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  getUser() {
    this.userServices.getUser().subscribe({
      next: (data: UserResponse) => {
        this.dataSource.data = data.data;
        this.total = data.data.length;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.openSnackBar('HUBO UN ERROR AL OBTENER LOS DATOS', 'error');
      },
    });
  }

  openDialog(action: string, user?: DatumUser): void {
    const dialogRef = this.dialog.open(HandleUsuarioComponent, {
      data: {
        user: user,
        action: action,
      },
    });

    dialogRef.afterClosed().subscribe((status) => {
      if (!status) {
        this.openSnackBar('NO SE REALIZÓ NINGUNA ACCIÓN', 'restart_alt');
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  openSnackBar(message: string, icon: string) {
    this.snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: {
        message: message,
        icon: icon,
      },
    });
  }
}
