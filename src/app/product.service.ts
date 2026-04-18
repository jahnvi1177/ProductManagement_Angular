import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from './product';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private url = 'assets/db.json';

  private productsSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productsSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Load only once
  loadProducts() {
    if (this.productsSubject.value.length === 0) {
      this.http.get<Product[]>(this.url).subscribe(data => {
        this.productsSubject.next(data);
      });
    }
  }

  // Delete globally
  deleteProduct(id: number) {
    const updated = this.productsSubject.value.filter(p => p.pid !== id);
    this.productsSubject.next(updated);
  }
}