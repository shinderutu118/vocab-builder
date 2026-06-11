const Word = require('../models/Word');
const { fetchWordDefinition } = require('../services/dictionaryService');
const { calculateNextReview } = require('../services/spacedRepetitionService');

const USER_ID = 'test-user';

// ─── Add a new word ────────────────────────────────────────────────────────────
const addWord = async (req, res) => {
  const { word } = req.body;

  if (!word || !word.trim()) {
    return res.status(400).json({ message: 'Word is required.' });
  }

  const normalizedWord = word.trim().toLowerCase();

  // Check for duplicate
  const existing = await Word.findOne({ userId: USER_ID, word: normalizedWord });
  if (existing) {
    return res.status(409).json({ message: `"${normalizedWord}" is already in your list.` });
  }

  // Fetch definition from external API
  let wordData;
  try {
    wordData = await fetchWordDefinition(normalizedWord);
  } catch (err) {
    if (err.response?.status === 404) {
      return res.status(404).json({
        message: `"${normalizedWord}" was not found in the dictionary. Check the spelling and try again.`,
      });
    }
    return res.status(502).json({
      message: 'Could not reach the dictionary service. Please try again shortly.',
    });
  }

  const newWord = await Word.create({
    userId: USER_ID,
    ...wordData,
  });

  return res.status(201).json({ data: newWord });
};

// ─── Get all words ─────────────────────────────────────────────────────────────
const getAllWords = async (req, res) => {
  const words = await Word.find({ userId: USER_ID }).sort({ createdAt: -1 });
  return res.json({ data: words });
};

// ─── Delete a word ─────────────────────────────────────────────────────────────
const deleteWord = async (req, res) => {
  const { id } = req.params;
  const word = await Word.findOneAndDelete({ _id: id, userId: USER_ID });

  if (!word) {
    return res.status(404).json({ message: 'Word not found.' });
  }

  return res.json({ message: 'Word deleted successfully.' });
};

// ─── Get due-for-review words ──────────────────────────────────────────────────
const getDueWords = async (req, res) => {
  const now = new Date();
  const dueWords = await Word.find({
    userId: USER_ID,
    nextReviewAt: { $lte: now },
  }).sort({ nextReviewAt: 1 });

  return res.json({ data: dueWords, count: dueWords.length });
};

// ─── Submit a review result ────────────────────────────────────────────────────
const submitReview = async (req, res) => {
  const { id } = req.params;
  const { isCorrect, devMode = false } = req.body;

  if (typeof isCorrect !== 'boolean') {
    return res.status(400).json({ message: '"isCorrect" must be a boolean.' });
  }

  const word = await Word.findOne({ _id: id, userId: USER_ID });
  if (!word) {
    return res.status(404).json({ message: 'Word not found.' });
  }

  const { nextReviewAt, intervalDays } = calculateNextReview(isCorrect, devMode);

  word.nextReviewAt = nextReviewAt;
  word.intervalDays = intervalDays;
  word.lastReviewedAt = new Date();
  word.totalReviews += 1;
  if (isCorrect) {
    word.correctCount += 1;
  } else {
    word.incorrectCount += 1;
  }

  await word.save();

  return res.json({ data: word });
};

// ─── Get review stats ──────────────────────────────────────────────────────────
const getStats = async (req, res) => {
  const now = new Date();

  const [total, dueNow, neverReviewed] = await Promise.all([
    Word.countDocuments({ userId: USER_ID }),
    Word.countDocuments({ userId: USER_ID, nextReviewAt: { $lte: now } }),
    Word.countDocuments({ userId: USER_ID, totalReviews: 0 }),
  ]);

  return res.json({ data: { total, dueNow, neverReviewed, mastered: total - dueNow } });
};

module.exports = { addWord, getAllWords, deleteWord, getDueWords, submitReview, getStats };
