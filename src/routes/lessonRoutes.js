const express = require("express");
const router = express.Router();
const lessonController = require("../controllers/lessonController");

// CRUD
router.get("/", lessonController.getAllLessons);
router.get("/:id", lessonController.getLessonById);
router.post("/", lessonController.createLesson);
router.put("/:id", lessonController.updateLesson);
router.delete("/:id", lessonController.deleteLesson);

// ✅ Get lessons by course_id
router.get("/course/:courseId", lessonController.getLessonsByCourseId);

module.exports = router;
