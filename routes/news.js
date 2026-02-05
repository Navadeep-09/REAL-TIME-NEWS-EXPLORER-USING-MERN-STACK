const express = require('express');
const router = express.Router();
const NewsHistory = require('../models/NewsHistory'); 
const SavedNews = require('../models/SavedNews'); // Make sure this path is correct

// --- HISTORY ROUTES ---

// 1. SAVE HISTORY
router.post('/history', async (req, res) => {
  const { userEmail, searchTerm } = req.body;
  if (!userEmail || !searchTerm) return res.status(400).json({ message: "Missing data" });
  try {
    await NewsHistory.updateOne({ userEmail }, { $pull: { searches: searchTerm } });
    const history = await NewsHistory.findOneAndUpdate(
      { userEmail },
      { $push: { searches: { $each: [searchTerm], $position: 0, $slice: 20 } } },
      { upsert: true, new: true }
    );
    res.status(200).json(history.searches);
  } catch (err) {
    res.status(500).json({ message: "Error saving history", error: err });
  }
});

// 2. GET HISTORY
router.get('/history/:userEmail', async (req, res) => {
  try {
    const history = await NewsHistory.findOne({ userEmail: req.params.userEmail });
    res.status(200).json(history ? history.searches : []);
  } catch (err) {
    res.status(500).json({ message: "Error fetching history", error: err });
  }
});

// 3. DELETE ONE HISTORY ITEM
router.delete('/history/item', async (req, res) => {
  const { userEmail, searchTerm } = req.body;
  try {
    const history = await NewsHistory.findOneAndUpdate(
      { userEmail },
      { $pull: { searches: searchTerm } },
      { new: true }
    );
    res.status(200).json(history ? history.searches : []);
  } catch (err) {
    res.status(500).json(history ? history.searches : []);
  }
});

// --- SAVED ARTICLES ROUTES (THE MISSING PART) ---

// 4. SAVE AN ARTICLE
router.post('/save', async (req, res) => {
  const { title, description, url, urlToImage, userEmail } = req.body;
  try {
    // Prevent saving the same article twice for the same user
    const exists = await SavedNews.findOne({ url, userEmail });
    if (exists) return res.status(200).json(exists);

    const newSave = new SavedNews({ title, description, url, urlToImage, userEmail });
    await newSave.save();
    res.status(201).json(newSave);
  } catch (err) {
    res.status(500).json({ message: "Error saving article", error: err });
  }
});

// 5. GET ALL SAVED ARTICLES FOR A USER
router.get('/saved/:userEmail', async (req, res) => {
  try {
    const savedItems = await SavedNews.find({ userEmail: req.params.userEmail }).sort({ savedAt: -1 });
    res.status(200).json(savedItems);
  } catch (err) {
    res.status(500).json({ message: "Error fetching saved news", error: err });
  }
});

// 6. UNSAVE / DELETE AN ARTICLE
router.delete('/save', async (req, res) => {
  const { url, userEmail } = req.body;
  try {
    await SavedNews.findOneAndDelete({ url, userEmail });
    res.status(200).json({ message: "Article removed" });
  } catch (err) {
    res.status(500).json({ message: "Error removing article", error: err });
  }
});

module.exports = router;