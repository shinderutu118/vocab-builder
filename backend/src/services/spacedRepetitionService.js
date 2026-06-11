/**
 * Spaced Repetition Engine
 *
 * Dev Test Mode uses minute-based intervals instead of days:
 *   "Got it right" → next review in 3 minutes
 *   "Needs work"   → next review in 1 minute
 *
 * Production (dev mode OFF):
 *   "Got it right" → next review in 3 days
 *   "Needs work"   → next review in 1 day
 */

const INTERVALS = {
  production: {
    correct: 3,    // days
    incorrect: 1,  // days
  },
  devMode: {
    correct: 3,    // minutes
    incorrect: 1,  // minutes
  },
};

/**
 * Calculates the next review date based on the result and mode.
 * @param {boolean} isCorrect - Whether the user got it right
 * @param {boolean} devMode   - Whether dev/test mode is active
 * @returns {{ nextReviewAt: Date, intervalDays: number }}
 */
const calculateNextReview = (isCorrect, devMode = false) => {
  const now = new Date();

  if (devMode) {
    const minutes = isCorrect
      ? INTERVALS.devMode.correct
      : INTERVALS.devMode.incorrect;
    const nextReviewAt = new Date(now.getTime() + minutes * 60 * 1000);
    return { nextReviewAt, intervalDays: minutes }; // intervalDays = minutes in dev mode
  }

  const days = isCorrect
    ? INTERVALS.production.correct
    : INTERVALS.production.incorrect;

  const nextReviewAt = new Date(now);
  nextReviewAt.setDate(nextReviewAt.getDate() + days);

  return { nextReviewAt, intervalDays: days };
};

/**
 * Checks if a word is currently due for review.
 * @param {Date} nextReviewAt
 * @returns {boolean}
 */
const isDueForReview = (nextReviewAt) => {
  return new Date() >= new Date(nextReviewAt);
};

module.exports = { calculateNextReview, isDueForReview, INTERVALS };
