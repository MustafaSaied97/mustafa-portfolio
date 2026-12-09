export type ProjectId =
  'astc' | 'samh' | 'cezma' | 'corporate' | 'youlearnt' | 'market';
export type ProjectFilter = 'all' | 'enterprise' | 'platforms';
export interface Screenshot {
  src: string;
  label: string;
  alt: string;
}
export interface Project {
  id: ProjectId;
  category: string;
  title: string;
  intro: string;
  points: readonly string[];
  tags: readonly string[];
  url?: string;
  screenshots?: readonly Screenshot[];
  className: string;
  filter: Exclude<ProjectFilter, 'all'>;
  headline: string;
  summary: string;
  stack: string;
}
