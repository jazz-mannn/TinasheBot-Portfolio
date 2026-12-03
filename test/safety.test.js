'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { moderationDecision, validateCandidate, createReviewQueue } = require('../src/safety');
const safe = { verdict: 'SAFE', resource: false };
const source = 'Undergraduate students may apply. Application deadline: 2027-03-01.';
const candidate = { eligibilityQuote: 'Undergraduate students may apply', dateQuote: 'Application deadline: 2027-03-01', deadline: '2027-03-01' };
const today = '2027-02-01';
test('ordinary valid output is allowed', () => assert.equal(moderationDecision(safe).action, 'allow'));
test('malformed output requires review', () => {
  for (const v of [null, {}, { verdict: 'SAFE' }, { verdict: 'ALLOW', resource: true }, { verdict: 'SAFE', resource: 'true' }])
    assert.equal(moderationDecision(v).action, 'review');
});
test('uncertain content and unverified links require review', () => {
  assert.equal(moderationDecision({ verdict: 'DODGY', resource: false }).action, 'review');
  assert.equal(moderationDecision(safe, { unverifiedLink: true }).action, 'review');
  assert.equal(moderationDecision(safe, { unsupportedMedia: true }).action, 'review');
});
test('severe classification is held', () => assert.equal(moderationDecision({ verdict: 'SEVERE', resource: false }).action, 'hold'));
test('literal eligibility and deadline evidence passes narrow checks', () => assert.equal(validateCandidate(candidate, source, today), true));
test('fabricated eligibility and deadline quotes fail', () => {
  assert.equal(validateCandidate({ ...candidate, eligibilityQuote: 'Undergraduate students are eligible' }, source, today), false);
  assert.equal(validateCandidate({ ...candidate, deadline: '2027-03-02' }, source, today), false);
});
test('expired and invalid dates fail', () => {
  assert.equal(validateCandidate(candidate, source, '2027-03-02'), false);
  assert.equal(validateCandidate(candidate, source, '2027-02-30'), false);
  assert.equal(validateCandidate({ ...candidate, deadline: '2027-02-30' }, source, today), false);
});
test('explicit exclusion is rejected even with an affirmative excerpt', () => assert.equal(validateCandidate(candidate, source + ' Some undergraduate students are not eligible.', today), false));
test('review state transitions once and cannot be silently reversed', () => {
  const q = createReviewQueue();
  const id = q.submit('uncertain-content');
  assert.equal(q.get(id).status, 'pending');
  assert.equal(q.decide(id, 'unknown'), false);
  assert.equal(q.decide(id, 'approve'), true);
  assert.equal(q.decide(id, 'reject'), false);
  assert.equal(q.get(id).status, 'approved');
  assert.equal(q.decide('missing', 'approve'), false);
});
