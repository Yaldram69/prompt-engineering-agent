import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyTask, generateRecommendation } from '../prompt-engineer.js';

test('classifies marketing requests correctly', () => {
  const task = classifyTask('Create a LinkedIn campaign to promote my Data & AI training.');
  assert.equal(task, 'marketing');
});

test('uses no framework for simple translation requests', () => {
  const result = generateRecommendation("Translate 'Good morning' into German.");
  assert.equal(result.framework, 'No Framework Required');
});

test('selects a structured framework for comparison requests', () => {
  const result = generateRecommendation('Compare AWS and Azure and recommend which one is better for an enterprise banking data platform.');
  assert.equal(result.framework, 'RISEN');
});
