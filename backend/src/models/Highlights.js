const mongoose = require('mongoose');

const HighlightsSchema = new mongoose.Schema({
  items: [String]
}, { timestamps: true });

module.exports = mongoose.model('Highlights', HighlightsSchema);
