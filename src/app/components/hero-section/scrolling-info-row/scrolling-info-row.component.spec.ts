import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScrollingInfoRowComponent } from './scrolling-info-row.component';

describe('ScrollingInfoRowComponent', () => {
  let component: ScrollingInfoRowComponent;
  let fixture: ComponentFixture<ScrollingInfoRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScrollingInfoRowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScrollingInfoRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
