/**
 * Specialty catalog stays aligned with booking and SEO.
 * Only psychiatry is open to book. The Nov 26 all-specialty migration stays out.
 * Run: node scripts/test-specialties.mjs
 */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import {
  SPECIALTIES,
  SPECIALTY_IDS,
  isBookableSpecialty,
  isSpecialty,
  specialtyAvailabilityLabel,
  specialtyById,
  specialtyLabel,
} from '../src/lib/specialties.js';
import { ROUTE_SEO, isKnownDynamicSpaPath, renderSeoBody } from '../src/lib/seo.js';

assert.equal(SPECIALTIES.length, 22);
assert.equal(new Set(SPECIALTY_IDS).size, SPECIALTY_IDS.length);

const bookable = SPECIALTIES.filter((specialty) => specialty.status === 'live');
const comingSoon = SPECIALTIES.filter((specialty) => specialty.status === 'coming_soon');
assert.deepEqual(bookable.map((specialty) => specialty.id), ['psychiatrist']);
assert.equal(comingSoon.length, 21);

const summaries = new Set();
for (const specialty of SPECIALTIES) {
  assert.ok(specialty.id);
  assert.ok(specialty.label);
  assert.ok(specialty.status === 'live' || specialty.status === 'coming_soon', specialty.id);
  assert.ok(specialty.summary.length > 40, specialty.id);
  assert.ok(specialty.online.length >= 2, specialty.id);
  assert.ok(specialty.inPerson.length >= 2, specialty.id);
  assert.ok(specialty.license, specialty.id);
  assert.equal(summaries.has(specialty.summary), false, specialty.id);
  summaries.add(specialty.summary);
  assert.equal(isSpecialty(specialty.id), true);
  assert.equal(specialtyById(specialty.id).label, specialty.label);
  assert.equal(specialtyLabel(specialty.id), specialty.label);
  assert.equal(isBookableSpecialty(specialty.id), specialty.status === 'live');
  assert.equal(
    specialtyAvailabilityLabel(specialty.id),
    specialty.status === 'live' ? 'Open for booking' : 'Coming soon',
  );
  assert.ok(ROUTE_SEO[`/specialties/${specialty.id}`], specialty.id);
  assert.equal(isKnownDynamicSpaPath(`/specialties/${specialty.id}`), true);
  const body = renderSeoBody(`/specialties/${specialty.id}`);
  assert.match(body, new RegExp(specialty.online[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  if (specialty.status === 'live') {
    assert.match(body, new RegExp(`book\\?specialty=${specialty.id}`));
  } else {
    assert.doesNotMatch(body, /book\?specialty=/);
    assert.match(body, /coming soon/i);
  }
}

assert.equal(isSpecialty('wizard'), false);
assert.equal(isSpecialty(''), false);
assert.equal(isBookableSpecialty('cardiologist'), false);
assert.equal(isBookableSpecialty('psychologist'), false);
assert.equal(isBookableSpecialty('wizard'), false);
assert.equal(specialtyById('nope'), null);
assert.equal(isKnownDynamicSpaPath('/specialties/not-a-branch'), false);
assert.ok(ROUTE_SEO['/specialties']);
const indexBody = renderSeoBody('/specialties');
assert.match(indexBody, /cardiologist/);
assert.match(indexBody, /Coming soon/);
assert.match(indexBody, /Open for booking/);

const schema = readFileSync(new URL('../supabase/schema.sql', import.meta.url), 'utf8');
const appointmentsCheck = schema.slice(
  schema.indexOf('practitioner_type text'),
  schema.indexOf("mode             text"),
);
assert.match(appointmentsCheck, /'psychiatrist'/);
assert.doesNotMatch(appointmentsCheck, /cardiologist/);
assert.equal(
  existsSync(new URL('../supabase/migrations/2026_11_26_all_specialty_appointments.sql', import.meta.url)),
  false,
);

const server = readFileSync(new URL('../server.js', import.meta.url), 'utf8');
const bookingHandler = server.slice(
  server.indexOf("app.post('/api/bookings'"),
  server.indexOf("app.get('/api/bookings/:id'"),
);
const guardAt = bookingHandler.indexOf('isBookableSpecialty');
const fallbackAt = bookingHandler.indexOf('captureFallbackLead');
assert.ok(guardAt > 0 && fallbackAt > guardAt, 'coming-soon bookings must be rejected before the fallback lead');

console.log('specialties catalog: ok');
