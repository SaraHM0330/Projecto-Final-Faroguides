import { Component, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuComponent } from '../../componentes/menu/menu';
import { FooterComponent } from '../../componentes/footer/footer';
import { initDestinosSlider } from '../../logic/destinos_logic';

@Component({
  selector: 'app-destinos',
  standalone: true,
  imports: [MenuComponent, FooterComponent],
  templateUrl: './destinos.html',
  styleUrl: './destinos.css'
})
export class DestinosComponent implements AfterViewInit {

  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    initDestinosSlider();
  }

  goToFaropass(): void {
    this.router.navigate(['/faropass']);
  }
}

