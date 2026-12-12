const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: String,
  period: String,
  location: String,
  bullets: [String]
}, { timestamps: true });

module.exports = mongoose.model('Experience', ExperienceSchema);
