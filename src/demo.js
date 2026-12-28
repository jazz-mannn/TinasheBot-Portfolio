'use strict';
const { moderationDecision, validateCandidate, createReviewQueue } = require('./safety');
const decision = moderationDecision({ verdict: 'SAFE', resource: true }, { unverifiedLink: true });
const queue = createReviewQueue();
const id = queue.submit(decision.reason);
console.log('Synthetic moderation:', decision, queue.get(id));
queue.decide(id, 'approve');
console.log('After simulated human approval:', queue.get(id));
const fictionalSource = 'Undergraduate students may apply. Application deadline: 2027-03-01.';
const candidate = { eligibilityQuote: 'Undergraduate students may apply', dateQuote: 'Application deadline: 2027-03-01', deadline: '2027-03-01' };
console.log('Fictional opportunity passes narrow checks:', validateCandidate(candidate, fictionalSource, '2027-02-01'));
console.log('Fictional opportunity with invented date:', validateCandidate({ ...candidate, deadline: '2027-03-02' }, fictionalSource, '2027-02-01'));

const { summarize, score } = require('./readership');
for (const [label, delays] of [
  ['Earlier reads', [60, 240, 600, 1800, 4200]],
  ['Later reads', [600, 1800, 4200, 5500, 7200]]
]) {
  const sample = summarize(10, delays, 86400);
  console.log(label, sample.cumulative, 'score', score(sample).toFixed(3));
}
