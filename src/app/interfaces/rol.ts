export interface RolResponse {
  data: DatumRol[];
}

export interface DatumRol {
  id: number;
  nombre: string;
  descripcion: string;
  estado: number;
}

export interface FilterRol {
  id: number;
  nombre: string;
}
