import assert from 'node:assert/strict';
import { matchesUniversityBudget } from '../src/utils/universityBudget.ts';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { universityProfiles, profileCatalogueEntries, getProfileWhatsAppUrl, formatFee } from '../src/data/universityProfiles.ts';

// Independent expected values transcribed from the five supplied fee sheets.
const expected = {
  '27': { first: 9000, currency: 'EUR', semester: 4500, count: 10, totalInr: 5130000, extra: 3050 },
  '48': { first: 690000, currency: 'RUB', semester: 296000, count: 10, totalInr: 3354000, extra: 300 },
  '49': { first: 490000, currency: 'RUB', semester: 2600, count: 10, totalInr: 2570000, extra: 300 },
  '50': { first: 480000, currency: 'RUB', semester: 184000, count: 10, totalInr: 2136000, extra: 300 },
  '51': { first: 616500, currency: 'RUB', semester: 235000, count: 8, totalInr: 2308500, extra: 300 },
};
assert.equal(universityProfiles.length, 5);
assert.equal(new Set(profileCatalogueEntries.map(profile => profile.id)).size, 5);
for (const profile of universityProfiles) {
  const fee = expected[profile.id];
  assert.ok(fee, `Unexpected profile ${profile.id}`);
  assert.equal(profile.firstYear.amount, fee.first);
  assert.equal(profile.firstYear.currency, fee.currency);
  assert.equal(profile.semester.amount, fee.semester);
  assert.equal(profile.semesterCount, fee.count);
  assert.equal(profile.totalInr, fee.totalInr);
  assert.equal(profile.firstYear.inr + profile.semester.inr * profile.semesterCount, fee.totalInr);
  assert.equal(profile.extras.reduce((sum, row) => sum + row.amount, 0), fee.extra);
  assert.ok(existsSync(new URL(`../public${profile.image}`, import.meta.url)));
  const whatsapp = new URL(getProfileWhatsAppUrl(profile));
  assert.equal(whatsapp.host, 'wa.me');
  assert.equal(whatsapp.pathname, '/919901712001');
  assert.ok(whatsapp.searchParams.get('text').includes(profile.name));
  assert.ok(whatsapp.searchParams.get('text').includes(profile.programme));
  assert.ok(whatsapp.searchParams.get('text').includes('speak with an admissions expert'));
  const callback = new URL(getProfileWhatsAppUrl(profile, 'callback'));
  assert.equal(callback.host, 'wa.me');
  assert.equal(callback.pathname, '/919901712001');
  assert.ok(callback.searchParams.get('text').includes(profile.name));
  assert.ok(callback.searchParams.get('text').includes(profile.country));
  assert.ok(callback.searchParams.get('text').includes(profile.programme));
  assert.ok(callback.searchParams.get('text').includes('expert callback'));
  assert.ok(callback.searchParams.get('text').includes('arrange a suitable time'));
  assert.notEqual(callback.href, whatsapp.href);
}
assert.equal(profileCatalogueEntries.find(profile => profile.id === '51').category, 'Veterinary');
assert.equal(universityProfiles.find(profile => profile.id === '49').semester.currency, 'USD');
assert.equal(formatFee(690000, 'RUB'), 'RUB 6,90,000');
const catalogue = readFileSync(new URL('../src/data/universities.ts', import.meta.url), 'utf8');
assert.ok(catalogue.includes('...profileCatalogueEntries'));
const existingIds = [...catalogue.matchAll(/id: "(\d+)"/g)].map(match => match[1]);
for (const profile of universityProfiles) assert.ok(!existingIds.includes(profile.id), `Duplicate ID ${profile.id}`);
const dossiers = readdirSync(new URL('../content/universities/', import.meta.url)).filter(name => name.endsWith('.md'));
assert.equal(dossiers.length, 5);
for (const name of dossiers) {
  const text = readFileSync(new URL(`../content/universities/${name}`, import.meta.url), 'utf8');
  assert.ok(text.includes('### Page 1') && text.includes('### Page 2'));
  assert.ok(text.includes('do not publish or bundle'));
}
function inspectBuild(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = new URL(entry.name + (entry.isDirectory() ? '/' : ''), directory);
    if (entry.isDirectory()) inspectBuild(path);
    else {
      assert.ok(!entry.name.endsWith('.pdf'), 'Original fee sheets must not be shipped');
      if (/\.(js|html|json|md|txt)$/.test(entry.name)) {
        assert.ok(!readFileSync(path, 'utf8').includes('Doctor Dreams Admission Consulting'), 'Internal service package leaked into build');
      }
    }
  }
}
if (existsSync(new URL('../dist/', import.meta.url))) inspectBuild(new URL('../dist/', import.meta.url));
console.log('PASS: five profiles, source fees, totals, extras, programme categories, unique IDs, images, WhatsApp context, dossiers and build isolation.');

const rubFee = { amount: 690000, currency: 'RUB' };
assert.equal(matchesUniversityBudget(rubFee, { minFee: 0, maxFee: 50000 }), true);
assert.equal(matchesUniversityBudget(rubFee, { budgetActive: true, currency: '$', minFee: 0, maxFee: 1000000 }), false);
assert.equal(matchesUniversityBudget(rubFee, { budgetActive: true, currency: 'RUB', minFee: 0, maxFee: 1000000 }), true);
assert.equal(matchesUniversityBudget(rubFee, { budgetActive: true, currency: 'RUB', minFee: 0, maxFee: 500000 }), false);
assert.equal(matchesUniversityBudget(undefined, { budgetActive: true, currency: '$', minFee: 0, maxFee: 50000 }), false);
console.log('PASS: default visibility, currency-specific budgets, range exclusions and unquoted fees.');
