import { Component, OnInit } from '@angular/core';
import { CarritoComponent } from '../carrito/carrito.component';
import { Producto } from '../../models/producto';
import { FavoritosService } from '../../servicios/favoritos.service';
import { CarritoService } from '../../servicios/carrito.service';
@Component({
  selector: 'app-favoritos',
  imports: [],
  templateUrl: './favoritos.component.html',
  styleUrl: './favoritos.component.css'
})
export class FavoritosComponent implements OnInit {
favoritos: Producto[] = []
constructor(
  private favoritosService: FavoritosService,
  private carritoCompleto: CarritoService
) {}
ngOnInit() {
 this.favoritos = this.favoritosService.leerFavoritos()
}

eliminarFavoritos(id:number) {
this.favoritosService.eliminarFavorito(id)
this.favoritos = this.favoritosService.leerFavoritos()
}

agregarCarritos(p: Producto, id: number) {
  this.carritoCompleto.agregarCarrito(p,p.id)
}
}
