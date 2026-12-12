import { Component, Input } from '@angular/core';
import { Portfolio } from '../../models/portfolio.model';

@Component({ selector: 'app-cta', standalone: true, templateUrl: './cta.component.html' })
export class CtaComponent { @Input({ required: true }) portfolio!: Portfolio; }
