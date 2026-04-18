import { Component, OnInit } from '@angular/core';
import { ProductService } from '../product.service';
import { Product } from '../product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productlist.component.html'
})
export class ProductlistComponent implements OnInit {

  products: Product[] = [];

  constructor(private service: ProductService) {}

  ngOnInit() {
    this.service.products$.subscribe(data => {
      this.products = data;
    });
  }

  deleteProduct(id: number) {
    this.service.deleteProduct(id);
  }
}