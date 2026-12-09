import type { Project, ProjectFilter } from './types';
export function filterProjects<T extends Project>(
  projects: readonly T[],
  filter: ProjectFilter,
): readonly T[] {
  return filter === 'all'
    ? projects
    : projects.filter((project) => project.filter === filter);
}
export function cycleScreenshotIndex(
  current: number,
  delta: number,
  count: number,
): number {
  if (!Number.isInteger(count) || count <= 0) return 0;
  return (((current + delta) % count) + count) % count;
}
