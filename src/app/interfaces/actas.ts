export interface ActaResponse {
  data: DatumActa[];
}

export interface DatumActa {
  id: number;
  numero_acta: string;
  titulo: string;
  fecha_creacion: Date;
  hora_creacion: string;
  participantes_ids: ID[];
  fecha_inicio_comp: Date;
  fecha_fin_comp: Date;
  compromiso: string;
  url: string;
  estado: string;
  habilitado: number;
  rol_convocante_id: RolConvocanteID;
  responsable_id: ID;
  seguimiento_id: ID;
}

export interface ID {
  id: number;
  nombres: string;
  ap_paterno: string;
  ap_materno: string;
}

export interface RolConvocanteID {
  id: number;
  nombre: string;
  descripcion: string;
}
