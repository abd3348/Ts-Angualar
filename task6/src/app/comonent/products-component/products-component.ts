import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products-component',
  standalone: false,
  styleUrl: './products-component.css',
  templateUrl: './products-component.html',
})
export class ProductsComponent implements OnInit {
  productService = inject(ProductService);
  products: Product[] = [];

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe(products => {
      this.products = products;
    });
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
  }
}
