import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, OnDestroy, HostListener, ChangeDetectorRef, ChangeDetectionStrategy, ElementRef, Renderer2 } from '@angular/core';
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
  imports: [CommonModule],
  templateUrl: './hero-carousel.component.html',
  styleUrls: ['./hero-carousel.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroCarouselComponent implements OnInit, OnDestroy {
  @Input() slides: HeroSlide[] = [];
  @Input() interval = 5000;

  current = 0;
  private timerId?: number;
  isPaused = false;

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef,
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    this.attachHoverListeners();
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  private startAutoSlide(): void {
    this.clearTimer();
    this.timerId = window.setInterval(() => {
      if (!this.isPaused && this.slides.length > 1) {
        this.current = (this.current + 1) % this.slides.length;
        this.cdr.markForCheck();
      }
    }, this.interval);
  }

  private clearTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = undefined;
    }
  }

  prev(): void {
    this.current = (this.current - 1 + this.slides.length) % this.slides.length;
    this.cdr.markForCheck();
  }

  next(): void {
    this.current = (this.current + 1) % this.slides.length;
    this.cdr.markForCheck();
  }

  goToLink(slide: HeroSlide): void {
    if (slide.link) this.router.navigate([slide.link]);
  }

  /** Attach hover listeners only to .container and .slide-inner */
  private attachHoverListeners(): void {
    const elements = this.el.nativeElement.querySelectorAll('.container, .slide-inner');
    elements.forEach((el: HTMLElement) => {
      this.renderer.listen(el, 'mouseenter', () => (this.isPaused = true));
      this.renderer.listen(el, 'mouseleave', () => (this.isPaused = false));
    });
  }
}
