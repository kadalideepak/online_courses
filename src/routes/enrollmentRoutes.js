const express = require("express");
const router = express.Router();
const enrollmentController = require("../controllers/enrollmentController");

// CRUD
router.get("/", enrollmentController.getAllEnrollments);
router.get("/:id", enrollmentController.getEnrollmentById);
router.post("/", enrollmentController.createEnrollment);
router.put("/:id", enrollmentController.updateEnrollment);
router.delete("/:id", enrollmentController.deleteEnrollment);

// ✅ Custom routes
router.get("/course/:courseId", enrollmentController.getEnrollmentsByCourse);
router.get("/student/:studentId", enrollmentController.getEnrollmentsByStudent);

module.exports = router;
