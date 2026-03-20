export interface Project {
  id: number | string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  impact?: string[];
  isFeatured?: boolean;
}
