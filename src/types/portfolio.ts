export type SocialPlatform = 'linkedin' | 'github' | 'portfolio' | 'behance' | 'x';
export type ResumeLanguage = 'pt-BR' | 'en-US' | 'es-ES';

export interface Profile {
  name: string;
  headline: string;
  description: string;
  avatar: string;
  socialLinks: SocialLink[];
  resumes: Resume[];
}

export interface SocialLink {
  name: SocialPlatform;
  url: string;
  username?: string;
}

export interface Resume {
  id: string;
  title: string;
  fileUrl: string;
  language: ResumeLanguage;
  updatedAt?: Date;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  startDate: string;
  endDate: string | null;
  description: string;
  responsibilities: string[];
  technologies: string[];
}
