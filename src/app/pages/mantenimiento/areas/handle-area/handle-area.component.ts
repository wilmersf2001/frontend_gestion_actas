import { Component, Inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { AreasByNivelResponse, DatumArea } from '../../../../interfaces/area';
import { AreaService } from '../../../../services/area.service';
import { SnackBarComponent } from '../../../../components/snack-bar/snack-bar.component';

export interface DialogData {
  action: string;
  nivel: number;
  area: DatumArea;
}

@Component({
  selector: 'app-handle-area',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    ReactiveFormsModule,
    MatInputModule,
    MatSelectModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './handle-area.component.html',
  styleUrl: './handle-area.component.css',
})
export class HandleAreaComponent {
  $area: DatumArea = {} as DatumArea;
  $areasByNivel: DatumArea[] = [];
  $action: string = '';
  $nivel: number = 0;
  titulo: string = '';
  colorButton: string = '';
  iconButton: string = '';
  nameButton: string = '';
  form!: FormGroup;
  actionLoading: boolean = false;
  hide: boolean = true;

  constructor(
    public dialogRef: MatDialogRef<HandleAreaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private areaService: AreaService
  ) {
    this.$area = data.area;
    this.$action = data.action;
    this.$nivel = data.nivel;

    if (this.$nivel > 1) {
      this.getAreasByNivel(this.$nivel - 1);
    }

    switch (this.$action) {
      case 'CREATE':
        this.titulo = 'CREAR ÁREA';
        this.colorButton = 'primary';
        this.iconButton = 'add';
        this.nameButton = 'Crear';
        this.form = this.fb.group({
          nombre: ['', [Validators.required, Validators.pattern(/\S/)]],
          descripcion: ['', [Validators.required, Validators.pattern(/\S/)]],
          nivel: [this.$nivel == 0 ? 1 : this.$nivel, [Validators.required]],
          estado: ['', [Validators.required]],
          area_id: [''],
        });
        break;
      case 'UPDATE':
        this.titulo = 'ACTUALIZAR ÁREA';
        this.colorButton = 'primary';
        this.iconButton = 'save';
        this.nameButton = 'Actualizar';

        this.form = this.fb.group({
          nombre: [this.$area.nombre],
          descripcion: [this.$area.descripcion],
          estado: [this.$area.estado],
          area_id: [this.$area.area_id],
        });
        break;
      case 'DELETE':
        this.titulo = 'ELIMINAR ÁREA';
        this.colorButton = 'warn';
        this.iconButton = 'delete';
        this.nameButton = 'Eliminar';
        this.form = this.fb.group({});
        break;
      default:
        break;
    }
  }

  submitForm(): void {
    if (this.form.invalid) {
      return;
    }

    this.actionLoading = true;
    switch (this.$action) {
      case 'CREATE':
        this.createArea();
        break;
      case 'UPDATE':
        this.updateArea();
        break;
      case 'DELETE':
        this.deleteArea();
        break;
      default:
        break;
    }
  }

  createArea() {
    this.areaService.createArea(this.form.value).subscribe({
      next: () => {
        this.openSnackBar('ÁREA CREADA CORRECTAMENTE', 'done');
        this.closeModal(true);
      },
      error: () => {
        this.openSnackBar('HUBO UN ERROR AL CREAR EL ÁREA', 'error');
        this.closeModal(false);
      },
    });
  }

  updateArea() {
    this.areaService.updateArea(this.form.value, this.$area.id).subscribe({
      next: () => {
        this.openSnackBar('ÁREA ACTUALIZADA CORRECTAMENTE', 'done');
        this.closeModal(true);
      },
      error: () => {
        this.openSnackBar('HUBO UN ERROR AL ACTUALIZAR EL ÁREA', 'error');
        this.closeModal(false);
      },
    });
  }

  deleteArea() {
    this.areaService.deleteArea(this.$area.id).subscribe({
      next: () => {
        this.openSnackBar('ÁREA ELIMINADA CORRECTAMENTE', 'done');
        this.closeModal(true);
      },
      error: () => {
        this.openSnackBar('HUBO UN ERROR AL ELIMINAR EL ÁREA', 'error');
        this.closeModal(false);
      },
    });
  }

  getAreasByNivel(nivel: number) {
    this.areaService
      .getAreasByNivel(nivel)
      .subscribe((data: AreasByNivelResponse) => {
        this.$areasByNivel = data.data;
      });
  }

  closeModal(flag: boolean): void {
    this.dialogRef.close(flag);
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
