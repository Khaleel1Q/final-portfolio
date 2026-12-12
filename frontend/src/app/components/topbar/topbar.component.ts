import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Portfolio } from '../../models/portfolio.model';

@Component({
  selector: 'app-topbar', standalone: true,
  templateUrl: './topbar.component.html'
})
export class TopbarComponent {
  @Input({ required: true }) portfolio!: Portfolio;
  @Input() darkMode = false;
  @Output() navigate = new EventEmitter<string>();
  @Output() themeToggle = new EventEmitter<void>();
}
