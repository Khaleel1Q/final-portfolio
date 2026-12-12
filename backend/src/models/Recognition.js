const mongoose = require('mongoose');

const RecognitionSchema = new mongoose.Schema({
  items: [String]
}, { timestamps: true });

module.exports = mongoose.model('Recognition', RecognitionSchema);
