import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXPERIENCE_TIMELINE,
  PROJECTS,
  SKILL_CLUSTERS,
} from '../data/portfolioData';
import {
  buildMailtoUrl,
  filterExperienceDeliverables,
  filterProjects,
  filterSkillClusters,
  validateContactForm,
} from './portfolioFilters';

test('filterProjects returns all projects when category is all and filters accurately by category', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 4);
  const govProjects = filterProjects(PROJECTS, 'government');
  assert.equal(govProjects.length, 1);
  assert.equal(govProjects[0].id, 'dyd-48');
  assert.equal(filterProjects(PROJECTS, 'monitoring').length, 2);
});

test('filterSkillClusters filters clusters by domain accurately', () => {
  assert.equal(filterSkillClusters(SKILL_CLUSTERS, 'all').length, 6);
  assert.equal(filterSkillClusters(SKILL_CLUSTERS, 'operations').length, 2);
  assert.equal(filterSkillClusters(SKILL_CLUSTERS, 'monitoring').length, 2);
  assert.equal(filterSkillClusters(SKILL_CLUSTERS, 'leadership').length, 2);
});

test('filterExperienceDeliverables filters role deliverables cleanly', () => {
  const betopia = EXPERIENCE_TIMELINE[0];
  assert.equal(filterExperienceDeliverables(betopia, 'all').length, 8);
  assert.equal(filterExperienceDeliverables(betopia, 'governance').length, 2);
  assert.equal(filterExperienceDeliverables(betopia, 'monitoring').length, 2);
  assert.equal(filterExperienceDeliverables(betopia, 'operations').length, 4);
});

test('validateContactForm rejects empty or invalid inputs and accepts complete inquiries', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'bad-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Tariqul Islam',
    email: 'tariqul@example.com',
    subject: 'Admin & Project Monitoring Opportunity',
    message: 'We would like to discuss a senior operations coordination role.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoUrl encodes recipient, subject, and structured body', () => {
  const url = buildMailtoUrl('ajmainshahrir@gmail.com', {
    name: 'Nadia Rahman',
    email: 'nadia@company.com',
    subject: 'Project Monitoring Role',
    message: 'Interested in discussing your DYD-48 coordination experience.',
  });
  assert.ok(url.startsWith('mailto:ajmainshahrir@gmail.com?subject=Project%20Monitoring%20Role&body='));
  assert.ok(url.includes('Nadia%20Rahman'));
  assert.ok(url.includes('nadia%40company.com'));
});
