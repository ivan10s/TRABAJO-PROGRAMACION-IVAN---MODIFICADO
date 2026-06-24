import { Component, numberAttribute, inject, OnInit } from '@angular/core';
import { ProductosService } from '../../servicios/productos.service';
import { ProductoComponent } from '../../Paginas/producto/producto.component';
import { Producto } from '../../models/producto';
import { CarritoService } from '../../servicios/carrito.service';
import { CompraService } from '../../servicios/compra.service';
@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css'
})
export class CarritoComponent implements OnInit {
  carritoCompleto: Producto[] = []
  constructor(
    private carritoService:CarritoService,
    private compraService: CompraService
  ) {}

  ngOnInit() {
    this.carritoCompleto = this.carritoService.leerCarrito()
  }

  aumentar(id: number) {
    this.carritoService.aumentarCantidad(id)
  }

disminuir(id:number) {
  this.carritoService.disminuirCantidad(id)
}

eliminar(id:number) {
  this.carritoService.eliminarProducto(id)
  this.carritoCompleto = this.carritoService.leerCarrito()
}

comprar(id:number, nombre: string) {
  this.carritoService.comprar(id)
  this.carritoCompleto = this.carritoService.leerCarrito()
  alert(`Producto ${nombre} comprado.`)
}
}



