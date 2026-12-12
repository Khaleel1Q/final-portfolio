import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Portfolio } from '../../models/portfolio.model';

@Component({ selector: 'app-education', standalone: true, imports: [CommonModule], templateUrl: './education.component.html' })
export class EducationComponent { @Input({ required: true }) portfolio!: Portfolio; }
