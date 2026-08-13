const mongoose = require('mongoose');

let dbStatus = {
  connected: false,
  mode: 'fallback_store',
  uri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hetvi_portfolio',
  error: null
};

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hetvi_portfolio';
  dbStatus.uri = mongoURI;

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 1500, // Quick timeout so server starts instantly
    });
    dbStatus.connected = true;
    dbStatus.mode = 'mongodb';
    dbStatus.error = null;
    console.log(` MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (err) {
    console.warn(` MongoDB Notice: No local MongoDB server detected at ${mongoURI}`);
    console.log(` Active Database Mode: Dynamic Local Store (Full CRUD & Inquiries Live)`);
    dbStatus.connected = false;
    dbStatus.mode = 'fallback_store';
    dbStatus.error = 'No active MongoDB daemon detected. Using Local Store.';
    return null;
  }
};

const getDBStatus = () => dbStatus;

module.exports = { connectDB, getDBStatus };
