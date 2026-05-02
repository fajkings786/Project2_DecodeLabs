/**
 * errorHandler.js
 * Global error handling middleware
 * Jab bhi koi unexpected error aaye, yeh catch karega
 */

function errorHandler(err, req, res, next) {
  console.error("=== SERVER ERROR ===");
  console.error(`Time: ${new Date().toISOString()}`);
  console.error(`Method: ${req.method} | Path: ${req.path}`);
  console.error(`Error: ${err.message}`);
  console.error(err.stack);
  console.error("====================");

  // Production mein stack trace nahi bhejna chahiye
  const isDev = process.env.NODE_ENV !== 'production';

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Something went wrong on the server.",
    ...(isDev && { stack: err.stack })
  });
}

/**
 * 404 handler — jab koi route match nahi karta
 */
function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.path} — Route not found.`
  });
}

module.exports = {
  errorHandler,
  notFoundHandler
};