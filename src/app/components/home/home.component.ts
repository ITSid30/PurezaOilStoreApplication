import { Component } from '@angular/core';
import { BannerComponent } from "../banner/banner.component";
import { NavbarComponent } from "../navbar/navbar.component";
import { HeroSectionComponent } from "../hero-section/hero-section.component";
import { FooterComponent } from "../footer/footer.component";
import { ProductSectionComponent } from '../products/product-section/product-section.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [BannerComponent, NavbarComponent, HeroSectionComponent, FooterComponent, ProductSectionComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  public oilProducts = [
    {
      id: 'coconut-oil',
      name: 'Organic Coconut Oil',
      image: 'assets/oilBottle.png',
      description: 'Cold pressed and rich in natural goodness.'
    },
    {
      id: 'groundnut-oil',
      name: 'Groundnut Oil',
      image: 'assets/oilBottle.png',
      description: 'Nutty flavor, cold-pressed and heart healthy.'
    },
    {
      id: 'sesame-oil',
      name: 'Sesame Oil',
      image: 'assets/oilBottle.png',
      description: 'Rich in antioxidants, perfect for cooking.'
    },
    {
      id: 'sunflower-oil',
      name: 'Sunflower Oil',
      image: 'assets/oilBottle.png',
      description: 'Light and vitamin-rich for everyday meals.'
    }
  ];
}
