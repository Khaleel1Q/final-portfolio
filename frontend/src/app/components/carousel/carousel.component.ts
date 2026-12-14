import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.scss'
})
export class CarouselComponent {
  @Input() previousLabel = 'Previous items';
  @Input() nextLabel = 'Next items';
  @Input() showControls = true;

  @ViewChild('track', { static: true }) private track!: ElementRef<HTMLElement>;

  scroll(direction: -1 | 1) {
    const track = this.track.nativeElement;
    const card = track.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = card ? card.offsetWidth + gap : track.clientWidth * 0.8;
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
