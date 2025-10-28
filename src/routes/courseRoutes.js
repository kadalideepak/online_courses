// routes/courseRoutes.js
const express = require("express");
const router = express.Router();
const courseController = require("../controllers/courseController");

// CRUD
router.post("/", courseController.createCourse);
router.get("/", courseController.getAllCourses);
router.get("/:id", courseController.getCourseById);
router.put("/:id", courseController.updateCourse);
router.delete("/:id", courseController.deleteCourse);

// Get courses by instructor_id (FK)
router.get(
  "/instructor/:instructor_id",
  courseController.getCoursesByInstructor
);

module.exports = router;
