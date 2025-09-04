import { Component, Input, OnInit } from '@angular/core';
import { Person } from '../models/person.model';
import { PersonaService } from '../services/person.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-persona-list',
  templateUrl: './persona-list.component.html',
  styleUrls: ['./persona-list.component.css'],
  imports: [CommonModule, FormsModule],
})
export class PersonaListComponent implements OnInit {
  @Input() personas: Person[] = [];

  filtroNombre: string = '';
  edadSeleccionada: number | null = null;
  edadMaxima: number | null = null;

  constructor(private personaService: PersonaService) {}

  ngOnInit(): void {
    this.personaService.getEdadMaxima().subscribe({
      next: (edad) => (this.edadMaxima = edad),
      error: (err) => console.error('Error obteniendo edad máxima', err),
    });
  }

  get personasFiltradas(): Person[] {
    return this.personas.filter((p) =>
      p.name.toLowerCase().includes(this.filtroNombre.toLowerCase())
    );
  }

  consultarEdad(nombre: string): void {
    this.personaService.getEdadPorNombre(nombre).subscribe({
      next: (edad) => (this.edadSeleccionada = edad),
      error: (err) => console.error('Error consultando edad', err),
    });
  }
}
