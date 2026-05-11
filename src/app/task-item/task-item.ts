import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarea } from './tarea.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-item',
  imports: [FormsModule, CommonModule],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  @Input() infoTarea! : Tarea;
  @Output() notificarEliminacion = new EventEmitter<number>();

  eliminarTarea(){
    this.notificarEliminacion.emit(this.infoTarea.id);
  }

}

