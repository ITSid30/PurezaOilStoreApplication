import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-scrolling-info-row',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './scrolling-info-row.component.html',
  styleUrls: ['./scrolling-info-row.component.css']
})
export class ScrollingInfoRowComponent {
  /** Text items to display */
  @Input() items: string[] = [
    'Cold-Pressed Goodness',
    'Pure & Organic Oils',
    'Chemical-Free Extraction',
    'Sustainably Sourced',
    'Locally Produced',
    'Rich in Natural Nutrients'
  ];

  /** Height of the bar (e.g. "48px" or "3rem") */
  @Input() height = '52px';

  /** Speed of animation in seconds (higher = slower) */
  @Input() speed = 30;
}
