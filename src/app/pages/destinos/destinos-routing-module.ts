import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DestinosComponent } from './destinos.component';

const routes: Routes = [
  {
    path: '',
    component: DestinosComponent   // 👈 esta página se muestra en /destinos
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DestinosRoutingModule {}

