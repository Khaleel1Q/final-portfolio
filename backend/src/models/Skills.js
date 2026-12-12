const mongoose = require('mongoose');

const SkillsSchema = new mongoose.Schema({
  frontend: [String],
  architecture: [String],
  performance: [String],
  apiData: [String],
  softSkills: [String],
  tools: [String]
}, { timestamps: true });

module.exports = mongoose.model('Skills', SkillsSchema);
