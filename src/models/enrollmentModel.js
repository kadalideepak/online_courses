const db = require("../../config/db");

const Enrollment = {
  getAll: (callback) => {
    db.query("SELECT * FROM enrollments", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM enrollments WHERE id = ?", [id], callback);
  },

  create: (data, callback) => {
    db.query(
      "INSERT INTO enrollments (course_id, student_id) VALUES (?, ?)",
      [data.course_id, data.student_id],
      callback
    );
  },

  update: (id, data, callback) => {
    db.query(
      "UPDATE enrollments SET course_id=?, student_id=? WHERE id=?",
      [data.course_id, data.student_id, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM enrollments WHERE id=?", [id], callback);
  },

  // ✅ Get all enrollments for one course
  getByCourseId: (courseId, callback) => {
    db.query(
      `SELECT e.*, u.name AS student_name, u.email AS student_email
       FROM enrollments e
       JOIN users u ON e.student_id = u.id
       WHERE e.course_id = ?`,
      [courseId],
      callback
    );
  },

  // ✅ Get all enrollments by one student
  getByStudentId: (studentId, callback) => {
    db.query(
      `SELECT e.*, c.title AS course_title, c.description AS course_description
       FROM enrollments e
       JOIN courses c ON e.course_id = c.id
       WHERE e.student_id = ?`,
      [studentId],
      callback
    );
  },
};

module.exports = Enrollment;
