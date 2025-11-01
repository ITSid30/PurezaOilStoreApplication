import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../product-card/product-card.component';
import { ProductSectionComponent } from '../product-section/product-section.component';
import { FooterComponent } from '../../footer/footer.component';
import { NavbarComponent } from "../../navbar/navbar.component";
import { BannerComponent } from "../../banner/banner.component";

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, ProductSectionComponent, FooterComponent, NavbarComponent, BannerComponent],
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  product!: Product;
  relatedProducts: Product[] = [];
  reviews: any[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.loadProductData(id!);
  }

  loadProductData(id: string) {
    // Simulate fetching data from API or product service
    const allProducts: Product[] = [
      {
        id: 'coconut-oil',
        name: 'Organic Coconut Oil',
        image: 'assets/oilBottle.png',
        description: 'Pure, cold-pressed, nutrient-rich coconut oil for everyday use.',
        price: 250
      },
      {
        id: 'groundnut-oil',
        name: 'Groundnut Oil',
        image: 'assets/oilBottle.png',
        description: 'Nutty flavor and heart-healthy cold-pressed groundnut oil.',
        price: 350
      },
      {
        id: 'sesame-oil',
        name: 'Sesame Oil',
        image: 'assets/oilBottle.png',
        description: 'Rich in antioxidants and perfect for healthy cooking.',
        price: 280
      }
    ];

    this.product = allProducts.find(p => p.id === id)!;
    this.relatedProducts = allProducts.filter(p => p.id !== id);

    this.reviews = [
      { name: 'Aisha R.', rating: 5, text: 'Absolutely loved the quality! Feels pure and natural.' },
      { name: 'Rahul M.', rating: 4, text: 'Perfect for cooking and skincare. Value for money.' },
      { name: 'Neha T.', rating: 5, text: 'Smells fresh, packaging is premium. Great product.' }
    ];
  }

  addToCart() {
    console.log('Added to cart:', this.product.name);
  }

  buyNow() {
    console.log('Proceed to checkout:', this.product.name);
  }
}
