import { Routes } from '@angular/router';
import { AllProdComponent } from './all-prod/all-prod.component';
import { InfoComponent } from './info/info.component';

export const routes: Routes = [
  {path:'',component:AllProdComponent,title:"Home",pathMatch:"full"},
  {path:'info/:id',component:InfoComponent}
];
