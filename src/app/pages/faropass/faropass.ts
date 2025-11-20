// src/app/pages/faropass/faropass.ts
import { Component, AfterViewInit } from '@angular/core';
import { MenuComponent } from '../../componentes/menu/menu';
import { FooterComponent } from '../../componentes/footer/footer';
import { initFaropassInteractions } from '../../logic/faropass_logic';

@Component({
  selector: 'app-faropass',
  standalone: true,
  imports: [MenuComponent, FooterComponent],
  templateUrl: './faropass.html',
  styleUrl: './faropass.css'
})
export class FaropassComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    // Aquí ya existe el HTML en el DOM, podemos enganchar eventos
    initFaropassInteractions();
  }
}

