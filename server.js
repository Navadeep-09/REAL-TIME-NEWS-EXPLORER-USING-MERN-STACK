const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const newsRoutes = require('./routes/news');
dotenv.config();
const app = express();

// MODIFIED: Added specific methods to CORS to ensure DELETE works
app.use(cors({
    origin: '*', // Or 'http://localhost:3000' if you want to be specific
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/news', newsRoutes);
const PORT = process.env.PORT || 5000;

// Database Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Database Connected!'))
.catch((err) => console.log('Database Error: ' + err));

app.get('/', (req, res) => {
    res.send('News Explorer Server with Database is Running!');
});

app.listen(PORT, () => {
    console.log('Server is started on port ' + PORT);
});