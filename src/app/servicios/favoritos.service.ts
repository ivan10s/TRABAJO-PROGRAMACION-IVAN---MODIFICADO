import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';
import { CarritoService } from './carrito.service';
import { FavoritosComponent } from '../Compartidos/favoritos/favoritos.component';
@Injectable({
  providedIn: 'root',
})
export class FavoritosService {
  favoritos: Producto[] = []
  carritoCompleto: Producto[] = []

  agregarFavoritos(p: Producto, id: number) {
    let buscar = this.favoritos.find(p=> p.id === id)
    if(!buscar) {
      this.favoritos.push(p)
    }else {
      alert(`El producto ${p.nombre} ya esta agregado a Favoritos.`)
    }
  }
  
  leerFavoritos() {
    return this.favoritos
  }

  eliminarFavorito(id:number) {
    this.favoritos = this.favoritos.filter(p=> p.id !== id)
  }

  agregarCarrito(p: Producto, id:number) {
  let buscar = this.carritoCompleto.find(p=> p.id === id) 
  if(!buscar) {
    this.carritoCompleto.push(p)
  }else {
    alert(`El producto ${p.nombre} ya se encuentra en el carrito.`)
  }
}
}
