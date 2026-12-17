import { fetchGitHubFile } from '@/lib/github';
import type { Profile, Project, Experience, Technology } from '@/types/portfolio';

async function loadPortfolioData<T>(fileName: string): Promise<T> {
  try {
    return await fetchGitHubFile<T>(fileName);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    throw new Error(`Failed to load ${fileName}: ${message}`, { cause: error });
  }
}

export const getProfile = (): Promise<Profile> => loadPortfolioData<Profile>('profile.json');

export const getProjects = (): Promise<Project[]> => loadPortfolioData<Project[]>('projects.json');

export const getExperience = (): Promise<Experience[]> =>
  loadPortfolioData<Experience[]>('experience.json');

export const getTechnologies = (): Promise<Technology> =>
  loadPortfolioData<Technology>('technologies.json');