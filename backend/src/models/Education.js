const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
  qualification: { type: String, required: true },
  institution: String,
  period: String
}, { timestamps: true });

module.exports = mongoose.model('Education', EducationSchema);
