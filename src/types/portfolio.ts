export type ProjectCategory =
  | 'All'
  | 'Full-Stack / .NET'
  | 'Node.js / Express'
  | 'Frontend'
  | 'Databases';

export interface ProjectItem {
  id: string;
  title: string;
  repoLabel: string;
  category: Exclude<ProjectCategory, 'All'>;
  timeline: string;
  summary: string;
  role: string;
  techStack: string[];
  architectureHighlights: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  locationOrMode: string;
  type: 'experience' | 'education' | 'training';
  highlights: string[];
  badge?: string;
}

export interface ProfileData {
  name: string;
  headline: string;
  location: string;
  availability: string;
  positioning: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  email: string;
  resumeUrl: string;
}
