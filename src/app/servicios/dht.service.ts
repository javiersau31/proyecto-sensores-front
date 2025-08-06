import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DhtService {
  constructor(private http: HttpClient) {}

  obtenerLecturas() {
    return this.http.get<{ temperatura: string, humedad: string }>('http://localhost:3000/api/temperatura/dht');
  }
}
