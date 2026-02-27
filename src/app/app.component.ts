import { Component } from '@angular/core';

export interface Product {
id: number;
name: string;
price: number;
}
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  products: Product[] = [];

  addProduct(product: Product){
    this.products.push(product);
  }

  delete(id: number){
    this.products = this.products.filter(product => product.id !== id);
  }

  
}