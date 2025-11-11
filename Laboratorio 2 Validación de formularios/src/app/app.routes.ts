import { Routes } from '@angular/router';
import { FormComponent } from './form-component/form-component';

export const routes: Routes = [
  { path: '', component: FormComponent },
  { path: '**', redirectTo: '' }
];
