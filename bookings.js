const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

router.post('/', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Unable to save booking' });
  }
});

router.get('/', async (req, res) => {
  try {
    const data = await Booking.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, message: 'Unable to fetch bookings' });
  }
});

module.exports = router;
