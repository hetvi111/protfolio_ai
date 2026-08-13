const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Please provide your name'], trim: true },
  email: { type: String, required: [true, 'Please provide your email'], trim: true, lowercase: true },
  subject: { type: String, default: 'Portfolio Contact' },
  message: { type: String, required: [true, 'Please write your message'] },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Message', MessageSchema);
