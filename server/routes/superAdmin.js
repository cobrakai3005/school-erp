const express = require("express");
const router = express.Router();
const SuperAdminController = require("../controllers/SuperAdminController");
const { verifyToken, isSuperAdmin } = require("../middleware/auth");

// All routes require authentication and super admin privileges
router.use(verifyToken, isSuperAdmin);

// System stats
router.get("/stats", SuperAdminController.getSystemStats);

// Schools management
router.get("/schools", SuperAdminController.getSchools);
router.get("/schools/:schoolId/switch", SuperAdminController.switchSchool);

// All users management across schools
router.get("/students", SuperAdminController.getAllStudents);
router.get("/teachers", SuperAdminController.getAllTeachers);
router.get("/staff", SuperAdminController.getAllStaff);
router.get("/admins", SuperAdminController.getAllAdmins);
router.get("/classes", SuperAdminController.getAllClasses);

module.exports = router;
