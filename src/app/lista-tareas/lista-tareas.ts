import { Component } from '@angular/core';
import { Tarea } from '../task-item/tarea.model';
import { TaskItem } from '../task-item/task-item';
import { Formulario } from '../formulario/formulario';

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [TaskItem, Formulario],
  templateUrl: './lista-tareas.html',
  styleUrl: './lista-tareas.scss',
})
export class ListaTareas {

  contador = 0;

  Tareas : Tarea[] = []

  eliminarTareaDelArray(id: number){
    this.Tareas = this.Tareas.filter(tarea => tarea.id !== id)
  }

  agregarTarea(nombreRecibido: string){
    const nuevaTarea : Tarea = {
      id : this.contador,
      nombre : nombreRecibido,
      completada : false
    }
    this.Tareas.push(nuevaTarea);
    this.contador ++;
  }
  
}
