import { MatButtonModule } from '@angular/material/button';
import { DatumRol } from '../../../../interfaces/rol';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SnackBarComponent } from '../../../../components/snack-bar/snack-bar.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { RolService } from '../../../../services/rol.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Component, Inject } from '@angular/core';

export interface DialogData {
  rol: DatumRol;
  action: string;
}

@Component({
  selector: 'app-handle-rol',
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
  templateUrl: './handle-rol.component.html',
  styleUrl: './handle-rol.component.css',
})
export class HandleRolComponent {
  $rol: DatumRol = {} as DatumRol;
  $action: string = '';
  titulo: string = '';
  colorButton: string = '';
  iconButton: string = '';
  nameButton: string = '';
  form!: FormGroup;
  actionLoading: boolean = false;
  hide: boolean = true;

  constructor(
    public dialogRef: MatDialogRef<HandleRolComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private fb: FormBuilder,
    private rolService: RolService,
    private snackBar: MatSnackBar
  ) {
    this.$rol = data.rol;
    this.$action = data.action;
    switch (this.$action) {
      case 'CREATE':
        this.titulo = 'CREAR ROL';
        this.colorButton = 'primary';
        this.iconButton = 'add';
        this.nameButton = 'Crear';
        this.form = this.fb.group({
          nombre: [''],
          descripcion: [''],
          estado: [null],
        });
        break;
      case 'UPDATE':
        this.titulo = 'ACTUALIZAR ROL';
        this.colorButton = 'primary';
        this.iconButton = 'save';
        this.nameButton = 'Actualizar';
        this.form = this.fb.group({
          nombre: [this.$rol.nombre],
          descripcion: [this.$rol.descripcion],
          estado: [this.$rol.estado],
        });
        break;
      case 'DELETE':
        this.titulo = 'ELIMINAR ROL';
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
    this.actionLoading = true;
    switch (this.$action) {
      case 'CREATE':
        this.createRol();
        break;
      case 'UPDATE':
        this.updateRol();
        break;
      case 'DELETE':
        this.deleteRol();
        break;
      default:
        break;
    }
  }

  createRol() {
    this.rolService.createRol(this.form.value).subscribe({
      next: () => {
        this.closeModal(true);
        this.openSnackBar('Rol creada correctamente', 'done');
      },
      error: () => {
        this.closeModal(true);
        this.openSnackBar('Error al crear el rol', 'error');
      },
    });
  }

  updateRol() {
    this.rolService.updateRol(this.form.value, this.$rol.id).subscribe({
      next: () => {
        this.closeModal(true);
        this.openSnackBar('Rol actualizada correctamente', 'done');
      },
      error: () => {
        this.closeModal(true);
        this.openSnackBar('Error al actualizar el rol', 'error');
      },
    });
  }

  deleteRol() {
    this.rolService.deleteRol(this.$rol.id).subscribe({
      next: () => {
        this.closeModal(true);
        this.openSnackBar('Rol eliminada correctamente', 'done');
      },
      error: () => {
        this.closeModal(true);
        this.openSnackBar('Error al eliminar el rol', 'error');
      },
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
