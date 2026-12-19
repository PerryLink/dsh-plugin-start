import test from 'node:test';
import assert from 'node:assert/strict';
import { START_TEMPLATE_V2, validateGeneratedStarterManifest } from '../src/v2-template-baseline.mjs';

test('validateGeneratedStarterManifest enforces ESM and dsh 0.3.0 baseline', () => {
  assert.equal(START_TEMPLATE_V2.cordisVersion, '4.2.1');
  assert.equal(
    validateGeneratedStarterManifest({ type: 'module', engines: { dsh: '>=0.3.0-rc.3 <0.4.0' } }).valid,
    true,
  );
  assert.equal(validateGeneratedStarterManifest({ type: 'commonjs', engines: { dsh: '^0.1.7' } }).valid, false);
});
