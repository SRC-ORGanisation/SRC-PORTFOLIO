import { Routes } from '@angular/router';
import { AppMain } from './app-main';

export const routes: Routes = [
  { path: '', component: AppMain },
  { path: '**', redirectTo: '' }
];
