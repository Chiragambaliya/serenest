/**
 * Specialty catalog rules used by the public site and booking API.
 * Run: node scripts/test-specialties.mjs
 */
import assert from 'node:assert/strict';
import {
  BOOKABLE_SPECIALTY_IDS,
  SPECIALTIES,
  isBookableSpecialty,
  isSpecialty,
  specialtyById,
  specialtyPath,
} from '../src/lib/specialties.js';
import { ROUTE_SEO, isKnownDynamicSpaPath } from '../src/lib/seo.js';

assert.equal(SPECIALTIES.length, 22);
assert.deepEqual([...BOOKABLE_SPECIALTY_IDS], [
  'psychiatrist',
  'psychologist',
  'therapist',
  'counsellor',
]);

for (const item of SPECIALTIES) {
  assert.equal(isSpecialty(item.id), true);
  assert.equal(specialtyById(item.id)?.label, item.label);
  assert.equal(specialtyPath(item.id), `/specialties/${item.id}`);
  assert.equal(isBookableSpecialty(item.id), item.status === 'live');
  assert.ok(ROUTE_SEO[specialtyPath(item.id)]?.title);
  assert.equal(isKnownDynamicSpaPath(specialtyPath(item.id)), true);
}

assert.equal(isBookableSpecialty('cardiologist'), false);
assert.equal(isSpecialty('not-a-specialty'), false);
assert.ok(ROUTE_SEO['/specialties']);
assert.equal(isKnownDynamicSpaPath('/specialties'), true);
assert.equal(isKnownDynamicSpaPath('/specialties/not-real'), false);

console.log('specialty catalog checks passed');
