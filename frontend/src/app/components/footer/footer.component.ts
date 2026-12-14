import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Portfolio } from '../../models/portfolio.model';

@Component({ selector: 'app-footer', standalone: true, imports: [CommonModule], templateUrl: './footer.component.html' })
export class FooterComponent { @Input({ required: true }) portfolio!: Portfolio; }
