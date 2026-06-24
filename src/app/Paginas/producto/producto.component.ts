import { Component } from '@angular/core';
import { Producto } from '../../models/producto';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritosService } from '../../servicios/favoritos.service';

@Component({
  selector: 'app-producto',
  imports: [],
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.css'
})
export class ProductoComponent {
  
  constructor(
    private carritoService:CarritoService,
    private favoritosService:FavoritosService
  ) {
    
  }
 Productos: Producto[] = [{
    id: 1,
    nombre: "Counter Strike 2",
    cantidad: 1,
    precio: 4000,
    stock: 50,
    imagen: "assets/CounterStrike21.jpg",
    categoria: "Acción / Shooter",
    disponibilidad: true,
    favoritos: false
  },
  {
    id: 2,
    nombre: "Rocket League",
    cantidad: 1,
    precio: 2000,
    stock: 60,
    imagen: "assets/rocketleague.webp",
    categoria: "Deportes",
    disponibilidad: true,
    favoritos: false
  },
  {
    id: 3,
    nombre: "Grand Theft Auto VI",
    cantidad: 1,
    precio: 15000,
    stock: 100,
    imagen: "assets/gta6.jpg",
    categoria: "Acción / Aventura / Disparos",
    disponibilidad: true,
    favoritos: false
  },
  {
    id: 4,
    nombre: "God Of War: Ragnarok",
    cantidad: 1,
    precio: 7500,
    stock: 60,
    imagen: "assets/ragnarok.jpg",
    categoria: "Acción / Aventura",
    disponibilidad: true,
    favoritos: false
  },
  {
    id: 5,
    nombre: "Valorant",
    cantidad: 1,
    precio: 1000,
    stock: 60,
    imagen: "assets/valorant.png",
    categoria: "Acción / Shooter",
    disponibilidad: false,
    favoritos: false
  },
  {
    id: 6,
    nombre: "League Of Legends",
    cantidad: 1,
    precio: 50000,
    stock: 60,
    imagen: "assets/LOL.jpg",
    categoria: "Multijugador / Arena de batalla",
    disponibilidad: false,
    favoritos: false
  }
  ]

  agregarCarrito(p: Producto, id: number) {
this.carritoService.agregarCarrito(p,id)
  }
  agregarFavoritos(p: Producto, id: number) {
    this.favoritosService.agregarFavoritos(p,id)
   }
  }
