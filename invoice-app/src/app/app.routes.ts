import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Dashboard } from './dashboard/dashboard';
import { Invoice } from './invoice/invoice';

export const routes: Routes = [
    {path:"home",component:Home},
    {path:"dashboard",component:Dashboard},
    {path:"invoice",component:Invoice}
];
