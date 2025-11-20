// src/app/pages/faropass/faropass-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FaropassComponent } from './faropass';

const routes: Routes = [
  {
    path: '',
    component: FaropassComponent,   // 👉 /faropass muestra este componente
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FaropassRoutingModule {}
