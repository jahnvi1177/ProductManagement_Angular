import { Routes } from '@angular/router';

import { ProductlistComponent } from './productlist/productlist.component';
import { SearchProductComponent } from './searchproduct/searchproduct.component';

export const routes: Routes = [
  { path: '', redirectTo: 'search', pathMatch: 'full' },
  { path: 'search', component: SearchProductComponent },
  { path: 'list', component: ProductlistComponent }
];