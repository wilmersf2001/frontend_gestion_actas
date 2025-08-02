import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import pdfMake from 'pdfmake/build/pdfmake';
import { debounceTime } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { Observable, map, startWith } from 'rxjs';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { ElementRef, ViewChild, inject } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  MatChipEditedEvent,
  MatChipInputEvent,
  MatChipsModule,
} from '@angular/material/chips';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  UserResponse,
  UserLoggedResponse,
  DatumUser,
  FilterUser,
} from '../../../../interfaces/usuario';
import { RolResponse, DatumRol, FilterRol } from '../../../../interfaces/rol';
import { DomSanitizerPipe } from '../../../../pipes/dom-sanitizer.pipe';
import { FORMAT_GENERAL } from '../../../../formats-actas/format-general';
import { ActaService } from '../../../../services/acta.service';
import { UserService } from '../../../../services/user.service';
import { RolService } from '../../../../services/rol.service';
import { SnackBarComponent } from '../../../../components/snack-bar/snack-bar.component';

export interface DetalleCompromiso {
  descripcion: string;
}

@Component({
  selector: 'app-crear-acta',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DomSanitizerPipe,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatDatepickerModule,
    MatSelectModule,
    MatAutocompleteModule,
    MatChipsModule,
  ],
  providers: [DatePipe],
  templateUrl: './crear-acta.component.html',
  styleUrl: './crear-acta.component.css',
})
export class CrearActaComponent {
  userLogged: any = JSON.parse(localStorage.getItem('user') || '{}');
  nombreUsuario: string = '';
  roles: DatumRol[] = [];
  users: DatumUser[] = [];
  pdfPreview: null | string = null;
  form!: FormGroup;
  pdfBlob: any;
  fecha = new Date();
  hora = new Date();
  filteredRoles!: Observable<FilterRol[]>;
  filteredUsers!: Observable<FilterUser[]>;
  filteredResponsables!: Observable<FilterUser[]>;
  filteredSeguimiento!: Observable<FilterUser[]>;
  separatorKeysCodes: number[] = [ENTER, COMMA];
  filteredParticipantes!: Observable<DatumUser[]>;
  participantes: DatumUser[] = [];
  reportParticipant: any[] = [];
  addOnBlur = true;
  idsParticipantes: number[] = [];
  detallesCompromiso: DetalleCompromiso[] = [];

  @ViewChild('participanteInput')
  participanteInput!: ElementRef<HTMLInputElement>;

  announcer = inject(LiveAnnouncer);

  constructor(
    private fb: FormBuilder,
    private actaService: ActaService,
    private rolService: RolService,
    private userService: UserService,
    private route: Router,
    private datePipe: DatePipe,
    private snackBar: MatSnackBar
  ) {
    pdfMake.vfs = pdfFonts.pdfMake.vfs;
    this.createForm();
    this.getUser();
    this.getRol();
    this.generatePdf();
  }

  ngOnInit() {
    this.rolesFiltrados();
    this.participantesFiltrados();
    this.responsablesFiltrados();
    this.seguimientoFiltrados();

    this.subscribeToChanges('titulo');
    this.subscribeToChanges('compromiso');
  }

  subscribeToChanges(controlName: string) {
    this.form
      .get(controlName)!
      .valueChanges.pipe(debounceTime(1000))
      .subscribe(() => {
        this.generatePdf();
      });
  }

  rolesFiltrados() {
    this.filteredRoles = this.form.get('rol_convocante')!.valueChanges.pipe(
      startWith(''),
      map((value) => this._filterRol(value || ''))
    );
  }

  participantesFiltrados() {
    this.filteredParticipantes = this.form
      .get('participantes')!
      .valueChanges.pipe(
        startWith(null),
        map((participante: string | null) =>
          participante
            ? this._filterParticipante(participante).map((item) => item)
            : this.users.slice().map((item) => item)
        )
      );
  }

  responsablesFiltrados() {
    this.filteredResponsables = this.form.get('responsable')!.valueChanges.pipe(
      startWith(''),
      map((value) => this._filterResponsable(value || ''))
    );
  }

  seguimientoFiltrados() {
    this.filteredSeguimiento = this.form.get('seguimiento')!.valueChanges.pipe(
      startWith(''),
      map((value) => this._filterSeguimiento(value || ''))
    );
  }

  private _filterRol(value: string): FilterRol[] {
    const filterValue = value.toLowerCase();

    return this.roles.filter((option) =>
      option.nombre.toLowerCase().includes(filterValue)
    );
  }

  private _filterParticipante(value: string): DatumUser[] {
    const filterValue = value.toLowerCase();

    return this.users.filter((participante) =>
      participante.nombres.toLowerCase().includes(filterValue)
    );
  }

  private _filterResponsable(value: string): FilterUser[] {
    const filterValue = value.toLowerCase();

    return this.users.filter((option) =>
      option.nombres.toLowerCase().includes(filterValue)
    );
  }

  private _filterSeguimiento(value: string): FilterUser[] {
    const filterValue = value.toLowerCase();

    return this.users.filter((option) =>
      option.nombres.toLowerCase().includes(filterValue)
    );
  }

  private formatDate(date: Date): string {
    return this.datePipe.transform(date, 'yyyy-MM-dd') || '';
  }

  private formatHour(date: Date): string {
    return this.datePipe.transform(date, 'hh:mm a') || '';
  }

  createForm() {
    this.form = this.fb.group({
      titulo: ['', [Validators.required, Validators.pattern(/\S/)]],
      fecha_actual: [
        { value: this.fecha, disabled: true },
        Validators.required,
      ],
      rol_convocante: ['', [Validators.required, Validators.pattern(/\S/)]],
      rol_id: ['', [Validators.required, Validators.pattern(/\S/)]],
      participantes: [''],
      correo: [''],
      compromiso: ['', [Validators.required, Validators.pattern(/\S/)]],
      fecha_inicio: ['', [Validators.required, Validators.pattern(/\S/)]],
      fecha_fin: ['', [Validators.required, Validators.pattern(/\S/)]],
      responsable: ['', [Validators.required, Validators.pattern(/\S/)]],
      responsable_id: ['', [Validators.required, Validators.pattern(/\S/)]],
      seguimiento: ['', [Validators.required, Validators.pattern(/\S/)]],
      seguimiento_id: ['', [Validators.required, Validators.pattern(/\S/)]],
    });
  }

  getUser() {
    this.userService.getUser().subscribe((res: UserResponse) => {
      this.users = res.data;
    });
  }

  getRol() {
    this.rolService.getRol().subscribe((res: RolResponse) => {
      this.roles = res.data;
    });
  }

  removeParticipante(participante: DatumUser): void {
    const index = this.participantes.indexOf(participante);

    if (index >= 0) {
      this.participantes.splice(index, 1);
      this.announcer.announce(`Removed ${participante}`);
      this.reportParticipant.splice(index, 1);
      this.idsParticipantes.splice(index, 1);
      this.generatePdf();
    }
  }

  selectedParticipante(participante: DatumUser): void {
    this.participantes.push(participante);
    this.participanteInput.nativeElement.value = '';
    this.form.get('participantes')!.setValue(null);
  }

  addCompromiso(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    if (value) {
      this.detallesCompromiso.push({ descripcion: value });
      this.generatePdf();
    }

    event.chipInput!.clear();
  }

  removeCompromiso(detalle: DetalleCompromiso): void {
    const index = this.detallesCompromiso.indexOf(detalle);

    if (index >= 0) {
      this.detallesCompromiso.splice(index, 1);
      this.announcer.announce(`Removed ${detalle}`);
      this.generatePdf();
    }
  }

  editCompromiso(detalle: DetalleCompromiso, event: MatChipEditedEvent) {
    const value = event.value.trim();

    if (!value) {
      this.removeCompromiso(detalle);
      return;
    }

    const index = this.detallesCompromiso.indexOf(detalle);
    if (index >= 0) {
      this.detallesCompromiso[index].descripcion = value;
      this.generatePdf();
    }
  }

  generatePdf() {
    const documentDefinition: any = {
      info: {
        title: 'Acta de Reunión',
        author: `${this.userLogged.nombres} ${this.userLogged.ap_paterno} `,
      },

      header: {
        style: 'tableHeader',
        table: {
          ...FORMAT_GENERAL.header.table,
          body: [
            [
              {
                text: 'Acta de Reunión - No ',
                ...FORMAT_GENERAL.header.title,
              },
            ],
          ],
        },
      },

      content: [
        {
          text: this.form.get('titulo')?.value,
          ...FORMAT_GENERAL.title,
        },
        {
          table: {
            widths: ['*', '*', '*'],
            body: [
              FORMAT_GENERAL.section.horario_evento,
              [
                {
                  colSpan: 2,
                  text: this.formatDate(this.fecha),
                  alignment: 'center',
                },
                '',
                {
                  text: this.formatHour(this.hora),
                  alignment: 'center',
                },
              ],
              FORMAT_GENERAL.section.convocado,
              [
                {
                  border: [true, false, true, true],
                  colSpan: 3,
                  text: this.form.get('rol_convocante')?.value,
                  margin: [0, 0, 0, 8],
                },
                '',
                '',
              ],
              ...FORMAT_GENERAL.section.participantes.contenido,
              ...this.reportParticipant,
            ],
          },
        },
        {
          style: 'tableContent',
          table: {
            widths: ['*', '*', '*', '*'],
            body: [
              [
                ...FORMAT_GENERAL.section.compromiso,
                {
                  colSpan: 1,
                  border: [false, true, false, false],
                  text: `FECHA INICIO: ${this.formatDate(
                    this.form.get('fecha_inicio')?.value
                  )}`,
                  alignment: 'right',
                  bold: true,
                },
                {
                  colSpan: 1,
                  border: [false, true, true, false],
                  text: `FECHA FIN: ${this.formatDate(
                    this.form.get('fecha_fin')?.value
                  )}`,
                  alignment: 'right',
                  bold: true,
                },
              ],
              [
                {
                  colSpan: 4,
                  border: [true, false, true, false],
                  text: `RESPONSABLE: ${
                    this.form.get('responsable')?.value
                  }\nSEGUIMIENTO: ${this.form.get('seguimiento')?.value}`,
                },
                '',
                '',
                '',
              ],
              [
                {
                  colSpan: 4,
                  border: [true, false, true, true],
                  text: this.form.get('compromiso')?.value,
                },
                '',
                '',
              ],
              FORMAT_GENERAL.section.detalle_compromiso,
              [
                {
                  colSpan: 4,
                  ol: this.detallesCompromiso.map((item) => item.descripcion),
                  margin: [10, 10],
                },
                '',
                '',
                '',
              ],
            ],
          },
        },
        {
          text: `Preparado por: ${this.userLogged.nombres} ${this.userLogged.ap_paterno} ${this.userLogged.ap_materno}`,
          fontSize: 12,
        },
      ],
      styles: FORMAT_GENERAL.styles,
      pageMargins: [40, 90, 40, 0],
    };

    pdfMake.createPdf(documentDefinition).getDataUrl((dataUrl: string) => {
      this.pdfPreview = dataUrl;
      this.convertDataURLtoBlob(dataUrl);
    });
  }

  convertDataURLtoBlob(dataUrl: string) {
    const parts = dataUrl.split(',');
    const contentType = parts[0].split(':')[1].split(';')[0];
    const raw = atob(parts[1]);
    const rawLength = raw.length;
    const uInt8Array = new Uint8Array(rawLength);

    for (let i = 0; i < rawLength; ++i) {
      uInt8Array[i] = raw.charCodeAt(i);
    }

    this.pdfBlob = new Blob([uInt8Array], { type: contentType });
  }

  onRolSelected(rol: FilterRol) {
    this.form.get('rol_id')?.setValue(rol.id);
    this.form.get('rol_convocante')?.setValue(rol.nombre);
    this.generatePdf();
  }

  onParticipanteSelected(participante: FilterUser) {
    this.reportParticipant.push([
      {
        text: `Rol de participante`,
      },
      {
        colSpan: 2,
        text: `${participante.nombres}`,
      },
      '',
    ]);
    this.idsParticipantes.push(participante.id);
    this.generatePdf();
  }

  onResponsableSelected(responsable: FilterUser) {
    this.form.get('responsable_id')?.setValue(responsable.id);
    this.form.get('responsable')?.setValue(responsable.nombres);
    this.generatePdf();
  }

  onSeguimientoSelected(seguimiento: FilterUser) {
    this.form.get('seguimiento_id')?.setValue(seguimiento.id);
    this.form.get('seguimiento')?.setValue(seguimiento.nombres);
    this.generatePdf();
  }

  regresar() {
    this.route.navigate(['/home/gestionar-actas/actas/listar-actas']);
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }
    const formData = new FormData();
    const descripcion = this.detallesCompromiso.map((item) => item.descripcion);

    formData.append('titulo', this.form.get('titulo')?.value);
    formData.append('participantes', JSON.stringify(this.idsParticipantes));
    formData.append('compromiso', this.form.get('compromiso')?.value);
    formData.append('detalles_compromiso', JSON.stringify(descripcion));
    formData.append(
      'fecha_inicio',
      this.formatDate(this.form.get('fecha_inicio')?.value)
    );
    formData.append(
      'fecha_fin',
      this.formatDate(this.form.get('fecha_fin')?.value)
    );
    formData.append('rol_convocante_id', this.form.get('rol_id')?.value);
    formData.append('responsable_id', this.form.get('responsable_id')?.value);
    formData.append('seguimiento_id', this.form.get('seguimiento_id')?.value);
    formData.append('archivo', this.pdfBlob);

    this.actaService.createActa(formData).subscribe({
      next: (res) => {
        this.openSnackBar('Acta creada correctamente', 'done');
        this.route.navigate(['/home/gestionar-actas/actas/listar-actas']);
      },
      error: (err) => {
        this.openSnackBar('Error al crear el acta', 'error');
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
}
