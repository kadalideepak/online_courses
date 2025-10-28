const db = require("../../config/db");

const Lesson = {
  getAll: (callback) => {
    db.query("SELECT * FROM lessons", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM lessons WHERE id = ?", [id], callback);
  },

  create: (data, callback) => {
    db.query(
      "INSERT INTO lessons (course_id, title, video_url, duration_minutes) VALUES (?, ?, ?, ?)",
      [data.course_id, data.title, data.video_url, data.duration_minutes],
      callback
    );
  },

  update: (id, data, callback) => {
    db.query(
      "UPDATE lessons SET course_id=?, title=?, video_url=?, duration_minutes=? WHERE id=?",
      [data.course_id, data.title, data.video_url, data.duration_minutes, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM lessons WHERE id = ?", [id], callback);
  },

  // ✅ Get lessons by course_id
  getByCourseId: (courseId, callback) => {
    db.query("SELECT * FROM lessons WHERE course_id = ?", [courseId], callback);
  },
};

module.exports = Lesson;
