'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { summarize, score } = require('../src/readership');

test('unfinished windows stay unknown', () => {
  const sample = summarize(8, [40, 900], 950);
  assert.deepEqual(sample.cumulative, [2, null, null, null]);
  assert.equal(score(sample), null);
});
test('counts are cumulative and the median is independent of input order', () => {
  const input = [14400, 900, 3600, 86400];
  const sample = summarize(8, input, 90000);
  assert.deepEqual(sample.cumulative, [1, 2, 3, 4]);
  assert.equal(sample.medianSeconds, 9000);
  assert.equal(input[0], 14400);
});
test('earlier reads score higher at the same 24-hour total', () => {
  assert.ok(score(summarize(10, [20, 300], 86400)) > score(summarize(10, [5000, 6000], 86400)));
});
test('an empty completed window and missing data have different meanings', () => {
  assert.equal(score(summarize(20, [], 86400)), 0);
  assert.equal(summarize(20, [], 86400).medianSeconds, null);
  assert.throws(() => summarize(0, [], 86400), RangeError);
  assert.throws(() => summarize(1, [10, 11], 60), RangeError);
  assert.throws(() => summarize(2, [61], 60), RangeError);
});
