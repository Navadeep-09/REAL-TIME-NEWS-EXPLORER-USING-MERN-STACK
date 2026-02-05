const mongoose = require('mongoose');

const SavedNewsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  url: { type: String, required: true },
  urlToImage: { type: String },
  userEmail: { type: String, required: true }, // Ties the saved news to a specific user
  savedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SavedNews', SavedNewsSchema);