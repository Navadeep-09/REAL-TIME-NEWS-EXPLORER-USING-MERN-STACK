const mongoose = require('mongoose');

const NewsHistorySchema = new mongoose.Schema({
  userEmail: { type: String, required: true, unique: true },
  searches: [String] // This is the array of your search terms
});

module.exports = mongoose.model('NewsHistory', NewsHistorySchema);