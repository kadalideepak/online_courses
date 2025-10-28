// models/courseModel.js
const db = require("../../config/db");

// Create Course
exports.create = (title, description, instructor_id, callback) => {
  const query =
    "INSERT INTO courses (title, description, instructor_id) VALUES (?, ?, ?)";
  db.query(query, [title, description, instructor_id], callback);
};

// Get All Courses
exports.getAll = (callback) => {
  db.query(
    `SELECT c.*, u.name AS instructor_name, u.email AS instructor_email
     FROM courses c
     LEFT JOIN users u ON c.instructor_id = u.id`,
    callback
  );
};

// Get Course by ID
exports.getById = (id, callback) => {
  db.query(
    `SELECT c.*, u.name AS instructor_name, u.email AS instructor_email
     FROM courses c
     LEFT JOIN users u ON c.instructor_id = u.id
     WHERE c.id = ?`,
    [id],
    callback
  );
};

// Update Course
exports.update = (id, title, description, instructor_id, callback) => {
  const query =
    "UPDATE courses SET title=?, description=?, instructor_id=? WHERE id=?";
  db.query(query, [title, description, instructor_id, id], callback);
};

// Delete Course
exports.delete = (id, callback) => {
  db.query("DELETE FROM courses WHERE id=?", [id], callback);
};

// Get Courses by Instructor ID (FK)
exports.getByInstructorId = (instructor_id, callback) => {
  db.query(
    "SELECT * FROM courses WHERE instructor_id=?",
    [instructor_id],
    callback
  );
};
