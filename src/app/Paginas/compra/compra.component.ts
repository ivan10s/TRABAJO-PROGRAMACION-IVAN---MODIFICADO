/*/
import { Component } from '@angular/core';
import { ProductosService } from '../../servicios/productos.service';
import { Producto } from '../../models/producto';
import { CompraService } from '../../servicios/compra.service';
import { CarritoService } from '../../servicios/carrito.service';
@Component({
  selector: 'app-compra',
  imports: [],
  templateUrl: './compra.component.html',
  styleUrl: './compra.component.css',
})
export class CompraComponent {
compra: Producto[] = []
constructor(
  private carritoService: CarritoService,
  private compraService: CompraService
) 
{}
agregarCompras(p:Producto, id: number) {
  const buscar = this.compra.find(p=> p.id === id)
  if(!buscar) {
this.compraService.agregarCompras(p,p.id)
  }

}

ngOnInit() {
  this.compra = this.carritoService.compras(p,p.id)
}
}
*/
