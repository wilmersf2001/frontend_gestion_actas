import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { firstValueFrom, last } from 'rxjs';
import { DatumUser } from '../interfaces/usuario';
import { BASE_URL } from './config';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient, private router: Router) {}

  private saveToken(token: string, user: any) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  private removeToken() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  async login(formValue: any) {
    const response = await firstValueFrom(
      this.http.post<any>('http://127.0.0.1:8000/api/login', formValue)
    );
    this.saveToken(response.token, response.user);

    return response;
  }

  logout() {
    this.http.post<any>(`${BASE_URL}/logout`, {}).subscribe(() => {
      this.removeToken();
      this.router.navigate(['login']);
    });
  }
}
