import { Component } from '@angular/core';
import { Task } from '../core/models/task.model';
import { TaskItem } from '../task-item/task-item';
import { TASK_CONFIG } from '../core/constants/task.constants';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskItem],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {

  counter = TASK_CONFIG.INITIAL_COUNTER;

  tasks : Task[] = [];

  removeTaskFromArray(id: number){
    this.tasks = this.tasks.filter(task => task.id !== id);
  };

  addTask(receivedName: string){
    const newTask : Task = {
      id : this.counter,
      name : receivedName,
      completed : false
    };
    this.tasks.push(newTask);
    this.counter ++;
  };

}
