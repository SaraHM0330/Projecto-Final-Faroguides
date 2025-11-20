import { Component } from '@angular/core';
import { MenuComponent } from '../../componentes/menu/menu';
import { FooterComponent } from '../../componentes/footer/footer';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [MenuComponent, FooterComponent],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {}


