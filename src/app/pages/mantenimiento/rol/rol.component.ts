import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { HandleRolComponent } from './handle-rol/handle-rol.component';
import { SnackBarComponent } from '../../../components/snack-bar/snack-bar.component';

// Interface
import { DatumRol, RolResponse } from '../../../interfaces/rol';

// Service
import { RolService } from '../../../services/rol.service';
import { RefreshDataService } from '../../../services/refresh-data.service';

// Angular Material
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-rol',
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
  templateUrl: './rol.component.html',
  styleUrl: './rol.component.css'
})
export class RolComponent {
  displayedColumns: string[] = [
    'id',
    'nombre',
    'descripcion',
    'estado',
    'acciones',
  ];
  dataSource = new MatTableDataSource<DatumRol>();
  loading: boolean = true;
  total = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    public dialog: MatDialog,
    private rolServices: RolService,
    private snackBar: MatSnackBar,
    private refreshDataService: RefreshDataService
  ) {
    this.refreshDataService.getRefreshData().subscribe(() => {
      this.getRols();
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  getRols() {
    this.rolServices.getRol().subscribe({
      next: (data: RolResponse) => {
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

  openDialog(action: string, rol?: DatumRol): void {
    const dialogRef = this.dialog.open(HandleRolComponent, {
      data: {
        rol: rol,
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
