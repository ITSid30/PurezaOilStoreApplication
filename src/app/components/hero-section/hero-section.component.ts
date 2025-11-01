import { Component } from '@angular/core';
import { HeroCarouselComponent } from './hero-carousel/hero-carousel.component';
import { ScrollingInfoRowComponent } from './scrolling-info-row/scrolling-info-row.component';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [HeroCarouselComponent, ScrollingInfoRowComponent],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.css'
})
export class HeroSectionComponent {
  public slides = [
    {
      title: "Meet OilStore's Organic Coconut Oil",
      subtitle: "Pure, cold-pressed goodness in a bottle — experience nature.",
      image: 'assets/oilBottle.png',
      link: '/product/coconut-oil'
    },
    {
      title: "Discover Our Sunflower Oil",
      subtitle: "Light, healthy, and rich in vitamins for daily cooking.",
      image: 'assets/oilBottle.png',
      link: '/product/sunflower-oil'
    },
    {
      title: "Pure Sesame Oil",
      subtitle: "Ancient wellness in every drop — for cooking & massage.",
      image: 'assets/oilBottle.png',
      link: '/product/sesame-oil'
    },
    {
      title: "Groundnut Oil",
      subtitle: "Bold flavor, rich aroma — naturally extracted.",
      image: 'assets/oilBottle.png',
      link: '/product/groundnut-oil'
    }
  ];

  public movingRowItems = [
    'Cold-Pressed Oils',
    'Chemical-Free Extraction',
    'Vitamin-Rich & Natural',
    'Sustainably Sourced',
    'No Preservatives',
    'Pure & Authentic',
    'Locally Produced',
    'Nutrient Retention Processed'
  ];
}
