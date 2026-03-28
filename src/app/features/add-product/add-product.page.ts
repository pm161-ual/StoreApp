import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonicModule,
  LoadingController,
  ToastController,
} from '@ionic/angular';
import { Router } from '@angular/router';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';

import { ProductService } from '../../core/services/products.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-add-product',
  standalone: true,
  templateUrl: './add-product.page.html',
  styleUrls: ['./add-product.page.scss'],
  imports: [IonicModule, CommonModule, ReactiveFormsModule],
})
export class AddProductPage {

  private productService = inject(ProductService);
  private router = inject(Router);
  private loadingController = inject(LoadingController);
  private toastController = inject(ToastController);

  productForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    imageUrl: new FormControl('', [Validators.required]),
    price: new FormControl('', [Validators.required, Validators.min(0)]),
    stock: new FormControl('', [Validators.required, Validators.min(0)]),
  });

  async addProduct() {
    if (this.productForm.invalid) return;

    const loading = await this.loadingController.create({
      message: 'Guardando...',
    });

    await loading.present();

    try {
      const productData: Omit<Product, 'id' | 'userId' | 'ownerLabel'> = {
        name: this.productForm.value.name ?? '',
        description: this.productForm.value.description ?? '',
        imageUrl: this.productForm.value.imageUrl ?? '',
        price: parseFloat(this.productForm.value.price ?? '0'),
        stock: parseInt(this.productForm.value.stock ?? '0'),
      };

      await this.productService.addProduct(productData);

      this.showToast('Producto añadido');
      this.router.navigate(['/products']);

    } catch (error) {
      this.showToast('Error al guardar', 'danger');
    } finally {
      loading.dismiss();
    }
  }

  async showToast(message: string, color: string = 'success') {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color,
    });

    toast.present();
  }
}