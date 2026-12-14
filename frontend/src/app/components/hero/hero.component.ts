import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Portfolio } from '../../models/portfolio.model';

@Component({ selector: 'app-hero', standalone: true, imports: [CommonModule], templateUrl: './hero.component.html' })
export class HeroComponent {
  @Input({ required: true }) portfolio!: Portfolio;
  @Output() navigate = new EventEmitter<string>();
}
