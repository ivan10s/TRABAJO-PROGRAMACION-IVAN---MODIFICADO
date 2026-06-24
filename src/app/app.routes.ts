import { Routes } from '@angular/router';
import { inicio } from './Paginas/inicio/inicio.component';
import { ContactoComponent } from './Paginas/contacto/contacto.component';
import { OfertasComponent } from './Paginas/ofertas/ofertas.component';
import { ProductoComponent } from './Paginas/producto/producto.component';
import { CarritoComponent } from './Compartidos/carrito/carrito.component';
import { FavoritosComponent } from './Compartidos/favoritos/favoritos.component';
import { IniciosComponent } from './auth/inicios/inicios.component';
import { RegistroComponent } from './auth/registro/registro.component';
//import { CompraComponent } from './Paginas/compra/compra.component';

export const routes: Routes = [
    {path: '', redirectTo: 'inicio', pathMatch: 'full'},
    {path: 'inicio', component:inicio},

    {path: 'inicios', component:IniciosComponent},

  
    {path: 'registro', component:RegistroComponent},

    {path: 'contacto', component:ContactoComponent},
    
    {path: 'ofertas', component:OfertasComponent},

    {path: 'producto', component:ProductoComponent},

    {path: 'carrito', component:CarritoComponent},

    {path: 'favoritos', component:FavoritosComponent},

   // {path: 'compra', component:CompraComponent},
    {path:'**', redirectTo:'inicio'}
];
