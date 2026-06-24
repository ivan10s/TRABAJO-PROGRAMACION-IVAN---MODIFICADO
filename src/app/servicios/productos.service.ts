import { Injectable, inject } from '@angular/core';
import { ProductoComponent } from '../Paginas/producto/producto.component';
@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  svc = inject(ProductoComponent)
  
}
