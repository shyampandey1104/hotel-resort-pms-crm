import test from 'node:test';
import assert from 'node:assert/strict';
import { loadStore } from '../src/db/store.js';

test('seed store initializes all ERP modules', () => {
  const store = loadStore();
  const keys = Object.keys(store);
  assert.ok(keys.length >= 4, 'Should contain at least 4 modules');
  for (const k of keys) {
    assert.ok(Array.isArray(store[k]) && store[k].length > 0, `Module ${k} should have seed records`);
  }
});
