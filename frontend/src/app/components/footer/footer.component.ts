import { Component, Input } from '@angular/core';
import { Portfolio } from '../../models/portfolio.model';

@Component({ selector: 'app-footer', standalone: true, templateUrl: './footer.component.html' })
export class FooterComponent { @Input({ required: true }) portfolio!: Portfolio; }
