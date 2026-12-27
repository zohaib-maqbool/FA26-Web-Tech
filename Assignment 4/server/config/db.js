const mongoose = require('mongoose');
// Connect Mongoose to the MongoDB database configured in .env.
module.exports = async function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is missing from .env');
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected successfully.');
};
