const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Registration Route
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const newUser = new User({ username, email, password });
        await newUser.save();
        res.status(201).json({ message: "User created successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Login Route
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        
        if (!user || user.password !== password) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        // FIXED LINE BELOW: Now sending both username and email
        res.json({ 
            message: "Login successful!", 
            username: user.username, 
            email: user.email 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;