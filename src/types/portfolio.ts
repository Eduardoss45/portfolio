import type { ElementType } from 'react';

export type SocialPlatform = 'linkedin' | 'github' | 'portfolio' | 'behance' | 'x' | 'whatsapp';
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
  about: AboutSection;
}

export interface SocialLink {
  name: SocialPlatform;
  url: string;
  username?: string;
  icon?: ElementType;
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

export interface AboutSection {
  eyebrow: string;
  title: string;
  blocks: AboutBlock[];
}

export interface AboutBlock {
  subtitle: string;
  description: string;
}

export interface TechnologySection {
  eyebrow: string;
  title: string;
  description: string;
  groups: TechnologyGroup[];
}

export interface TechnologyGroup {
  name: string;
  technologies: string[];
}

export interface ContactSection {
  eyebrow: string;
  title: string;
  description: string;
  email: string;
  socialLinks: SocialLink[];
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface NavigationSection {
  brand: string;
  items: NavigationItem[];
}
