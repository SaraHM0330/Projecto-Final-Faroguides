// src/app/pages/about/about-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './about';

const routes: Routes = [
  {
    path: '',
    component: AboutComponent   // 👈 esta página se muestra en /about
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AboutRoutingModule {}
