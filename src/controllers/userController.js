const User = require("../models/userModel");

// Create User
exports.createUser = (req, res) => {
  const { name, email, role } = req.body;
  User.create(name, email, role, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "User created", id: result.insertId });
  });
};

// Get All Users
exports.getAllUsers = (req, res) => {
  User.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Get User by ID
exports.getUserById = (req, res) => {
  const { id } = req.params;
  User.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "User not found" });
    res.json(results[0]);
  });
};

// Update User
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { name, email, role } = req.body;
  User.update(id, name, email, role, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User updated successfully" });
  });
};

// Delete User
exports.deleteUser = (req, res) => {
  const { id } = req.params;
  User.delete(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User deleted successfully" });
  });
};

// Instructors & Students
exports.getInstructors = (req, res) => {
  User.getInstructors((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getStudents = (req, res) => {
  User.getStudents((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};
