import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs';

import {
  DatumArea,
  SubareaResponse,
  AreaResponse,
} from '../../../interfaces/area';
import { AreaService } from '../../../services/area.service';
import { RefreshDataService } from '../../../services/refresh-data.service';
import { AlertComponent } from '../../../components/alert/alert.component';
import { HandleAreaComponent } from './handle-area/handle-area.component';
import { SnackBarComponent } from '../../../components/snack-bar/snack-bar.component';

@Component({
  selector: 'app-areas',
  standalone: true,
  imports: [
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatPaginatorModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatExpansionModule,
    MatListModule,
    MatMenuModule,
    AlertComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './areas.component.html',
  styleUrl: './areas.component.css',
})
export class AreasComponent {
  displayedColumns: string[] = [
    'id',
    'nombres',
    'descripcion',
    'estado',
    'acciones',
  ];
  step = 0;
  totalDataAreas = 0;
  loadingAreas: boolean = true;
  totalSubareas = 0;
  loadingSubareas: boolean = true;
  dataSource = new MatTableDataSource<any>();
  isSelectedArea: boolean = false;
  areaSeleccionada: DatumArea = {} as DatumArea;
  searchControl: FormControl = new FormControl();
  isSearching: boolean = false;
  firstLevelArea: number = 0;
  lastLevelArea: number = 0;
  userLogged: any = JSON.parse(localStorage.getItem('user') || '{}');

  data_areas: DatumArea[][] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    public dialog: MatDialog,
    private snackBar: MatSnackBar,
    private areaService: AreaService,
    private refreshDataService: RefreshDataService
  ) {
    this.refreshDataService.getRefreshData().subscribe(() => {
      this.getAreasNivel();
    });
  }

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(debounceTime(500))
      .subscribe((searchText: string) => {
        this.applyFilter(searchText);
      });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  getAreasNivel() {
    this.areaService.getAreasNiveles().subscribe((data: any) => {
      this.data_areas = data.areas;
      this.totalDataAreas = data.areas.length;
      this.loadingAreas = false;
      this.firstLevelArea = Number(data.firstLevelArea);
      this.lastLevelArea = Number(data.lastLevelArea);
    });
  }

  getSubareasByAreaId(area_id: number) {
    this.refreshDataService.getRefreshData().subscribe(() => {
      this.areaService.getSubareasByAreaId(area_id).subscribe({
        next: (data: SubareaResponse) => {
          this.dataSource.data = data.data;
          this.totalSubareas = data.data.length;
          this.loadingSubareas = false;
        },
        error: () => {
          this.loadingSubareas = false;
          this.openSnackBar('HUBO UN ERROR AL OBTENER LOS DATOS', 'error');
        },
      });
    });
  }

  areaSelected(area: DatumArea) {
    this.isSearching = false;
    this.areaSeleccionada = area;
    this.isSelectedArea = true;
    this.loadingSubareas = true;
    this.getSubareasByAreaId(area.id);
  }

  openDialog(action: string, nivel: number, area?: DatumArea) {
    const dialogRef = this.dialog.open(HandleAreaComponent, {
      data: {
        action: action,
        nivel: nivel,
        area: area,
      },
    });

    dialogRef.afterClosed().subscribe((status) => {
      if (!status) {
        this.openSnackBar('NO SE REALIZÓ NINGUNA ACCIÓN', 'restart_alt');
      }
    });
  }

  applyFilter(searchText: string): void {
    this.areaService.searchArea(searchText).subscribe({
      next: (data: any) => {
        this.dataSource.data = data.data;
        this.totalSubareas = data.data.length;
        this.loadingSubareas = false;
        this.isSelectedArea = true;
        this.isSearching = true;
      },
      error: () => {
        this.openSnackBar('HUBO UN ERROR AL OBTENER LOS DATOS', 'error');
      },
    });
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

  setStep(index: number) {
    this.step = index;
  }

  nextStep() {
    this.step++;
  }

  prevStep() {
    this.step--;
  }
}
