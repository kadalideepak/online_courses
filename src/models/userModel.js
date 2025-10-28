// models/userModel.js
const db = require("../../config/db");

// Create User
exports.create = (name, email, role, callback) => {
  const query = "INSERT INTO users (name, email, role) VALUES (?, ?, ?)";
  db.query(query, [name, email, role], callback);
};

// Get All Users
exports.getAll = (callback) => {
  db.query("SELECT * FROM users", callback);
};

// Get User By ID
exports.getById = (id, callback) => {
  db.query("SELECT * FROM users WHERE id = ?", [id], callback);
};

// Update User
exports.update = (id, name, email, role, callback) => {
  const query = "UPDATE users SET name=?, email=?, role=? WHERE id=?";
  db.query(query, [name, email, role, id], callback);
};

// Delete User
exports.delete = (id, callback) => {
  db.query("DELETE FROM users WHERE id=?", [id], callback);
};

// Get Instructors
exports.getInstructors = (callback) => {
  db.query('SELECT * FROM users WHERE role="instructor"', callback);
};

// Get Students
exports.getStudents = (callback) => {
  db.query('SELECT * FROM users WHERE role="student"', callback);
};
