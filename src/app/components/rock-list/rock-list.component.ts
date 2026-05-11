import { Component } from '@angular/core';

@Component({
  selector: 'app-rock-list',
  templateUrl: './rock-list.component.html',
  styleUrls: ['./rock-list.component.scss']
})
export class RockListComponent {
  estado: string = 'Pendiente';
  bandas: string[] = [];

  gestionarAccion() {
    if (this.estado === 'Exito') {
      this.reiniciarCarga();
    } else {
      this.iniciarCarga();
    }
  }

  private iniciarCarga() {
    this.estado = 'Cargando';
    setTimeout(() => {
      this.bandas = [
        'The Rolling Stones',
        'Led Zeppelin',
        'Pink Floyd',
        'Deep Purple',
        'Arctic Monkeys'
      ];
      this.estado = 'Exito';
    }, 2000);
  }

  private reiniciarCarga() {
    this.bandas = [];
    this.estado = 'Pendiente';
  }
}