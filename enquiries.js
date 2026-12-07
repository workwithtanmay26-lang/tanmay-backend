const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

router.post('/', async (req, res) => {
  try {
    const enquiry = new Enquiry(req.body);
    await enquiry.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Unable to save enquiry' });
  }
});

router.get('/', async (req, res) => {
  try {
    const data = await Enquiry.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, message: 'Unable to fetch enquiries' });
  }
});

module.exports = router;
