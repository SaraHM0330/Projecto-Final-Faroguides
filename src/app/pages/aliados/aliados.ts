import { Component } from '@angular/core';
import { MenuComponent } from '../../componentes/menu/menu';
import { FooterComponent } from '../../componentes/footer/footer';

@Component({
  selector: 'app-aliados',
  standalone: true,
  imports: [MenuComponent, FooterComponent],
  templateUrl: './aliados.html',
  styleUrl: './aliados.css'
})
export class AliadosComponent {}

