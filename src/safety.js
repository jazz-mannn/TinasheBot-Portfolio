'use strict';

// Trust and media flags are synthetic inputs, not live URL checks.
function moderationDecision(model, { unverifiedLink = false, unsupportedMedia = false } = {}) {
  const valid = model && ['SAFE', 'DODGY', 'SEVERE'].includes(model.verdict)
    && typeof model.resource === 'boolean';
  if (!valid) return { action: 'review', reason: 'invalid-model-output' };
  if (model.verdict === 'SEVERE') return { action: 'hold', reason: 'severe-classification' };
  if (model.verdict !== 'SAFE' || unverifiedLink || unsupportedMedia) {
    return { action: 'review', reason: 'uncertain-content' };
  }
  return { action: 'allow', reason: 'validated-model-output' };
}

function validDate(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const t = Date.parse(s + 'T00:00:00Z');
  return Number.isFinite(t) && new Date(t).toISOString().slice(0, 10) === s;
}
function normalize(s) {
  return typeof s === 'string' ? s.toLowerCase().replace(/\s+/g, ' ').trim() : '';
}
function quotePresent(source, quote) {
  const q = normalize(quote);
  return q.length >= 8 && normalize(source).includes(q);
}
// Literal evidence checks only; no claim of full eligibility.
function validateCandidate(candidate, source, today) {
  if (!candidate || !validDate(today) || !validDate(candidate.deadline)) return false;
  if (candidate.deadline < today) return false;
  if (!quotePresent(source, candidate.eligibilityQuote) || !quotePresent(source, candidate.dateQuote)) return false;
  const eligibility = normalize(candidate.eligibilityQuote);
  if (!/\bundergraduate students\b/.test(eligibility) || !/\b(?:may apply|are eligible)\b/.test(eligibility)) return false;
  if (/\b(?:not eligible|cannot apply|ineligible|postgraduate only|only postgraduate)\b/i.test(source)) return false;
  const dateQuote = normalize(candidate.dateQuote);
  return /\b(?:deadline|apply by)\b/.test(dateQuote) && dateQuote.includes(candidate.deadline);
}
// Demonstration only: no authentication, messaging or persistence.
function createReviewQueue() {
  const records = new Map();
  let next = 1;
  return {
    submit(reason) {
      const id = 'review-' + next++;
      records.set(id, { status: 'pending', reason });
      return id;
    },
    decide(id, decision) {
      const record = records.get(id);
      if (!record || record.status !== 'pending' || !['approve', 'reject'].includes(decision)) return false;
      records.set(id, { ...record, status: decision === 'approve' ? 'approved' : 'rejected' });
      return true;
    },
    get(id) {
      const record = records.get(id);
      return record ? { ...record } : null;
    }
  };
}
module.exports = { moderationDecision, validateCandidate, createReviewQueue };
