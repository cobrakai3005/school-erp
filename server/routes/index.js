const express = require("express");
const router = express.Router();

// Import all route modules
const authRoutes = require("./auth");
const schoolRoutes = require("./schools");
const userRoutes = require("./users");
const classRoutes = require("./classes");
const studentRoutes = require("./students");
const teacherRoutes = require("./teachers");
const feeRoutes = require("./fees");
const attendanceRoutes = require("./attendance");
const salaryRoutes = require("./salaries");
const libraryRoutes = require("./library");
const examRoutes = require("./exams");
const accountantRoutes = require("./accountant.js");
const homeworkRoutes = require("../routes/homeworkRoutes.js");
const homeworkSubmissionRoutes = require("../routes/homeworksubmission.js");
const dashboardRoutes = require("./dashboard");
const staffRoutes = require("./staff");
const notificationRoutes = require("./notifications");
const timetableRoutes = require("./timetable");

// Mount routes
router.use("/attendance", attendanceRoutes);
router.use("/schools/:schoolId/users", userRoutes);
router.use("/schools/:schoolId/classes", classRoutes);
router.use("/schools/:schoolId/students", studentRoutes);
router.use("/schools/:schoolId/teachers", teacherRoutes);
router.use("/schools/:schoolId/fees", feeRoutes);
router.use("/schools/:schoolId/salaries", salaryRoutes);
router.use("/schools/:schoolId/library", libraryRoutes);
router.use("/schools/:schoolId/exams", examRoutes);

router.use("/auth", authRoutes);
router.use("/schools", schoolRoutes);
router.use("/dashboard", dashboardRoutes);

router.use("/attendance", attendanceRoutes);
router.use("/accountant", accountantRoutes);
router.use("/homework-assignment", homeworkRoutes);
router.use("/homework-submission", homeworkSubmissionRoutes);
router.use("/schools/:schoolId/staff", staffRoutes);
router.use("/notifications", notificationRoutes);
router.use("/timetable", timetableRoutes);

// Health check endpoint
router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "School ERP API is running",
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
