import test from 'node:test';
import assert from 'node:assert/strict';
import { getProject, getSkill, projects, skills } from '../src/data/projects.js';
import { topics } from '../src/data/topics.js';
import { timeline } from '../src/data/timeline.js';

test('project URLs are unique and existing links resolve', () => {
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  for (const id of [1, 2, 3, 4, 5]) assert.ok(getProject(String(id)));
  for (const topic of topics) assert.ok(getProject(topic.project), topic.label);
  for (const entry of timeline) {
    if (entry.project) assert.ok(getProject(entry.project), entry.title);
  }
});

test('each skill has work to show and each case identifies its stage', () => {
  for (const skill of skills) assert.ok(projects.some(p => p.skill === skill.id), skill.title);
  for (const project of projects) {
    assert.ok(getSkill(project.skill), project.title);
    assert.ok(project.stage && project.notes.length > 0, project.title);
  }
});
