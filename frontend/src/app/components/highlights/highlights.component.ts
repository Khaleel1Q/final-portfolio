import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Portfolio } from '../../models/portfolio.model';

@Component({ selector: 'app-highlights', standalone: true, imports: [CommonModule], templateUrl: './highlights.component.html' })
export class HighlightsComponent {
  @Input({ required: true }) portfolio!: Portfolio;

  scrollCarousel(track: HTMLElement, direction: -1 | 1) {
    const card = track.querySelector<HTMLElement>('.highlight-card');
    const distance = card ? card.offsetWidth + 16 : track.clientWidth * 0.8;
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (direction === 1 && track.scrollLeft >= maxScroll - 2) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }

    if (direction === -1 && track.scrollLeft <= 2) {
      track.scrollTo({ left: maxScroll, behavior: 'smooth' });
      return;
    }

    track.scrollBy({ left: distance * direction, behavior: 'smooth' });
  }
}
