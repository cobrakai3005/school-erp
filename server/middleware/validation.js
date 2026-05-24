const { validationResult, body, param, query } = require("express-validator");

// Validation error handler
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  next();
};

// Common validation rules
const validationRules = {
  // Auth validations
  login: [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],

  superAdminLogin: [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],

  // School validations
  createSchool: [
    body("school_code")
      .notEmpty()
      .trim()
      .withMessage("School code is required"),
    body("school_name")
      .notEmpty()
      .trim()
      .withMessage("School name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("database_name")
      .notEmpty()
      .trim()
      .withMessage("Database name is required"),
  ],

  updateSchool: [
    param("id").isInt().withMessage("Valid school ID is required"),
    body("school_name")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("School name cannot be empty"),
    body("email").optional().isEmail().withMessage("Valid email is required"),
  ],

  // User validations
  createUser: [
    body("user_type")
      .isIn([
        "admin",
        "teacher",
        "accountant_fee",
        "accountant_salary",
        "student",
        "parent",
        "librarian",
        "transport_manager",
      ])
      .withMessage("Valid user type is required"),
    body("username").notEmpty().trim().withMessage("Username is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("full_name").notEmpty().trim().withMessage("Full name is required"),
  ],

  updateUser: [
    param("id").isInt().withMessage("Valid user ID is required"),
    body("email").optional().isEmail().withMessage("Valid email is required"),
    body("full_name")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Full name cannot be empty"),
  ],

  // Class validations
  createClass: [
    body("class_name").notEmpty().trim().withMessage("Class name is required"),
    body("class_code").notEmpty().trim().withMessage("Class code is required"),
  ],

  // Student validations
  createStudent: [
    body("admission_no")
      .notEmpty()
      .trim()
      .withMessage("Admission number is required"),
    body("aadhar_number")
      .notEmpty()
      .trim()
      .withMessage("Aadhar number is required"),
    body("full_name").notEmpty().trim().withMessage("Full name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
  ],

  // Fee validations
  createFeeStructure: [
    body("class_id").isInt().withMessage("Valid class ID is required"),
    body("fee_type").notEmpty().trim().withMessage("Fee type is required"),
    body("amount").isFloat({ min: 0 }).withMessage("Valid amount is required"),
  ],

  createFeePayment: [
    body("student_id").isInt().withMessage("Valid student ID is required"),
    body("amount").isFloat({ min: 0 }).withMessage("Valid amount is required"),
    body("payment_mode")
      .isIn(["cash", "cheque", "online", "bank_transfer", "card"])
      .withMessage("Valid payment mode is required"),
  ],

  // Attendance validations
  markAttendance: [
    body("student_id").isInt().withMessage("Valid student ID is required"),
    body("class_id").isInt().withMessage("Valid class ID is required"),
    body("status")
      .isIn(["present", "absent", "late", "half_day", "holiday"])
      .withMessage("Valid attendance status is required"),
  ],

  // Salary validations
  createSalaryRecord: [
    body("staff_id").isInt().withMessage("Valid staff ID is required"),
    body("staff_type")
      .isIn(["teacher", "accountant", "other"])
      .withMessage("Valid staff type is required"),
    body("month")
      .isInt({ min: 1, max: 12 })
      .withMessage("Valid month is required"),
    body("year")
      .isInt({ min: 2000, max: 2100 })
      .withMessage("Valid year is required"),
    body("basic_salary")
      .isFloat({ min: 0 })
      .withMessage("Valid basic salary is required"),
  ],

  // Library validations
  createBook: [
    body("book_code").notEmpty().trim().withMessage("Book code is required"),
    body("title").notEmpty().trim().withMessage("Book title is required"),
  ],

  issueBook: [
    body("book_id").isInt().withMessage("Valid book ID is required"),
    body("student_id").isInt().withMessage("Valid student ID is required"),
    body("due_date").isDate().withMessage("Valid due date is required"),
  ],

  // Exam validations
  createExam: [
    body("exam_name").notEmpty().trim().withMessage("Exam name is required"),
    body("exam_type")
      .isIn(["quarterly", "half_yearly", "annual", "unit_test", "preliminary"])
      .withMessage("Valid exam type is required"),
    body("class_id").isInt().withMessage("Valid class ID is required"),
    body("start_date").isDate().withMessage("Valid start date is required"),
    body("end_date").isDate().withMessage("Valid end date is required"),
  ],

  createHomeworkSubmission: [],

  // ID parameter validation
  idParam: [param("id").isInt().withMessage("Valid ID is required")],
  classIdParam: [
    param("classId").isInt().withMessage("Valid Class Id is reqiured"),
  ],
  teacherIdParam: [
    param("teacherId").isInt().withMessage("Valid Teacher Id is reqiured"),
  ],

  // Pagination validation
  pagination: [
    query("page")
      .optional()
      .isInt({ min: 1 })
      .withMessage("Page must be a positive integer"),
    query("limit")
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage("Limit must be between 1 and 100"),
  ],
};

// HOMEWORK SUBMISSION

validationRules.createHomeworkSubmission = [
  body("homework_id")
    .notEmpty()
    .withMessage("Homework ID is required")
    .isInt({ min: 1 })
    .withMessage("Homework ID must be a valid integer"),

  body("student_id")
    .notEmpty()
    .withMessage("Student ID is required")
    .isInt({ min: 1 })
    .withMessage("Student ID must be a valid integer"),

  body("submission_date")
    .notEmpty()
    .withMessage("Submission date is required")
    .isDate()
    .withMessage("Submission date must be a valid date"),

  body("remarks")
    .optional()
    .isLength({ max: 1000 })
    .withMessage("Remarks cannot exceed 1000 characters"),
];

validationRules.updateHomeworkSubmission = [
  body("submission_date")
    .optional()
    .isDate()
    .withMessage("Submission date must be a valid date"),

  body("remarks")
    .optional()
    .isLength({ max: 1000 })
    .withMessage("Remarks cannot exceed 1000 characters"),

  body("marks")
    .optional()
    .isInt({ min: 0, max: 100 })
    .withMessage("Marks must be between 0 and 100"),

  body("feedback")
    .optional()
    .isLength({ max: 2000 })
    .withMessage("Feedback cannot exceed 2000 characters"),
];
module.exports = {
  handleValidationErrors,
  validationRules,
  body,
  param,
  query,
};
