// src/app/pages/aliados/aliados-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AliadosComponent } from './aliados';

const routes: Routes = [
  {
    path: '',
    component: AliadosComponent,   // 👉 /aliados muestra este componente
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AliadosRoutingModule {}
