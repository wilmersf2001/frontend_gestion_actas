import { DatumRol, FilterRol } from './rol';

export interface UserResponse {
  data: DatumUser[];
}

export interface UserLoggedResponse {
  data: DatumUser;
}

export interface DatumUser {
  id: number;
  nombres: string;
  ap_paterno: string;
  ap_materno: string;
  email: string;
  password: string;
  telefono: number;
  rol: null | FilterRol;
  estado: number;
}

export interface FilterUser {
  id: number;
  nombres: string;
}
