export interface Profile {
  name: string;
  title: string;
  tagline: string;
  summary: string;
  contact: {
    location: string;
    phone: string;
    email: string;
    linkedin?: string;
  };
}
