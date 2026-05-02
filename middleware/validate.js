/**
 * validate.js
 * Request data ko validate karne ka middleware
 * Har endpoint ke liye alag validation rules
 */

/**
 * User create/update ke liye validation
 * Check karta hai: name, email, age, role sab sahi hain ya nahi
 */
function validateUser(req, res, next) {
  const errors = [];
  const { name, email, age, role } = req.body;

  // Name check — required, minimum 2 characters
  if (!name || typeof name !== 'string') {
    errors.push("Name is required and must be a string.");
  } else if (name.trim().length < 2) {
    errors.push("Name must be at least 2 characters long.");
  } else if (name.trim().length > 50) {
    errors.push("Name cannot exceed 50 characters.");
  }

  // Email check — required, basic format validation
  if (!email || typeof email !== 'string') {
    errors.push("Email is required and must be a string.");
  } else {
    // Simple regex se email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      errors.push("Please provide a valid email address.");
    }
  }

  // Age check — required, number, 16-100 range
  if (age === undefined || age === null) {
    errors.push("Age is required.");
  } else if (typeof age !== 'number' || !Number.isInteger(age)) {
    errors.push("Age must be a whole number.");
  } else if (age < 16 || age > 100) {
    errors.push("Age must be between 16 and 100.");
  }

  // Role check — optional, lekin agar diya hai toh valid hona chahiye
  const validRoles = ['developer', 'designer', 'manager', 'admin', 'intern'];
  if (role !== undefined) {
    if (typeof role !== 'string') {
      errors.push("Role must be a string.");
    } else if (!validRoles.includes(role.toLowerCase())) {
      errors.push(`Role must be one of: ${validRoles.join(', ')}`);
    }
  }

  // Agar errors hain, toh aage na jaye — 400 Bad Request bhej de
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors: errors
    });
  }

  // Sab sahi hai — trimmed values set kar ke aage badh
  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  req.body.age = age;
  if (role) req.body.role = role.toLowerCase();

  next();
}

/**
 * URL parameter mein ID check — number hona chahiye
 */
function validateIdParam(req, res, next) {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID. ID must be a positive integer."
    });
  }

  // Parsed ID ko request mein attach kar dete hain
  req.parsedId = id;
  next();
}

module.exports = {
  validateUser,
  validateIdParam
};