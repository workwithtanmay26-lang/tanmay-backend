const express = require('express');
const router = express.Router();

// Placeholder endpoint. Connect a Review model/database when needed.
router.get('/', (req, res) => res.json([]));
router.post('/', (req, res) => res.status(201).json({ success: true }));

module.exports = router;
