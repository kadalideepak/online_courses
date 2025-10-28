const Enrollment = require("../models/enrollmentModel");

// Get all enrollments
exports.getAllEnrollments = (req, res) => {
  Enrollment.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Get enrollment by ID
exports.getEnrollmentById = (req, res) => {
  const id = req.params.id;
  Enrollment.getById(id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length === 0)
      return res.status(404).json({ message: "Enrollment not found" });
    res.json(result[0]);
  });
};

// Create new enrollment
exports.createEnrollment = (req, res) => {
  const newEnrollment = req.body;
  Enrollment.create(newEnrollment, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res
      .status(201)
      .json({
        message: "Enrollment created successfully",
        id: result.insertId,
      });
  });
};

// Update enrollment
exports.updateEnrollment = (req, res) => {
  const id = req.params.id;
  const data = req.body;
  Enrollment.update(id, data, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Enrollment updated successfully" });
  });
};

// Delete enrollment
exports.deleteEnrollment = (req, res) => {
  const id = req.params.id;
  Enrollment.delete(id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Enrollment deleted successfully" });
  });
};

// ✅ Get all enrollments for one course
exports.getEnrollmentsByCourse = (req, res) => {
  const courseId = req.params.courseId;
  Enrollment.getByCourseId(courseId, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// ✅ Get all enrollments for one student
exports.getEnrollmentsByStudent = (req, res) => {
  const studentId = req.params.studentId;
  Enrollment.getByStudentId(studentId, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};
