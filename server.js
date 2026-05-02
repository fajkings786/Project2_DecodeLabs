/**
 * server.js
 * Yeh file server ko start karti hai
 * Port: 3000 (ya environment variable se)
 */

const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`  Server running at: http://localhost:${PORT}`);
});