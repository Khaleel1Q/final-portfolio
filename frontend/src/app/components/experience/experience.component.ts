import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Experience, Portfolio } from '../../models/portfolio.model';
import { CarouselComponent } from '../carousel/carousel.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, CarouselComponent],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  @Input({ required: true }) portfolio!: Portfolio;
  private expandedExperiences = new Set<number>();
  selectedExperience: Experience | null = null;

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

  showDetails(experience: Experience, dialog: HTMLDialogElement) {
    this.selectedExperience = experience;
    dialog.showModal();
  }
}
