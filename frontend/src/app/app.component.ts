import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { PortfolioService } from './services/portfolio.service';
import { Portfolio } from './models/portfolio.model';
import { TopbarComponent } from './components/topbar/topbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { HighlightsComponent } from './components/highlights/highlights.component';
import { EducationComponent } from './components/education/education.component';
import { CtaComponent } from './components/cta/cta.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, TopbarComponent, HeroComponent, SkillsComponent,
    ExperienceComponent, HighlightsComponent, EducationComponent,
    CtaComponent, FooterComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private service = inject(PortfolioService);
  portfolio?: Portfolio;
  loading = true;
  error = '';
  darkMode = false;

  ngOnInit() {
    this.darkMode = localStorage.getItem('portfolio-theme') === 'dark';
    this.applyTheme();
    this.service.getPortfolio().subscribe({
      next: data => { this.portfolio = data; this.loading = false; },
      error: () => {
        this.error = 'Unable to load portfolio data. Make sure MongoDB and the Express API are running.';
        this.loading = false;
      }
    });
  }

  toggleTheme() {
    this.darkMode = !this.darkMode;
    localStorage.setItem('portfolio-theme', this.darkMode ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme() {
    document.documentElement.setAttribute('data-theme', this.darkMode ? 'dark' : 'light');
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  skillGroups() {
    if (!this.portfolio) return [];
    return [
      { label: 'Frontend', items: this.portfolio.skills.frontend },
      { label: 'Architecture', items: this.portfolio.skills.architecture },
      { label: 'Performance', items: this.portfolio.skills.performance },
      { label: 'API & Data', items: this.portfolio.skills.apiData },
      { label: 'Leadership', items: this.portfolio.skills.softSkills },
      { label: 'Tools & Practices', items: this.portfolio.skills.tools }
    ]
  }
}