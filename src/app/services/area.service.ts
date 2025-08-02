import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, tap } from 'rxjs';
import {
  AreaResponse,
  DatumArea,
  SubareaResponse,
  AreasByNivelResponse,
} from '../interfaces/area';
import { RefreshDataService } from './refresh-data.service';
import { BASE_URL } from './config';

@Injectable({
  providedIn: 'root',
})
export class AreaService {
  constructor(
    private http: HttpClient,
    private refreshDataService: RefreshDataService
  ) {}

  getAreasNiveles() {
    return this.http.get<AreaResponse>(`${BASE_URL}/areas-niveles`).pipe(
      map((data: AreaResponse) => {
        const result: DatumArea[][] = Object.keys(data.areas).map(
          (key) => data.areas[key]
        );
        const response = {
          firstLevelArea: data.firstLevelArea,
          lastLevelArea: data.lastLevelArea,
          areas: result,
        };
        return response;
      })
    );
  }

  getAreasByNivel(nivel: number) {
    return this.http.get<AreasByNivelResponse>(
      `${BASE_URL}/areas-niveles/${nivel}`
    );
  }

  getSubareasByAreaId(area_id: number) {
    return this.http.get<SubareaResponse>(`${BASE_URL}/subareas/${area_id}`);
  }

  createArea(area: any) {
    return this.http.post(`${BASE_URL}/areas`, area).pipe(
      tap(() => {
        this.refreshDataService.setRefreshData(true);
      })
    );
  }

  updateArea(area: any, id: number) {
    return this.http.put(`${BASE_URL}/areas/${id}`, area).pipe(
      tap(() => {
        this.refreshDataService.setRefreshData(true);
      })
    );
  }

  deleteArea(id: number) {
    return this.http.delete(`${BASE_URL}/areas/${id}`).pipe(
      tap(() => {
        this.refreshDataService.setRefreshData(true);
      })
    );
  }

  searchArea(searchText: string) {
    return this.http.get(`${BASE_URL}/search-areas?nombre=${searchText}`);
  }
}
