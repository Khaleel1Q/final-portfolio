import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, map, Observable } from 'rxjs';
import { Education, Experience, Portfolio, Profile, Skills } from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private http = inject(HttpClient);
  private api = 'https://final-portfolio-ohg3.onrender.com/api/portfolio';

  getProfile(): Observable<Profile> {
    return this.http.get<Profile>(`${this.api}/profile`);
  }

  getSkills(): Observable<Skills> {
    return this.http.get<Skills>(`${this.api}/skills`);
  }

  getExperience(): Observable<Experience[]> {
    return this.http.get<Experience[]>(`${this.api}/experience`);
  }

  getHighlights(): Observable<string[]> {
    return this.http.get<string[]>(`${this.api}/highlights`);
  }

  getEducation(): Observable<Education[]> {
    return this.http.get<Education[]>(`${this.api}/education`);
  }

  getRecognition(): Observable<string[]> {
    return this.http.get<string[]>(`${this.api}/recognition`);
  }

  getPortfolio(): Observable<Portfolio> {
    return forkJoin({
      profile: this.getProfile(),
      skills: this.getSkills(),
      experience: this.getExperience(),
      highlights: this.getHighlights(),
      education: this.getEducation(),
      recognition: this.getRecognition()
    }).pipe(map(({ profile, ...sections }) => ({ ...profile, ...sections })));
  }
}