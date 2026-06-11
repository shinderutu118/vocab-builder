const express = require('express');
const router = express.Router();
const {
  addWord,
  getAllWords,
  deleteWord,
  getDueWords,
  submitReview,
  getStats,
} = require('../controllers/wordController');
const asyncHandler = require('../middleware/asyncHandler');

router.get('/', asyncHandler(getAllWords));
router.post('/', asyncHandler(addWord));
router.delete('/:id', asyncHandler(deleteWord));

router.get('/review/due', asyncHandler(getDueWords));
router.post('/review/:id', asyncHandler(submitReview));

router.get('/stats', asyncHandler(getStats));

module.exports = router;
