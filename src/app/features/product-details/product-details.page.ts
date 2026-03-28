import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { ProductService } from '../../core/services/products.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: true,
  templateUrl: './product-details.page.html',
  styleUrls: ['./product-details.page.scss'],
  imports: [IonicModule, CommonModule]
})
export class ProductDetailsPage {

  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private router = inject(Router);

  product?: Product;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.productService.getProductById(id).subscribe(prod => {
      this.product = prod;
    });
  }

  goBack() {
    this.router.navigate(['/products']);
  }
}
