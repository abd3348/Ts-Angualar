import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-add-product-component',
  standalone: false,
  styleUrl: './add-product-component.css',
  templateUrl: './add-product-component.html',
})
export class AddProductComponent {
  productService = inject(ProductService);
  router = inject(Router);

  name = '';
  description = '';
  price: number | null = null;
  category = '';
  image = '';
  isAvailable = true;
  discount: number | null = 0;
  errorMessage = '';

  addProduct(): void {
    if (this.price === null) return;

    const products = this.productService.getProducts();

    const product: Product = {
      id: Math.max(0, ...products.map(p => p.id)) + 1,
      name: this.name.trim(),
      description: this.description.trim(),
      price: this.price,
      category: this.category.trim(),
      image: this.image.trim(),
      isAvailable: this.isAvailable,
      discount: this.discount ?? 0,
    };

    if (this.productService.addProduct(product)) {
      this.router.navigate(['/products']);
    } else {
      this.errorMessage = 'Could not add the product.';
    }
  }
}
