import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ProductsComponent } from './comonent/products-component/products-component';
import { ProductDetailsComponent } from './comonent/product-details-component/product-details-component';
import { HomeComponent } from './comonent/home-component/home-component';
import { AddProductComponent } from './comonent/add-product-component/add-product-component';
import { FormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    App,
    ProductsComponent,
    ProductDetailsComponent,
    HomeComponent,
    AddProductComponent,
  ],
  imports: [BrowserModule, AppRoutingModule,FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
