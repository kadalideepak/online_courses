const Lesson = require("../models/lessonModel");

exports.getAllLessons = (req, res) => {
  Lesson.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.getLessonById = (req, res) => {
  const id = req.params.id;
  Lesson.getById(id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length === 0)
      return res.status(404).json({ message: "Lesson not found" });
    res.json(result[0]);
  });
};

exports.createLesson = (req, res) => {
  const newLesson = req.body;
  Lesson.create(newLesson, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res
      .status(201)
      .json({ message: "Lesson created successfully", id: result.insertId });
  });
};

exports.updateLesson = (req, res) => {
  const id = req.params.id;
  const updatedData = req.body;
  Lesson.update(id, updatedData, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Lesson updated successfully" });
  });
};

exports.deleteLesson = (req, res) => {
  const id = req.params.id;
  Lesson.delete(id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Lesson deleted successfully" });
  });
};

// ✅ Get all lessons of a specific course
exports.getLessonsByCourseId = (req, res) => {
  const courseId = req.params.courseId;
  Lesson.getByCourseId(courseId, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};
