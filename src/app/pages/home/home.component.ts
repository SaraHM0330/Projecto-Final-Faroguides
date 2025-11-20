import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MenuComponent } from '../../componentes/menu/menu';
import { FooterComponent } from '../../componentes/footer/footer';

// 👇 importa SOLO lo que usas en este componente
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MenuComponent,
    FooterComponent,
    RouterLink
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {}

