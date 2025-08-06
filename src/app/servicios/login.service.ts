import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

const API_URL = 'http://localhost:3000/api/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private sesionActivaSubject = new BehaviorSubject<boolean>(!!localStorage.getItem('token'));
  sesionActiva$ = this.sesionActivaSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(usuario: string, contrasena: string): Observable<any> {
    return this.http.post(`${API_URL}/login`, { usuario, contrasena });
  }

  guardarToken(token: string) {
    localStorage.setItem('token', token);
  }

  obtenerToken(): string | null {
    return localStorage.getItem('token');
  }
  iniciarSesion(token: string) {
    localStorage.setItem('token', token);
    this.sesionActivaSubject.next(true);
  }

  cerrarSesion() {
    localStorage.removeItem('token');
    this.sesionActivaSubject.next(false);
  }

  estaAutenticado(): boolean {
    return !!localStorage.getItem('token');
  }
}
