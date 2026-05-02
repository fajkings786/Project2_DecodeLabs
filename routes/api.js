/**
 * api.js
 * Saare API routes yahan hain
 * GET, POST, PUT, DELETE — sab handled
 */

const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { validateUser, validateIdParam } = require('../middleware/validate');

// ============================================
// GET /api/users — Saare users lo
// Query params: ?role=developer (filter by role)
// ============================================
router.get('/users', (req, res) => {
  try {
    let users = store.getAllUsers();

    // Role se filter karo agar query mein diya hai
    const { role } = req.query;
    if (role) {
      users = users.filter(u => u.role === role.toLowerCase());
    }

    res.status(200).json({
      success: true,
      message: `${users.length} user(s) found.`,
      count: users.length,
      data: users
    });
  } catch (err) {
    next(err);
  }
});

// ============================================
// GET /api/users/:id — Ek specific user lo
// ============================================
router.get('/users/:id', validateIdParam, (req, res, next) => {
  try {
    const user = store.getUserById(req.parsedId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: `User with ID ${req.parsedId} not found.`
      });
    }

    res.status(200).json({
      success: true,
      message: "User found.",
      data: user
    });
  } catch (err) {
    next(err);
  }
});

// ============================================
// POST /api/users — Naya user banao
// Body: { name, email, age, role }
// ============================================
router.post('/users', validateUser, (req, res, next) => {
  try {
    const { email } = req.body;

    // Duplicate email check
    if (store.isEmailTaken(email)) {
      return res.status(409).json({
        success: false,
        message: `A user with email "${email}" already exists.`
      });
    }

    // Default role agar nahi diya
    if (!req.body.role) {
      req.body.role = 'intern';
    }

    const newUser = store.createUser(req.body);

    res.status(201).json({
      success: true,
      message: "User created successfully.",
      data: newUser
    });
  } catch (err) {
    next(err);
  }
});

// ============================================
// PUT /api/users/:id — User update karo
// Body: { name, email, age, role } (sab optional)
// ============================================
router.put('/users/:id', validateIdParam, validateUser, (req, res, next) => {
  try {
    const id = req.parsedId;

    // Pehle check karo user exist karta hai ya nahi
    const existingUser = store.getUserById(id);
    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: `User with ID ${id} not found. Cannot update.`
      });
    }

    // Email duplicate check (apni email ko ignore karo)
    if (store.isEmailTaken(req.body.email, id)) {
      return res.status(409).json({
        success: false,
        message: `Another user with email "${req.body.email}" already exists.`
      });
    }

    const updatedUser = store.updateUser(id, req.body);

    res.status(200).json({
      success: true,
      message: "User updated successfully.",
      data: updatedUser
    });
  } catch (err) {
    next(err);
  }
});

// ============================================
// DELETE /api/users/:id — User delete karo
// ============================================
router.delete('/users/:id', validateIdParam, (req, res, next) => {
  try {
    const id = req.parsedId;

    const deleted = store.deleteUser(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: `User with ID ${id} not found. Cannot delete.`
      });
    }

    res.status(200).json({
      success: true,
      message: `User with ID ${id} deleted successfully.`
    });
  } catch (err) {
    next(err);
  }
});

// ============================================
// GET /api/health — Server health check
// ============================================
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running healthy.",
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

module.exports = router;