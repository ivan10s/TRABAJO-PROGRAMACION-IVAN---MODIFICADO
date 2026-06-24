import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from './Compartidos/menu/menu.component';
import { PiePaginaComponent } from "./Compartidos/pie-pagina/pie-pagina.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuComponent, PiePaginaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'proyectoTIENDA';
}
