const express = require('express');
const router = express.Router();

const {
  getPortfolioData,
  getProfile,
  getProjects,
  getSkills,
  getEducation
} = require('../controllers/portfolioController');

const {
  submitContact,
  getMessages,
  deleteMessage
} = require('../controllers/contactController');

const { chatWithAssistant } = require('../controllers/aiController');
const { getDBStatus } = require('../config/db');

// Main comprehensive endpoint
router.get('/portfolio', getPortfolioData);

// Modular endpoints
router.get('/profile', getProfile);
router.get('/projects', getProjects);
router.get('/skills', getSkills);
router.get('/education', getEducation);

// Contact messages
router.post('/contact', submitContact);
router.get('/contact/messages', getMessages);
router.delete('/contact/messages/:id', deleteMessage);

// AI Portfolio Assistant
router.post('/ai-chat', chatWithAssistant);

// Health & DB status
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    timestamp: new Date().toISOString(),
    db: getDBStatus()
  });
});

module.exports = router;
