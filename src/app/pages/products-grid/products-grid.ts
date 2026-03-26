import { Component, signal } from '@angular/core';
import { Product, SAMPLE_SAILING_PRODUCTS } from '../../models/product';

@Component({
  selector: 'app-products-grid',
  imports: [],
  template: `

  `,
  styles: ``,
})
export default class ProductsGrid {
  products = signal<Product[]>(SAMPLE_SAILING_PRODUCTS);
}
