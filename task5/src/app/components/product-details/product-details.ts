import { Component,OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../products/products';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {

  id = 0;
  product: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = Products.products.find(p => p.id === this.id);

  }
}
