import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class CompraService {
  compra: Producto[] = []

  agregarCompras(p: Producto, id: number) {
    let buscar = this.compra.find(p=> p.id === id) 
    if(!buscar) {
  this.compra.push(p)
    }
    else {
      alert(`El producto ${p.nombre} ya esta agregado para comprar.`)
    }
  }
}
