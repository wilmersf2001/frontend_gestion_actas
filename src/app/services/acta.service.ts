import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BASE_URL } from './config';

import { ActaResponse } from '../interfaces/actas';

@Injectable({
  providedIn: 'root',
})
export class ActaService {
  constructor(private http: HttpClient) {}

  createActa(acta: any) {
    return this.http.post(`${BASE_URL}/actas`, acta);
  }

  getActas() {
    return this.http.get<ActaResponse>(`${BASE_URL}/actas`);
  }
}
