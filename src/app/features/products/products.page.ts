import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertController, IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { computed } from '@angular/core';

import { AuthService } from '../../core/services/auth.service';
import { ProductService } from '../../core/services/products.service';
import { Product } from '../../core/models/product.model';

import { add, logOutOutline, trashOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  imports: [IonicModule, CommonModule]
})
export class ProductsPage {
  public productService = inject(ProductService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private alertController = inject(AlertController);
  private toastController = inject(ToastController);

  public currentUserLabel = computed(() => {
    const user = this.authService.currentUser();
    if (user?.email) {
      return user.email;
    }

    if (user?.uid) {
      return `UID: ${user.uid}`;
    }

    return 'Sin sesion activa';
  });

  constructor() {
    addIcons({ add, logOutOutline, trashOutline });
  }

  goToAddProduct() {
    this.router.navigate(['/add-product']);
  }

  goToProductDetails(productId: string) {
    this.router.navigate(['/product-details', productId]);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  async confirmDelete(product: Product) {
    const alert = await this.alertController.create({
      cssClass: 'delete-product-alert',
      header: 'Eliminar producto',
      subHeader: product.name,
      message: 'Esta accion no se puede deshacer.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Eliminar',
          role: 'confirm',
          cssClass: 'alert-button-danger',
        },
      ],
    });

    await alert.present();

    const result = await alert.onDidDismiss();
    if (result.role !== 'confirm') {
      return;
    }

    try {
      await this.productService.deleteProduct(product.id);
      await this.showToast('Producto eliminado correctamente');
    } catch {
      await this.showToast('No se pudo eliminar el producto', 'danger');
    }
  }

  private async showToast(message: string, color: 'success' | 'danger' = 'success') {
    const toast = await this.toastController.create({
      message,
      duration: 1800,
      color,
      position: 'bottom',
    });

    await toast.present();
  }
}