import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';

export interface Product {
  id: string;
  name: string;
  image: string;
  description: string;
  price?: number;
}

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(private router: Router) {}

  openProduct() {
    this.router.navigate(['/product', this.product.id]);
  }

  addToCart(event: MouseEvent) {
    event.stopPropagation(); // prevent opening detail page
    console.log('Added to cart:', this.product.name);
  }

  buyNow(event: MouseEvent) {
    event.stopPropagation();
    this.router.navigate(['/checkout', this.product.id]);
  }
}
