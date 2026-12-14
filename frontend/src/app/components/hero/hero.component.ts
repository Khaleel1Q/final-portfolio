import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Portfolio } from '../../models/portfolio.model';

@Component({ selector: 'app-hero', standalone: true, imports: [CommonModule], templateUrl: './hero.component.html' })
export class HeroComponent {
  @Input({ required: true }) portfolio!: Portfolio;
  @Output() navigate = new EventEmitter<string>();

  readonly resumeDownloadName = this.createResumeDownloadName();

  private createResumeDownloadName() {
    const now = new Date();
    const date = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0')
    ].join('-');

    return `Z_Mohammed_Khaleelulla_${date}.pdf`;
  }
}
