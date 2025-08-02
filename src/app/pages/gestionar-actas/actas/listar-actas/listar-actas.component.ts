import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

import { ActaResponse } from '../../../../interfaces/actas';
import { RefreshDataService } from '../../../../services/refresh-data.service';
import { ActaService } from '../../../../services/acta.service';
import { SnackBarComponent } from '../../../../components/snack-bar/snack-bar.component';
import { AlertComponent } from '../../../../components/alert/alert.component';

@Component({
  selector: 'app-listar-actas',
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
    MatChipsModule,
    MatMenuModule,
    AlertComponent,
  ],
  templateUrl: './listar-actas.component.html',
  styleUrl: './listar-actas.component.css',
})
export class ListarActasComponent {
  displayedColumns: string[] = [
    'id',
    'titulo',
    'rol_convocante_id',
    'fecha_hora_creacion',
    'participantes_ids',
    'compromiso',
    'fecha_inicio',
    'fecha_fin',
    'responsable_id',
    'seguimiento_id',
    'estado',
    'acciones',
  ];
  dataSource = new MatTableDataSource<any>();
  loading: boolean = true;
  total = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    public dialog: MatDialog,
    private actaServices: ActaService,
    private snackBar: MatSnackBar,
    private refreshDataService: RefreshDataService,
    private route: Router
  ) {
    this.refreshDataService.getRefreshData().subscribe(() => {
      this.getActas();
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  getActas() {
    this.actaServices.getActas().subscribe({
      next: (data: ActaResponse) => {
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

  /* openDialog(action: string, area?: DatumArea): void {
    const dialogRef = this.dialog.open(HandleAreaComponent, {
      data: {
        area: area,
        action: action,
      },
    });

    dialogRef.afterClosed().subscribe((status) => {
      if (!status) {
        this.openSnackBar('NO SE REALIZÓ NINGUNA ACCIÓN', 'restart_alt');
      }
    });
  } */

  createActa() {
    this.route.navigate(['/home/gestionar-actas/actas/crear-acta']);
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
