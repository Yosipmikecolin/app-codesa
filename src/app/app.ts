import { Component, signal } from '@angular/core';
import { Person } from './person/models/person.model';
import { PersonaListComponent } from './person/components/person-list.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [PersonaListComponent],
})
export class App {
  protected readonly title = signal('codesa');
  personas: Person[] = [
    { name: 'Juan', age: 25 },
    { name: 'María', age: 30 },
    { name: 'Pedro', age: 40 },
  ];
}
