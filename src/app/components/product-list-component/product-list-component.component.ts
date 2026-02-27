import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../app.component';

@Component({
  selector: 'app-product-list-component',
  templateUrl: './product-list-component.component.html',
  styleUrl: './product-list-component.component.scss'
})
export class ProductListComponentComponent{
  @Input() products: Product[] = [];

  @Output() deleteProduct: EventEmitter<number> =  new EventEmitter();

  delete(index: number){
    this.deleteProduct.emit(index);
  }
}
