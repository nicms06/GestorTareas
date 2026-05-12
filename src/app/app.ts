import { Component, signal } from '@angular/core';
import { TaskList } from './task-list/task-list'
import { Form } from './form/form';

@Component({
  selector: 'app-root',
  imports: [Form, TaskList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('GestorTareas');
}
