import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskItem } from './task-item/task-item';
import { ListaTareas } from './lista-tareas/lista-tareas';
import { Formulario } from './formulario/formulario';

@Component({
  selector: 'app-root',
  imports: [ListaTareas, Formulario],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('GestorTareas');
}
