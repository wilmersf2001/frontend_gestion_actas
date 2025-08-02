import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SubAreaResponse } from '../interfaces/sub-area';
import { BASE_URL } from './config';
import { RefreshDataService } from './refresh-data.service';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SubAreaService {

  constructor(
    private http: HttpClient,
    private refreshDataService: RefreshDataService
  ) {
  }

  getSubArea(){
    return this.http.get<SubAreaResponse>(`${BASE_URL}/subareas`);
  }

  createSubArea(subareas: any){
    return this.http.post(`${BASE_URL}/subareas`,subareas).pipe(
      tap(() =>{
        this.refreshDataService.setRefreshData(true);
      })
    );
  }

  updateSubArea(subarea: any, id: number){
    return this.http.put(`${BASE_URL}/subareas/${id}`,subarea).pipe(
      tap(() => {
        this.refreshDataService.setRefreshData(true);
      })
    );
  }

  deleteSubArea(id: number){
    return this.http.delete(`${BASE_URL}/subareas/${id}`).pipe(
      tap(() => {
        this.refreshDataService.setRefreshData(true);
      })
    );
  }

}
