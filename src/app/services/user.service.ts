import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserResponse, UserLoggedResponse } from '../interfaces/usuario';
import { BASE_URL } from './config';
import { tap } from 'rxjs';
import { RefreshDataService } from './refresh-data.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(
    private http: HttpClient,
    private refreshDataService: RefreshDataService
  ) {}

  getUser() {
    return this.http.get<UserResponse>(`${BASE_URL}/users`);
  }

  createUser(rol: any) {
    return this.http.post(`${BASE_URL}/users`, rol).pipe(
      tap(() => {
        this.refreshDataService.setRefreshData(true);
      })
    );
  }

  updateUser(rol: any, id: number) {
    return this.http.put(`${BASE_URL}/users/${id}`, rol).pipe(
      tap(() => {
        this.refreshDataService.setRefreshData(true);
      })
    );
  }

  deleteUser(id: number) {
    return this.http.delete(`${BASE_URL}/users/${id}`).pipe(
      tap(() => {
        this.refreshDataService.setRefreshData(true);
      })
    );
  }
}
