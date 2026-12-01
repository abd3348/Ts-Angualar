import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-details-component',
  standalone: false,
  styleUrl: './product-details-component.css',
  templateUrl: './product-details-component.html',
})
export class ProductDetailsComponent {
  productService = inject(ProductService);
  route = inject(ActivatedRoute);

  id=Number(this.route.snapshot.paramMap.get('id'))
  product=this.productService.getProductById(this.id);
}
