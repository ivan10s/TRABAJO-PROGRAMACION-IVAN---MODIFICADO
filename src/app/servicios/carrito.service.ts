import { Injectable, inject } from '@angular/core';
import { ProductosService } from './productos.service';
import { ProductoComponent } from '../Paginas/producto/producto.component';
import { Producto } from '../models/producto';
//import { CompraComponent } from '../Paginas/compra/compra.component';
@Injectable({
  providedIn: 'root',
})
export class CarritoService {
carrito: Producto[] = []


agregarCarrito(p: Producto, id: number) {
 let buscar = this.carrito.find(p=> p.id === id)
if(!buscar) {
this.carrito.push(p)
}else {
  alert(`El producto ${p.nombre} ya se encuentra en el carrito.`)
}

}

leerCarrito() {
  return this.carrito
}

aumentarCantidad(id: number) {
const producto = this.carrito.find(p=> p.id === id)
if(producto) {
  producto.cantidad++
}
}

disminuirCantidad(id:number) {
  const producto = this.carrito.find(p=> p.id === id) 
  if(producto && producto.cantidad>1) {
    producto.cantidad--
  }
}

eliminarProducto(id:number) {
  this.carrito = this.carrito.filter(p=> p.id !== id)
}

/*compras(p: Producto, id: number) {
  let buscar = this.compra.find(p=> p.id === id) 
  if(!buscar) {
this.compra.push(p)
  }
  else {
    alert(`El producto ${p.nombre} ya esta agregado para comprar.`)
  }
}
}
*/

comprar(id: number) {
this.carrito = this.carrito.filter(p=> p.id !== id)
}
}