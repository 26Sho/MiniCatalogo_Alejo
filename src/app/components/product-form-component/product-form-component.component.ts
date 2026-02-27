import { Component, EventEmitter, Output } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
}
@Component({
  selector: 'app-product-form-component',
  templateUrl: './product-form-component.component.html',
  styleUrl: './product-form-component.component.scss'
})
export class ProductFormComponentComponent {
  name = '';
  price = 0;

  @Output() productCreated = new EventEmitter<Product>();

  addProduct() {
    this.productCreated.emit({
      id: Date.now(),
      name: this.name,
      price: this.price
    });
    this.name = '';
    this.price = 0;
  }
}
