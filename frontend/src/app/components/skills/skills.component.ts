import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Portfolio } from '../../models/portfolio.model';
import { CarouselComponent } from '../carousel/carousel.component';

@Component({ selector: 'app-skills', standalone: true, imports: [CommonModule, CarouselComponent], templateUrl: './skills.component.html' })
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
}
