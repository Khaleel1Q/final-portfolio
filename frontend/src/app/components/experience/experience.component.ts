import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Portfolio } from '../../models/portfolio.model';

@Component({ selector: 'app-experience', standalone: true, imports: [CommonModule], templateUrl: './experience.component.html' })
export class ExperienceComponent {
  @Input({ required: true }) portfolio!: Portfolio;
  private expandedExperiences = new Set<number>();

  isExpanded(index: number) {
    return this.expandedExperiences.has(index);
  }

  toggleExpanded(index: number) {
    if (this.isExpanded(index)) {
      this.expandedExperiences.delete(index);
    } else {
      this.expandedExperiences.add(index);
    }
  }

  visibleBullets(bullets: string[], index: number) {
    return this.isExpanded(index) ? bullets : bullets.slice(0, 5);
  }

  scrollCarousel(track: HTMLElement, direction: -1 | 1) {
    const card = track.querySelector<HTMLElement>('.experience-card');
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
