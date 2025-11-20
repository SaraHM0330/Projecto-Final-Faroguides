import { Component } from '@angular/core';
import { MenuComponent } from '../../componentes/menu/menu';
import { FooterComponent } from '../../componentes/footer/footer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MenuComponent, FooterComponent],  // 👈 aquí usamos los componentes
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {}
