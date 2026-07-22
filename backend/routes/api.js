const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const Project = require('../models/Project');
const BlogPost = require('../models/BlogPost');
const ContactMessage = require('../models/ContactMessage');

router.get('/services', async (req, res) => {
  try {
    const services = await Service.findAll();
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.findAll();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

router.get('/blog', async (req, res) => {
  try {
    const posts = await BlogPost.findAll();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch blog posts' });
  }
});

router.post('/contact', async (req, res) => {
  try {
    const { name, email, company, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const savedMessage = await ContactMessage.create({
      name,
      email,
      company: company || null,
      message,
    });

    res.status(201).json({ success: true, data: savedMessage });
  } catch (error) {
    console.error('Failed to save contact message:', error);
    res.status(500).json({ error: 'Failed to save contact message' });
  }
});

module.exports = router;
