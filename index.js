const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));
app.use(cors({ origin: '*' }));

// API routes
const apiRoutes = require('./routes/api/index');
app.use('/api', apiRoutes);

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB); // no options needed in Mongoose 6+
    console.log('✅ Connected to MongoDB');

    // Start server only after DB connection
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running on port ${process.env.PORT}`);
      console.log("Vonage API Key loaded:", process.env.VONAGE_API_KEY ? "✅" : "❌");
    });
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // stop app if DB fails
  }
};

connectDB();
