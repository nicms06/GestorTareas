import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-form',
  imports: [],
  templateUrl: './form.html',
  styleUrl: './form.scss',
})
export class Form {
  @Output() notifyTask = new EventEmitter<string>();

  sendName(name: string){
    if(name.trim()){
      this.notifyTask.emit(name);
    };
  }
}
