/**
 * store.js
 * In-memory data store — database ki jagah yeh use kar rahe hain
 * Jab server restart hoga, data reset ho jayega (expected behaviour for this project)
 */

// Users ka array — har user ek object hai
const users = [
  {
    id: 1,
    name: "Ahmed Khan",
    email: "ahmed@example.com",
    age: 22,
    role: "developer"
  },
  {
    id: 2,
    name: "Sara Ali",
    email: "sara@example.com",
    age: 25,
    role: "designer"
  },
  {
    id: 3,
    name: "Usman Tariq",
    email: "usman@example.com",
    age: 28,
    role: "manager"
  }
];

// Auto-increment ID tracker
let nextId = 4;

/**
 * Sab users return karta hai
 */
function getAllUsers() {
  return [...users];
}

/**
 * ID se ek user dhundta hai
 * @param {number} id — user ka ID
 * @returns {object|null} — user ya null agar nahi mila
 */
function getUserById(id) {
  const user = users.find(u => u.id === id);
  return user ? { ...user } : null;
}

/**
 * Naya user create karta hai
 * @param {object} userData — { name, email, age, role }
 * @returns {object} — created user
 */
function createUser(userData) {
  const newUser = {
    id: nextId++,
    ...userData
  };
  users.push(newUser);
  return { ...newUser };
}

/**
 * ID se user update karta hai
 * @param {number} id — user ka ID
 * @param {object} updates — fields to update
 * @returns {object|null} — updated user ya null
 */
function updateUser(id, updates) {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return null;

  // ID kabhi update nahi hoga
  const { id: _, ...safeUpdates } = updates;
  users[index] = { ...users[index], ...safeUpdates };
  return { ...users[index] };
}

/**
 * ID se user delete karta hai
 * @param {number} id — user ka ID
 * @returns {boolean} — true agar delete ho gaya, false agar nahi mila
 */
function deleteUser(id) {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return false;

  users.splice(index, 1);
  return true;
}

/**
 * Email check — duplicate nahi hona chahiye
 * @param {string} email
 * @param {number|null} excludeId — update mein apni email ignore karne ke liye
 * @returns {boolean}
 */
function isEmailTaken(email, excludeId = null) {
  return users.some(u => u.email.toLowerCase() === email.toLowerCase() && u.id !== excludeId);
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  isEmailTaken
};