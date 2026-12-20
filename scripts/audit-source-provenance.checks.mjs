import test from 'node:test';
import assert from 'node:assert/strict';
import { auditSourceProvenance as audit } from './audit-source-provenance.mjs';

const row = (id, suffix) => ({id, url:'https://example.org/' + suffix});
const p = (...ids) => ({sourceIds:ids});
test('exact ID and exact link match, URL-only remains just a lead', () => {
  const x = audit([row('a','1'),row('b','1'),row('c','3')],[row('a','1')],[p('a'),p('b','c')]);
  assert.deepEqual(x.sourceMatches.map(i => i.kind),['exactIdAndUrl','locatorOnly','noReviewMatch']);
  assert.equal(x.summary.sharedSourceLocatorGroups,1);
  assert.equal(x.summary.positionsWithDistinctIdsSharingLocator,0);
});
test('ID mismatch cannot be rescued by a different ID at the right link', () => {
  const x = audit([row('s','new')],[row('s','old'),row('other','new')],[]);
  assert.equal(x.sourceMatches[0].kind,'sameIdConflictOrInvalid');
  assert.equal(x.issues[0].code,'same_id_locator_conflict');
});
test('two alternative review IDs at the same locator are ambiguous', () => {
  const x = audit([row('new','x')],[row('r1','x'),row('r2','x')],[]);
  assert.equal(x.sourceMatches[0].kind,'ambiguousLocatorOnly');
});
test('does not silently collapse different fragments, queries or trailing slashes', () => {
  const x = audit([row('s','doc#p1'),row('t','doc?x=3'),row('u','doc/')],[row('a','doc#p2'),row('b','doc?x=4'),row('c','doc')],[]);
  assert.equal(x.summary.matches.noReviewMatch,3);
});
test('repeat of one ID and two IDs sharing a link are separate position flags', () => {
  const x = audit([row('a','x'),row('b','x'),row('c','y')],[],[p('a','a'),p('a','b'),p('a','a','b'),p('a','c')]);
  assert.equal(x.summary.positionsWithRepeatedId,2);
  assert.equal(x.summary.positionsWithDistinctIdsSharingLocator,2);
});
test('duplicates in either table never select the last row', () => {
  const x=audit([row('a','1'),row('a','2'),row('b','3')],[row('b','3'),row('b','3')],[p('a','b')]);
  assert.equal(x.summary.matches.ambiguousId,3); assert.equal(x.summary.structuralErrors,2);
});
test('missing reference, missing array and malformed source or review locator raise a diagnostic', () => {
  const x=audit([{id:'s',url:'about:blank'}],[{id:'r',url:'https://user:pass@example.org'}],[p('unknown'),{}]);
  assert.equal(x.summary.matches.invalidSource,1);
  assert.deepEqual(x.issues.map(s=>s.code).sort(),['invalid_source_ids','invalid_url','invalid_url','unresolved_reference']);
});
test('empty ID and null row are not allowed and inputs stay unchanged', () => {
  const s = [null,row('','x'),row('a','3')], r = [row('a','3')], ps=[p('a')];
  const before=JSON.stringify([s,r,ps]); const x=audit(s,r,ps);
  assert.equal(x.summary.matches.invalidSource,2); assert.equal(x.summary.matches.exactIdAndUrl,1);
  assert.equal(JSON.stringify([s,r,ps]),before);
});
