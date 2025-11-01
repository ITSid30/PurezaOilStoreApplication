import { Component } from '@angular/core';
import { BannerComponent } from "../banner/banner.component";
import { NavbarComponent } from "../navbar/navbar.component";
import { HeroSectionComponent } from "../hero-section/hero-section.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [BannerComponent, NavbarComponent, HeroSectionComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
