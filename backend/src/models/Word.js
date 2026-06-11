const mongoose = require('mongoose');

const wordSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      default: 'test-user',
      index: true,
    },
    word: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    definition: {
      type: String,
      required: true,
    },
    example: {
      type: String,
      default: '',
    },
    partOfSpeech: {
      type: String,
      default: '',
    },
    phonetic: {
      type: String,
      default: '',
    },
    // Spaced Repetition fields
    nextReviewAt: {
      type: Date,
      default: Date.now, // Due immediately on first add
    },
    intervalDays: {
      type: Number,
      default: 0, // 0 = never reviewed yet
    },
    correctCount: {
      type: Number,
      default: 0,
    },
    incorrectCount: {
      type: Number,
      default: 0,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
    lastReviewedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for userId + word uniqueness
wordSchema.index({ userId: 1, word: 1 }, { unique: true });

// Index for efficient due-review queries
wordSchema.index({ userId: 1, nextReviewAt: 1 });

const Word = mongoose.model('Word', wordSchema);

module.exports = Word;
