import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../core/models/task.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-item',
  imports: [FormsModule, CommonModule],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  @Input() infoTask! : Task;
  @Output() notifyDeletion = new EventEmitter<number>();

  deleteTask(){
    this.notifyDeletion.emit(this.infoTask.id);
  };
}

