import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonThumbnail,
  IonLabel,
  IonButtons,
  IonBackButton,
} from '@ionic/angular/standalone';

import { ProductService } from '../../core/services/products.service';

@Component({
  selector: 'app-all-products',
  standalone: true,
  templateUrl: './all-products.page.html',
  styleUrls: ['./all-products.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonThumbnail,
    IonLabel,
    IonButtons,
    IonBackButton,
  ],
})
export class AllProductsPage {
  public productService = inject(ProductService);
}
