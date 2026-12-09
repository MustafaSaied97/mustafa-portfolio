import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync } from 'node:fs';
import { projects } from '../features/projects/data.ts';
import {
  filterProjects,
  cycleScreenshotIndex,
} from '../features/projects/selectors.ts';
test('project filters preserve ordering and include the complete catalogue', () => {
  assert.deepEqual(filterProjects(projects, 'all'), projects);
  const enterprise = filterProjects(projects, 'enterprise');
  const platforms = filterProjects(projects, 'platforms');
  assert.equal(enterprise.length + platforms.length, projects.length);
  assert.ok(enterprise.every((project) => project.filter === 'enterprise'));
  assert.ok(platforms.every((project) => project.filter === 'platforms'));
});
test('gallery wraps in both directions and handles empty galleries', () => {
  assert.equal(cycleScreenshotIndex(8, 1, 9), 0);
  assert.equal(cycleScreenshotIndex(0, -1, 9), 8);
  assert.equal(cycleScreenshotIndex(2, 10, 3), 0);
  assert.equal(cycleScreenshotIndex(0, 1, 0), 0);
});
test('published gallery assets exist and project identities are unique', () => {
  assert.equal(
    new Set(projects.map((project) => project.id)).size,
    projects.length,
  );
  for (const project of projects) {
    if (!project.screenshots) continue;
    for (const shot of project.screenshots) {
      assert.ok(existsSync('public' + shot.src), shot.src);
      assert.ok(shot.alt.length > 10);
    }
  }
  const erp = projects.find((project) => project.id === 'astc');
  assert.equal(erp?.screenshots.length, 9);
  assert.ok(erp.screenshots.every((shot) => shot.label.includes('demo data')));
});
