require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { connectDB } = require('./config/db');
const { seedMongoDBIfEmpty } = require('./services/dataService');
const apiRoutes = require('./routes/api');

const app = express();
let PORT = parseInt(process.env.PORT, 10) || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static assets (e.g. resume PDF)
app.use('/public', express.static(path.join(__dirname, '../')));
app.use(express.static(path.join(__dirname, '../client/public')));
app.use(express.static(path.join(__dirname, '../client/dist')));

// Request logging middleware
app.use((req, res, next) => {
  if (!req.originalUrl.startsWith('/assets/')) {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
  }
  next();
});

// API Routes
app.use('/api', apiRoutes);

// SPA fallback: Serve index.html for any unmatched route
app.get('*', (req, res) => {
  const distIndex = path.join(__dirname, '../client/dist/index.html');
  res.sendFile(distIndex, (err) => {
    if (err) {
      res.status(200).json({
        name: 'Hetvi Malaviya Full-Stack Portfolio API',
        status: 'Running',
        version: '1.0.0',
        note: 'Frontend build not found or accessing API directly. Run npm run build:client to build frontend bundle.'
      });
    }
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'production' ? null : err.message
  });
});

// Start listening function with graceful port error recovery
function startListening(portToTry) {
  const server = app.listen(portToTry, async () => {
    console.log(`====================================================`);
    console.log(` 🚀 Portfolio Full-Stack Application is live!`);
    console.log(` 🌐 URL: http://localhost:${portToTry}`);
    console.log(` 🔌 API: http://localhost:${portToTry}/api/portfolio`);
    console.log(`====================================================`);
    
    await connectDB();
    await seedMongoDBIfEmpty();
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`⚠️ Port ${portToTry} is currently in use.`);
      console.log(`🔄 Retrying on port ${portToTry + 1}...`);
      startListening(portToTry + 1);
    } else {
      console.error('Server startup error:', err);
    }
  });
}

startListening(PORT);
