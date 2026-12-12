import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Portfolio } from '../../models/portfolio.model';

@Component({ selector: 'app-skills', standalone: true, imports: [CommonModule], templateUrl: './skills.component.html' })
export class SkillsComponent {
  @Input({ required: true }) portfolio!: Portfolio;
  skillGroups() { return [
    { label: 'Frontend', items: this.portfolio.skills.frontend },
    { label: 'Architecture', items: this.portfolio.skills.architecture },
    { label: 'Performance', items: this.portfolio.skills.performance },
    { label: 'API & Data', items: this.portfolio.skills.apiData },
    { label: 'Leadership', items: this.portfolio.skills.softSkills },
    { label: 'Tools & Practices', items: this.portfolio.skills.tools }
  ]; }

  scrollCarousel(track: HTMLElement, direction: -1 | 1) {
    const card = track.querySelector<HTMLElement>('.skill-card');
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
