import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, OnDestroy, ChangeDetectionStrategy, HostListener } from '@angular/core';
import { Router } from '@angular/router';

export interface HeroSlide {
  title: string;
  subtitle: string;
  image: string;
  link: string;
}

@Component({
  selector: 'app-hero-carousel',
  standalone: true,
  imports: [CommonModule,],
  templateUrl: './hero-carousel.component.html',
  styleUrls: ['./hero-carousel.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroCarouselComponent implements OnInit, OnDestroy {
  @Input() slides: HeroSlide[] = [];
  @Input() interval = 5000; // ms

  current = 0;
  timerId: any;
  isPaused = false;

  constructor(private router: Router) {}

  ngOnInit() {
    if (this.slides && this.slides.length > 1) this.startAutoSlide();
  }

  startAutoSlide() {
    this.stopAutoSlide();
    this.timerId = setInterval(() => {
      if (!this.isPaused) this.next();
    }, this.interval);
  }

  stopAutoSlide() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  prev() {
    this.current = (this.current - 1 + this.slides.length) % this.slides.length;
  }

  next() {
    this.current = (this.current + 1) % this.slides.length;
  }

  goToLink(slide: HeroSlide) {
    this.router.navigate([slide.link]);
  }

  // pause on hover (improves UX)
  @HostListener('mouseenter')
  onMouseEnter() { this.isPaused = true; }

  @HostListener('mouseleave')
  onMouseLeave() { this.isPaused = false; }

  ngOnDestroy() {
    this.stopAutoSlide();
  }
}