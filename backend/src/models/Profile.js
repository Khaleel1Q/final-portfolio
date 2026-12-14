const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String, required: true },
  tagline: String,
  summary: String,
  contact: {
    location: String,
    phone: String,
    email: String,
    linkedin: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Profile', ProfileSchema);
