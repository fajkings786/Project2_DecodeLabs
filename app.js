/**
 * app.js
 * Express application ka configuration
 * Middleware, routes, error handlers yahan set hote hain
 */

const express = require('express');
const cors = require('cors'); // <-- CORS package import kiya
const apiRoutes = require('./routes/api');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();

// ============================================
// MIDDLEWARE
// ============================================

// CORS enable kiya — ab koi bhi frontend is API ko call kar sakta hai
app.use(cors());

// Incoming JSON data ko parse karo
app.use(express.json());

// Incoming URL-encoded data ko parse karo
app.use(express.urlencoded({ extended: true }));

// Har request pe log karo (simple logger)
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// ============================================
// ROUTES
// ============================================

// API routes — sab /api ke neeche
app.use('/api', apiRoutes);

// Root route — simple welcome message
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to DecodeLabs Project 2 — Backend API.",
    endpoints: {
      "GET /api/health": "Check server health",
      "GET /api/users": "Get all users (optional ?role=filter)",
      "GET /api/users/:id": "Get user by ID",
      "POST /api/users": "Create new user",
      "PUT /api/users/:id": "Update user by ID",
      "DELETE /api/users/:id": "Delete user by ID"
    },
    note: "Open test-dashboard.html in your browser to test all endpoints visually."
  });
});

// ============================================
// ERROR HANDLING
// ============================================

// 404 — jab koi route match nahi hota
app.use(notFoundHandler);

// Global error handler — sab errors yahan aate hain
app.use(errorHandler);

module.exports = app;