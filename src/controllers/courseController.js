// controllers/courseController.js
const Course = require("../models/courseModel");

// Create Course
exports.createCourse = (req, res) => {
  const { title, description, instructor_id } = req.body;
  if (!title || !instructor_id)
    return res
      .status(400)
      .json({ message: "Title and instructor_id are required" });

  Course.create(title, description, instructor_id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Course created", id: result.insertId });
  });
};

// Get All Courses
exports.getAllCourses = (req, res) => {
  Course.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Get Course by ID
exports.getCourseById = (req, res) => {
  const { id } = req.params;
  Course.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "Course not found" });
    res.json(results[0]);
  });
};

// Update Course
exports.updateCourse = (req, res) => {
  const { id } = req.params;
  const { title, description, instructor_id } = req.body;
  Course.update(id, title, description, instructor_id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Course updated successfully" });
  });
};

// Delete Course
exports.deleteCourse = (req, res) => {
  const { id } = req.params;
  Course.delete(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Course deleted successfully" });
  });
};

// Get Courses by Instructor ID
exports.getCoursesByInstructor = (req, res) => {
  const { instructor_id } = req.params;
  Course.getByInstructorId(instructor_id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};
