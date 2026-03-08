import { Routes } from '@angular/router';
import { Login } from './modules/login/login';
import { Home } from './modules/home/home';
import { Register } from './modules/register/register';

export const routes: Routes = [

  { path: '', component: Login }, 
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'home', component: Home }

];