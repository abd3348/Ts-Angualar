import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProductsComponent } from './comonent/products-component/products-component';
import { ProductDetailsComponent } from './comonent/product-details-component/product-details-component';
import { HomeComponent } from './comonent/home-component/home-component';
import { AddProductComponent } from './comonent/add-product-component/add-product-component';

const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'products', component: ProductsComponent },
  { path: 'products/:id', component: ProductDetailsComponent },
  { path: 'add-product', component: AddProductComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
