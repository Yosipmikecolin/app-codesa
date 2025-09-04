import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Person } from '../models/person.model';

@Injectable({
  providedIn: 'root',
})
export class PersonaService {
  private apiUrl = 'http://localhost:3000/person'; // Aqui iria la URL del backend de JAVA que no hice 🥲

  constructor(private http: HttpClient) {}

  getPersonas(): Observable<Person[]> {
    return this.http.get<Person[]>(this.apiUrl);
  }

  getEdadMaxima(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/edad-maxima`);
  }

  getEdadPorNombre(nombre: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/edad/${nombre}`);
  }
}
