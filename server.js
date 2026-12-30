require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/course-api';

const start = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`Connected to MongoDB (${mongoose.connection.host} / ${mongoose.connection.name})`);
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

start();
