const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  name: String,
  category: String,
  description: String,
  price: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Service', ServiceSchema);
