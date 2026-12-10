export type SocialPlatform = 'linkedin' | 'github' | 'portfolio' | 'behance' | 'x';
export type ResumeLanguage = 'pt-BR' | 'en-US' | 'es-ES';
export type ProjectCategory =
  | 'personal-product'
  | 'technical-challenge'
  | 'engineering-lab'
  | 'completed-project';
export type ProjectStatus = 'in-development' | 'completed' | 'archived';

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
  endDate: null;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  technologies: string[];
  repositoryUrl?: string;
  demoUrl?: string;
  coverImage?: string;
}
