import { Profile } from './profile.model';
import { Skills } from './skills.model';
import { Experience } from './experience.model';
import { Education } from './education.model';

export interface Portfolio extends Profile {
  skills: Skills;
  experience: Experience[];
  highlights: string[];
  education: Education[];
  recognition: string[];
}

export type { Profile, Skills, Experience, Education };