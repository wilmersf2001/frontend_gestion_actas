import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

// Interfaces
import { FilterRol, RolResponse } from '../../../../interfaces/rol';
import { DatumUser } from '../../../../interfaces/usuario';
// Services
import { AreaService } from '../../../../services/area.service';
import { RolService } from '../../../../services/rol.service';
import { UserService } from '../../../../services/user.service';
// Components
import { SnackBarComponent } from '../../../../components/snack-bar/snack-bar.component';
import {
  AreasByNivelResponse,
  FilterArea,
  SubareaResponse,
} from '../../../../interfaces/area';

export interface DialogData {
  user: DatumUser;
  action: string;
}

@Component({
  selector: 'app-handle-usuario',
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
  templateUrl: './handle-usuario.component.html',
  styleUrl: './handle-usuario.component.css',
})
export class HandleUsuarioComponent {
  roles: FilterRol[] = [];
  areas: FilterArea[] = [];

  $user: DatumUser = {} as DatumUser;
  $action: string = '';
  titulo: string = '';
  colorButton: string = '';
  iconButton: string = '';
  nameButton: string = '';
  form!: FormGroup;
  actionLoading: boolean = false;
  hide: boolean = true;

  constructor(
    public dialogRef: MatDialogRef<HandleUsuarioComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private fb: FormBuilder,
    private userService: UserService,
    private areaService: AreaService,
    private rolService: RolService,
    private snackBar: MatSnackBar
  ) {
    this.getRol();
    this.$user = data.user;
    this.$action = data.action;
    switch (this.$action) {
      case 'CREATE':
        this.titulo = 'CREAR USUARIO';
        this.colorButton = 'primary';
        this.iconButton = 'add';
        this.nameButton = 'Crear';
        this.form = this.fb.group({
          nombre: [''],
          ap_paterno: [''],
          ap_materno: [''],
          email: [''],
          telefono: [''],
          estado: [null],
          rol_id: [null],
          area_id: [null],
          subarea_id: [null],
        });
        break;
      case 'UPDATE':
        this.titulo = 'ACTUALIZAR USUARIO';
        this.colorButton = 'primary';
        this.iconButton = 'save';
        this.nameButton = 'Actualizar';
        this.form = this.fb.group({
          nombre: [this.$user.nombres],
          ap_paterno: [this.$user.ap_paterno],
          ap_materno: [this.$user.ap_materno],
          email: [this.$user.email],
          telefono: [this.$user.telefono],
          estado: [this.$user.estado],
          rol_id: [this.$user.rol?.id],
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
        this.createUser();
        break;
      case 'UPDATE':
        this.updateUser();
        break;
      case 'DELETE':
        this.deleteUser();
        break;
      default:
        break;
    }
  }

  getRol() {
    this.rolService.getRol().subscribe((res: RolResponse) => {
      this.roles = res.data;
    });
  }

  getArea() {}

  createUser() {
    this.userService.createUser(this.form.value).subscribe({
      next: () => {
        this.closeModal(true);
        this.openSnackBar('Usuario creada correctamente', 'success');
      },
      error: () => {
        this.closeModal(true);
        this.openSnackBar('Error al crear el usuario', 'error');
      },
    });
  }

  updateUser() {
    this.userService.updateUser(this.form.value, this.$user.id).subscribe({
      next: () => {
        this.closeModal(true);
        this.openSnackBar('Usuario actualizada correctamente', 'success');
      },
      error: () => {
        this.closeModal(true);
        this.openSnackBar('Error al actualizar el usuario', 'error');
      },
    });
  }

  deleteUser() {
    this.userService.deleteUser(this.$user.id).subscribe({
      next: () => {
        this.closeModal(true);
        this.openSnackBar('Usuario eliminada correctamente', 'success');
      },
      error: () => {
        this.closeModal(true);
        this.openSnackBar('Error al eliminar el usuario', 'error');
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
