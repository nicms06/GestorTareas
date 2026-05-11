import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-formulario',
  imports: [],
  templateUrl: './formulario.html',
  styleUrl: './formulario.scss',
})
export class Formulario {
  @Output() notificarTarea = new EventEmitter<string>();

  enviarNOmbre(nombre: string){
    if(nombre.trim()){
      this.notificarTarea.emit(nombre);
    }
  }
}
