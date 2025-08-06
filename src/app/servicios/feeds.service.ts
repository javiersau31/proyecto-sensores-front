import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface Feed {
  id: number;
  name: string;
  key: string;
  description: string;
  last_value: string;
  created_at: string;
  updated_at: string;
}

@Injectable({ providedIn: 'root' })
export class FeedsService {
  private baseUrl = 'http://localhost:3000/api/feeds';

  constructor(private http: HttpClient) {}

  obtenerFeeds() {
    return this.http.get<Feed[]>(this.baseUrl);
  }
  eliminarFeed(key: string) {
    return this.http.delete(`${this.baseUrl}/${key}`);
  }
  actualizarFeed(key: string, data: { name?: string; description?: string }) {
  return this.http.patch(`${this.baseUrl}/${key}`, data);
}
    crearFeed(data: { name: string; description?: string }) {
    return this.http.post<Feed>(this.baseUrl, data);
  }

obtenerDatosFeed(key: string) {
  return this.http.get<any[]>(`${this.baseUrl}/${key}/data`);
}

  
}
