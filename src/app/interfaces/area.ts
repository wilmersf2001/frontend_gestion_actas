export interface AreaResponse {
  firstLevelArea: number;
  lastLevelArea: number;
  areas: { [key: string]: DatumArea[] };
}

export interface DatumArea {
  id: number;
  nombre: string;
  descripcion: string;
  nivel: number;
  estado: number;
  area_id: number | null;
}

export interface SubareaResponse {
  data: DatumSubarea[];
}

export interface DatumSubarea {
  id: number;
  nombre: string;
  descripcion: string;
  estado: number;
}

export interface AreasByNivelResponse {
  data: DatumArea[];
}

export interface FilterArea {
  id: number;
  nombre: string;
  area_id: number | null;
}
