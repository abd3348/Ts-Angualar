import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home-component',
  standalone: false,
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})
export class HomeComponent implements OnInit {
  productService = inject(ProductService);
  featuredProducts = this.productService.getProducts().slice(0, 3);
  totalProducts = 0;
  availableProducts = 0;

  ngOnInit(): void {
    this.productService.getProductCount().subscribe(({ total, available }) => {
      this.totalProducts = total;
      this.availableProducts = available;
    });
  }
}
