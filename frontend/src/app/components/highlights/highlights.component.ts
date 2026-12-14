import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Portfolio } from '../../models/portfolio.model';
import { CarouselComponent } from '../carousel/carousel.component';

@Component({ selector: 'app-highlights', standalone: true, imports: [CommonModule, CarouselComponent], templateUrl: './highlights.component.html' })
export class HighlightsComponent {
  @Input({ required: true }) portfolio!: Portfolio;
}
