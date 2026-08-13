const dataService = require('../services/dataService');
const { getDBStatus } = require('../config/db');

// @desc    Submit contact message
// @route   POST /api/contact
exports.submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and message content'
      });
    }

    // Basic email format check
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }

    const saved = await dataService.saveMessage({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject ? subject.trim() : 'Portfolio Contact',
      message: message.trim()
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been stored in the database successfully.',
      storageMode: getDBStatus().mode,
      data: saved
    });
  } catch (error) {
    console.error('Error submitting contact form:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to save message to database',
      error: error.message
    });
  }
};

// @desc    Get all messages (Admin / Recruiter Inbox View)
// @route   GET /api/contact/messages
exports.getMessages = async (req, res) => {
  try {
    const messages = await dataService.getMessages();
    res.status(200).json({
      success: true,
      count: messages.length,
      dbStatus: getDBStatus(),
      data: messages
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a message
// @route   DELETE /api/contact/messages/:id
exports.deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    await dataService.deleteMessage(id);
    res.status(200).json({
      success: true,
      message: 'Message deleted from database'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
