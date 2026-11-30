import { Component } from '@angular/core';
import { Products } from '../products/products';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {
  categories: { name: string }[] = [];
  loading = true;

  ngOnInit() {
    const names = Products.products.map(product => product.category);

    this.categories = [...new Set(names)].map(name => ({ name }));
    this.loading = false;
  }
}