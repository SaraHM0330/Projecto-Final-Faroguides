import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeRoutingModule } from './home-routing-module';
import { HomeComponent } from './home.component';


@NgModule({
  // 👇 NO declarations, porque HomeComponent es standalone
  declarations: [],
  imports: [
    CommonModule,
    HomeRoutingModule,
    HomeComponent          // 👈 standalone se importa aquí
  ]
})
export class HomeModule {}


