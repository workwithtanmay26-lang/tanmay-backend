const express = require('express');
const router = express.Router();
const Review = require('./Review');   // ← बदला हुआ

router.get('/', async (req, res) => {
  const reviews = await Review.find().sort({ createdAt: -1 });
  res.json(reviews);
});

router.post('/', async (req, res) => {
  const review = new Review(req.body);
  await review.save();
  res.json(review);
});

module.exports = router;
