import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RolComponent } from '../pages/mantenimiento/rol/rol.component';
import { RolResponse } from '../interfaces/rol';
import { BASE_URL } from './config';
import { RefreshDataService } from './refresh-data.service';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RolService {

  constructor(
    private http: HttpClient,
    private refreshDataService: RefreshDataService
  ) { }

  getRol(){
    return this.http.get<RolResponse>(`${BASE_URL}/roles`);
  }

  createRol(rol: any){
    return this.http.post(`${BASE_URL}/roles`,rol).pipe(
      tap(() =>{
        this.refreshDataService.setRefreshData(true);
      })
    );
  }

  updateRol(rol: any, id: number){
    return this.http.put(`${BASE_URL}/roles/${id}`,rol).pipe(
      tap(() => {
        this.refreshDataService.setRefreshData(true);
      })
    );
  }

  deleteRol(id: number){
    return this.http.delete(`${BASE_URL}/roles/${id}`).pipe(
      tap(() => {
        this.refreshDataService.setRefreshData(true);
      })
    );
  }

}
