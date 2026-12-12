const express = require('express');
const Profile = require('../models/Profile');
const Skills = require('../models/Skills');
const Experience = require('../models/Experience');
const Highlights = require('../models/Highlights');
const Education = require('../models/Education');
const Recognition = require('../models/Recognition');

const router = express.Router();

async function getPortfolio() {
  const [profile, skills, experience, highlights, education, recognition] = await Promise.all([
    Profile.findOne().lean(),
    Skills.findOne().lean(),
    Experience.find().lean(),
    Highlights.findOne().lean(),
    Education.find().lean(),
    Recognition.findOne().lean()
  ]);

  if (!profile) return null;

  return {
    name: profile.name,
    title: profile.title,
    tagline: profile.tagline,
    contact: profile.contact,
    summary: profile.summary,
    skills: skills || {},
    experience,
    highlights: highlights?.items || [],
    education,
    recognition: recognition?.items || []
  };
}

router.get('/profile', async (_req, res) => {
  try {
    const profile = await Profile.findOne().lean();
    if (!profile) return res.status(404).json({ message: 'Profile data not found.' });
    res.json({
      name: profile.name,
      title: profile.title,
      tagline: profile.tagline,
      contact: profile.contact,
      summary: profile.summary
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/skills', async (_req, res) => {
  try {
    res.json((await Skills.findOne().lean()) || {});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/experience', async (_req, res) => {
  try {
    res.json(await Experience.find().lean());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/highlights', async (_req, res) => {
  try {
    const highlights = await Highlights.findOne().lean();
    res.json(highlights?.items || []);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/education', async (_req, res) => {
  try {
    res.json(await Education.find().lean());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/recognition', async (_req, res) => {
  try {
    const recognition = await Recognition.findOne().lean();
    res.json(recognition?.items || []);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', async (_req, res) => {
  try {
    const data = await getPortfolio();
    if (!data) return res.status(404).json({ message: 'Portfolio data not found. Run npm run seed.' });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/', async (req, res) => {
  try {
    const profileUpdate = {
      name: req.body.name,
      title: req.body.title,
      tagline: req.body.tagline,
      summary: req.body.summary,
      contact: req.body.contact
    };

    await Promise.all([
      Profile.findOneAndUpdate({}, profileUpdate, { new: true, upsert: true, runValidators: true }),
      Skills.findOneAndUpdate({}, req.body.skills || {}, { new: true, upsert: true, runValidators: true }),
      Highlights.findOneAndUpdate({}, { items: req.body.highlights || [] }, { new: true, upsert: true, runValidators: true }),
      Recognition.findOneAndUpdate({}, { items: req.body.recognition || [] }, { new: true, upsert: true, runValidators: true })
    ]);

    if (Array.isArray(req.body.experience)) {
      await Experience.deleteMany({});
      if (req.body.experience.length) await Experience.insertMany(req.body.experience);
    }
    if (Array.isArray(req.body.education)) {
      await Education.deleteMany({});
      if (req.body.education.length) await Education.insertMany(req.body.education);
    }

    res.json(await getPortfolio());
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;