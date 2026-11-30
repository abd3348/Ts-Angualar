import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';

type ProductCategory = 'Electronics' | 'Accessories';

interface Product {
  id: number;
  name: string;
  price: number;
  category: ProductCategory;
  isAvailable: boolean;
  discount: number;
  image: string;
  description: string;
}

@Component({
  selector: 'app-product-list',
  imports: [NgClass, NgStyle],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductListComponent {
  products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      price: 850,
      category: 'Electronics',
      isAvailable: true,
      discount: 15,
      image: 'assets/laptop.svg',
      description: 'High-performance laptop',
    },
    {
      id: 2,
      name: 'Smartphone',
      price: 450,
      category: 'Electronics',
      isAvailable: true,
      discount: 0,
      image: 'assets/smartphone.svg',
      description: 'Latest smartphone',
    },
    {
      id: 3,
      name: 'Headphones',
      price: 120,
      category: 'Accessories',
      isAvailable: false,
      discount: 10,
      image: 'assets/headphones.svg',
      description: 'Wireless headphones',
    },
    {
      id: 4,
      name: 'Smart Watch',
      price: 180,
      category: 'Accessories',
      isAvailable: true,
      discount: 20,
      image: 'assets/watch.svg',
      description: 'Smart fitness watch',
    },
    {
      id: 5,
      name: 'Tablet',
      price: 300,
      category: 'Electronics',
      isAvailable: false,
      discount: 5,
      image: 'assets/tablet.svg',
      description: 'Portable touchscreen tablet',
    },
    {
      id: 6,
      name: 'Keyboard',
      price: 65,
      category: 'Accessories',
      isAvailable: true,
      discount: 0,
      image: 'assets/keyboard.svg',
      description: 'Mechanical keyboard',
    },
    {
      id: 7,
      name: 'Gaming Mouse',
      price: 45,
      category: 'Accessories',
      isAvailable: true,
      discount: 10,
      image: 'assets/gaming-mouse.svg',
      description: 'Precision gaming mouse',
    },
    {
      id: 8,
      name: 'Monitor',
      price: 220,
      category: 'Electronics',
      isAvailable: false,
      discount: 0,
      image: 'assets/monitor.svg',
      description: 'Widescreen desktop monitor',
    },
  ];

  orderStatus: string = 'Pending';
  selectedCategory: 'All Products' | ProductCategory = 'All Products';

  buyNow(productName: string): void {
    alert(`${productName} has been added to your cart!`);
  }
}
