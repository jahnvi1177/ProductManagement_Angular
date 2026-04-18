import { Component, OnInit } from '@angular/core';
import { ProductService } from '../product.service';
import { Product } from '../product';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-searchproduct',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './searchproduct.component.html'
})
export class SearchProductComponent implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];

  searchText: string = '';
  category: string = '';

  constructor(private service: ProductService) {}

  ngOnInit() {
  this.service.products$.subscribe(data => {
    this.products = data;
    this.filteredProducts = data; // show all initially
  });
}

 applyFilter() {
  this.filteredProducts = this.products.filter(p =>
    p.pname.toLowerCase().includes(this.searchText.toLowerCase()) &&
    p.category.toLowerCase().includes(this.category.toLowerCase())
  );
}
}