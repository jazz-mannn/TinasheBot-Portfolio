'use strict';

// Synthetic exercise. Input contains elapsed seconds only.
function summarize(recipientCount, elapsedSeconds, observedSeconds) {
  if (!Number.isSafeInteger(recipientCount) || recipientCount < 1 ||
      !Number.isFinite(observedSeconds) || observedSeconds < 0 ||
      !Array.isArray(elapsedSeconds) || elapsedSeconds.length > recipientCount ||
      elapsedSeconds.some(t => !Number.isFinite(t) || t < 0 || t > observedSeconds)) {
    throw new RangeError('Invalid receipt sample');
  }
  const times = [...elapsedSeconds].sort((a, b) => a - b);
  const middle = Math.floor(times.length / 2);
  const median = !times.length ? null : times.length % 2 ? times[middle] :
    (times[middle - 1] + times[middle]) / 2;
  const cumulative = [900, 3600, 14400, 86400].map(limit =>
    observedSeconds < limit ? null : times.filter(t => t <= limit).length);
  return { recipientCount, observedReads: times.length, medianSeconds: median, cumulative };
}

function score(sample) {
  const [quarter, hour, , fullDay] = sample.cumulative;
  if (fullDay === null) return null;
  return (0.25 * quarter + 0.45 * hour + 0.30 * fullDay) / sample.recipientCount;
}

module.exports = { summarize, score };
