import { Component, input, linkedSignal } from '@angular/core';
import { Publicidad } from '../childs/publicidad/publicidad';
import { ListaDeProductos } from '../childs/lista-de-productos/lista-de-productos';

@Component({
  selector: 'app-incremental-hidration',
  imports: [Publicidad,ListaDeProductos],
  templateUrl: './incremental-hidration.html',
  styleUrl: './incremental-hidration.css',
})
export class IncrementalHidration {

  readonly _nombreUsuario = input<string>('');
  nombreUsuario = linkedSignal(this._nombreUsuario);

  public agregarAlCarrito(){
    console.log('Agregado')
    this.nombreUsuario.set('pedro');
  }
}
