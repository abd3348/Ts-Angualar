import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  static products = [
    {
      id: 1,
      name: 'Laptop',
      price: 750,
      category: 'Computers',
      image: 'assets/images/laptop.jpg',
      available: true,
      discount: 10,
    },
    {
      id: 2,
      name: 'Smartphone',
      price: 499,
      category: 'Phones',
      image: 'assets/images/smartphone.jpg',
      available: true,
      discount: 15,
    },
    {
      id: 3,
      name: 'Wireless Headphones',
      price: 79,
      category: 'Audio',
      image: 'assets/images/headphones.jpg',
      available: true,
      discount: 10,
    },
    {
      id: 4,
      name: 'Gaming Keyboard',
      price: 59,
      category: 'Accessories',
      image: 'assets/images/keyboard.jpg',
      available: false,
      discount: 0,
    },
    {
      id: 5,
      name: 'Smart Watch',
      price: 129,
      category: 'Wearables',
      image: 'assets/images/smartwatch.jpg',
      available: true,
      discount: 20,
    },
    {
      id: 6,
      name: '27-inch Monitor',
      price: 229,
      category: 'Computers',
      image: 'assets/images/monitor.jpg',
      available: true,
      discount: 0,
    },
  ];

  products = Products.products;

  constructor(private router: Router) {}

  viewDetails(id: number) {
    this.router.navigate(['/products', id]);
  }
}
