import { Injectable, inject } from '@angular/core';
import {
	Firestore,
	collection,
	collectionData,
	query,
	where,
	addDoc,
	doc,
	docData,
	deleteDoc,
} from '@angular/fire/firestore';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from './auth.service';
import { Product } from '../models/product.model';
import { switchMap, of, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {
	private firestore = inject(Firestore);
	private authService = inject(AuthService);
	private productsCollection = collection(this.firestore, 'products');
	private products$ = this.authService.user$.pipe(
		switchMap((user) => {
			if (user) {
				const q = query(this.productsCollection, where('userId', '==', user.uid));
				return collectionData(q, { idField: 'id' }) as Observable<Product[]>;
			}

			return of([]);
		})
	);
	private allProducts$ = collectionData(this.productsCollection, {
		idField: 'id',
	}) as Observable<Product[]>;

	public products = toSignal(this.products$, { initialValue: [] as Product[] });
	public allProducts = toSignal(this.allProducts$, { initialValue: [] as Product[] });

	async addProduct(product: Omit<Product, 'id' | 'userId'>) {
		const uid = this.authService.getUID();
		if (!uid) {
			throw new Error('No hay usuario autenticado');
		}

		return addDoc(this.productsCollection, {
			...product,
			userId: uid,
			ownerLabel: this.authService.getCurrentUserLabel(),
		});
	}

	async deleteProduct(productId: string) {
		const uid = this.authService.getUID();
		if (!uid) {
			throw new Error('No hay usuario autenticado');
		}

		const productRef = doc(this.firestore, 'products', productId);
		return deleteDoc(productRef);
	}

	getProductById(id: string) {
		const productRef = doc(this.firestore, 'products', id);
		return docData(productRef, { idField: 'id' }) as Observable<Product>;
	}

}